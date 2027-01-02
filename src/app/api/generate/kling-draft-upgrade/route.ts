import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { GENERATE_LIMITS, firstExceededLimit, rateLimitHeaders } from "../../../../lib/api-limits";
import { ensureSignupCreditAccount } from "../../../../lib/credits";
import { FalApiError, falApiErrorFromResponse, falRefundCreditsFromCost, formatFalFailureReason, parseFalFailure } from "../../../../lib/fal-errors";
import { fetchFal } from "../../../../lib/fal-fetch";
import { GenerationCapacityError, reserveGenerationTask } from "../../../../lib/generation-capacity";
import { settleGenerationTask } from "../../../../lib/generation-task-settlement";
import {
  KLING_45_DRAFT_TO_VIDEO_ENDPOINT,
  KLING_45_PROVIDER,
  extractKling45DraftMetadata,
  isKling45DraftConvertible
} from "../../../../lib/kling-45";
import { estimateGenerationCredits } from "../../../../lib/model-pricing";
import { readRequestJson, RequestBodyError } from "../../../../lib/request-body";
import { consumeRateLimit, trustedPublicOrigin } from "../../../../lib/request-security";
import { getUserFromBearerToken, getUserIdsForAuthUser } from "../../../../lib/server-auth";
import { createSupabaseAdminClient } from "../../../../lib/supabase-admin";

type UpgradeRequestBody = {
  sourceTaskId?: unknown;
  expectedCredits?: unknown;
};

type SourceTaskRow = {
  id: string;
  user_id: string;
  provider?: string | null;
  prompt?: string | null;
  title?: string | null;
  status: string;
  output_url?: string | null;
  raw_result?: unknown;
  request_settings?: Record<string, unknown> | null;
};

export async function POST(request: Request) {
  try {
    const origin = request.headers.get("origin");
    if (origin && origin !== trustedPublicOrigin(request.url)) {
      return NextResponse.json({ error: "Invalid origin." }, { status: 403 });
    }

    const user = await getUserFromBearerToken(request.headers.get("authorization"));
    if (!user) {
      return NextResponse.json({ error: "Unauthorized. Sign in before upgrading a draft video." }, { status: 401 });
    }

    const exceeded = await firstExceededLimit(user.id, GENERATE_LIMITS, consumeRateLimit);
    if (exceeded) {
      return NextResponse.json(
        { error: "Too many generation requests. Please wait a moment and try again." },
        { status: exceeded.unavailable ? 503 : 429, headers: rateLimitHeaders(exceeded.retryAfterSeconds) }
      );
    }

    const falKey = process.env.FAL_KEY?.trim();
    if (!falKey) {
      return NextResponse.json(
        { error: "Generation provider is not configured. No credits were charged.", code: "provider_not_configured" },
        { status: 503 }
      );
    }

    const body = (await readRequestJson(request, 8 * 1024)) as UpgradeRequestBody | null;
    const sourceTaskId = typeof body?.sourceTaskId === "string" ? body.sourceTaskId.trim() : "";
    if (!sourceTaskId || sourceTaskId.length > 128) {
      return NextResponse.json({ error: "A valid source draft task ID is required." }, { status: 400 });
    }

    const admin = createSupabaseAdminClient();
    if (!admin) {
      return NextResponse.json({ error: "Storage is not configured." }, { status: 500 });
    }

    const userIds = await getUserIdsForAuthUser(user);
    const { data: sourceRow, error: sourceError } = await admin
      .from("generation_tasks")
      .select("id, user_id, provider, prompt, title, status, output_url, raw_result, request_settings")
      .eq("id", sourceTaskId)
      .in("user_id", userIds)
      .is("deleted_at", null)
      .maybeSingle();

    if (sourceError || !sourceRow) {
      return NextResponse.json({ error: "Draft video task not found." }, { status: 404 });
    }

    const source = sourceRow as SourceTaskRow;
    if (source.provider !== KLING_45_PROVIDER || source.status !== "completed") {
      return NextResponse.json({ error: "Only completed Kling 4.5 Preview 480p drafts can be upgraded to 1080p." }, { status: 400 });
    }

    const draftMeta = extractKling45DraftMetadata(source.raw_result, source.request_settings);
    if (!draftMeta) {
      return NextResponse.json({ error: "This video does not have a convertible 480p draft ID." }, { status: 400 });
    }
    if (!isKling45DraftConvertible(draftMeta)) {
      return NextResponse.json(
        { error: "This 480p draft has expired (14-day limit) and can no longer be converted to 1080p.", code: "draft_expired" },
        { status: 410 }
      );
    }

    const durationLabel = `${draftMeta.durationSeconds}s`;
    const estimatedCredits = estimateGenerationCredits({
      mode: "video",
      provider: KLING_45_PROVIDER,
      duration: durationLabel,
      resolution: "1080p"
    });

    if (typeof body?.expectedCredits === "number" && body.expectedCredits !== estimatedCredits) {
      return NextResponse.json(
        {
          error: "The upgrade price has changed. Review the updated credits and try again.",
          code: "generation_price_changed",
          pricingTime: Date.now(),
          estimatedCredits
        },
        { status: 409 }
      );
    }

    const creditAccount = await ensureSignupCreditAccount(admin, user.id, request.headers, { email: user.email });
    if (creditAccount.balance < estimatedCredits) {
      return NextResponse.json(
        { error: `Not enough credits. Upgrading this draft to 1080p needs ${estimatedCredits} credits, but your balance is ${creditAccount.balance}.` },
        { status: 402 }
      );
    }

    const taskId = `tsk_${randomUUID().replace(/-/g, "").slice(0, 12)}`;
    const prompt = (source.prompt || "").trim() || "Kling 4.5 Preview 1080p upgrade";
    const requestSettings = {
      model_id: KLING_45_DRAFT_TO_VIDEO_ENDPOINT,
      videoWorkflow: "draft-to-video",
      source_task_id: source.id,
      duration: durationLabel,
      resolution: "1080p",
      ratio: typeof source.request_settings?.ratio === "string" ? source.request_settings.ratio : "auto",
      billing_source: "credits",
      free_units_used: 0
    };

    const reservation = await reserveGenerationTask(admin, {
      id: taskId,
      user_id: user.id,
      mode: "video",
      provider: KLING_45_PROVIDER,
      prompt,
      estimated_credits: estimatedCredits,
      transport: "real",
      request_settings: requestSettings
    });
    if (!reservation.allowed) {
      return NextResponse.json({ error: "Your balance changed. Refresh your credits and try again." }, { status: 402 });
    }

    let submitPayload: { request_id: string; status: string; status_url: string; response_url?: string };
    try {
      const response = await fetchFal(`https://queue.fal.run/${KLING_45_DRAFT_TO_VIDEO_ENDPOINT}`, {
        method: "POST",
        headers: {
          Authorization: `Key ${falKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ draft_id: draftMeta.draftId }),
        attempts: 1,
        timeoutMs: 30_000,
        cache: "no-store"
      });
      if (!response.ok) {
        throw await falApiErrorFromResponse(response);
      }
      const data = (await response.json()) as {
        request_id?: string;
        status?: string;
        status_url?: string;
        response_url?: string;
      };
      if (!data.request_id || !data.status_url) {
        throw new Error("Provider did not return queue tracking metadata.");
      }
      submitPayload = {
        request_id: data.request_id,
        status: data.status || "IN_QUEUE",
        status_url: data.status_url,
        response_url: data.response_url
      };
    } catch (networkError) {
      const failureInfo =
        networkError instanceof FalApiError
          ? networkError.info
          : parseFalFailure(
              { detail: networkError instanceof Error ? networkError.message : "Upgrade submission failed." },
              null,
              502
            );
      if (!(networkError instanceof FalApiError) || networkError.status >= 500 || [408, 409].includes(networkError.status)) {
        const failureReason =
          "The 1080p upgrade submission is awaiting confirmation. Do not resubmit this task. Its payment will be reconciled when the provider result is known.";
        await settleGenerationTask(admin, user.id, taskId, {
          status: "queued",
          failure_code: "provider_submission_unknown",
          failure_reason: failureReason,
          updated_at: new Date().toISOString()
        });
        return NextResponse.json(
          {
            taskId,
            status: "queued",
            transport: "real",
            mode: "video",
            provider: KLING_45_PROVIDER,
            estimatedCredits,
            balance: reservation.balance,
            failureCode: "provider_submission_unknown",
            failureReason
          },
          { status: 202 }
        );
      }

      const refundedCredits = falRefundCreditsFromCost(failureInfo.costUsd, estimatedCredits, KLING_45_PROVIDER);
      const failureReason = formatFalFailureReason(failureInfo, estimatedCredits, refundedCredits);
      const settled = await settleGenerationTask(
        admin,
        user.id,
        taskId,
        {
          status: "failed",
          failure_code: failureInfo.code || "provider_submit_failed",
          failure_reason: failureReason,
          raw_result: failureInfo.details,
          updated_at: new Date().toISOString()
        },
        refundedCredits
      );
      return NextResponse.json(
        {
          error: failureReason,
          failureCode: failureInfo.code,
          failureReason,
          refundedCredits: settled.refundedCredits,
          balance: settled.balance ?? reservation.balance
        },
        { status: networkError.status < 500 ? 422 : 502 }
      );
    }

    const now = new Date().toISOString();
    await admin
      .from("generation_tasks")
      .update({
        status: submitPayload.status === "IN_PROGRESS" ? "running" : "queued",
        provider_request_id: submitPayload.request_id,
        status_url: submitPayload.status_url,
        response_url: submitPayload.response_url || null,
        updated_at: now
      })
      .eq("id", taskId)
      .eq("user_id", user.id);

    return NextResponse.json({
      taskId,
      status: submitPayload.status === "IN_PROGRESS" ? "running" : "queued",
      transport: "real" as const,
      mode: "video" as const,
      provider: KLING_45_PROVIDER,
      prompt,
      estimatedCredits,
      balance: reservation.balance,
      requestId: submitPayload.request_id,
      statusUrl: submitPayload.status_url,
      responseUrl: submitPayload.response_url || null,
      settings: requestSettings
    });
  } catch (error) {
    if (error instanceof RequestBodyError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    if (error instanceof GenerationCapacityError) {
      return NextResponse.json({ error: error.message, code: "generation_concurrency_limit" }, { status: 429 });
    }
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to start 1080p draft upgrade." },
      { status: 500 }
    );
  }
}
