import { createHash } from "node:crypto";
import type { RowDataPacket } from "mysql2/promise";
import { mysqlExecute } from "./mysql";
import { siteUrl } from "./site-url";

const DEFAULT_DATASET_ID = "1065458066575380";
const DEFAULT_GRAPH_VERSION = "v21.0";
const REQUEST_TIMEOUT_MS = 5000;
const RETRY_DELAYS_MS = [500, 1500] as const;

export const META_FBC_COOKIE = "_fbc";
export const META_FBP_COOKIE = "_fbp";

export type MetaRequestContext = {
  fbc?: string | null;
  fbp?: string | null;
  clientIp?: string | null;
  clientUserAgent?: string | null;
  countryCode?: string | null;
  eventSourceUrl?: string | null;
};

export type UserMetaAttribution = MetaRequestContext & {
  updatedAt: string;
};

export type MetaCapiEventInput = {
  eventName: "CompleteRegistration" | "generation_completed" | "Purchase";
  eventId: string;
  eventTime?: number;
  eventSourceUrl?: string | null;
  userId?: string | null;
  email?: string | null;
  requestContext?: MetaRequestContext | null;
  customData?: Record<string, unknown>;
};

export type MetaCapiSendResult = {
  sent: boolean;
  skipped?: string;
  eventId: string;
  eventName: string;
  status?: number;
  attempts?: number;
  eventsReceived?: number;
  fbtraceId?: string | null;
  error?: string;
};

type CookieReader = {
  get(name: string): { value: string } | undefined;
};

type MetaCapiConfig = {
  datasetId: string;
  accessToken: string;
  graphVersion: string;
  testEventCode: string | null;
};

export function hashMetaValue(value: string | null | undefined): string | null {
  if (typeof value !== "string") return null;
  const normalized = value.trim().toLowerCase();
  if (!normalized) return null;
  return createHash("sha256").update(normalized).digest("hex");
}

export function sanitizeFbc(value: string | null | undefined): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 512) return null;
  return /^fb\.\d+\.\d+\.[A-Za-z0-9._~:/?#[\]@!$&'()*+,;=%-]{1,480}$/.test(trimmed) ? trimmed : null;
}

export function sanitizeFbp(value: string | null | undefined): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 256) return null;
  return /^fb\.\d+\.\d+\.\d{1,64}$/.test(trimmed) ? trimmed : null;
}

export function buildFbcFromFbclid(fbclid: string | null | undefined, timestampMs = Date.now()): string | null {
  if (typeof fbclid !== "string") return null;
  const cleaned = fbclid.trim();
  if (!cleaned || cleaned.length > 450 || /[\s;,]/.test(cleaned)) return null;
  return sanitizeFbc(`fb.1.${Math.trunc(timestampMs)}.${cleaned}`);
}

function cleanText(value: string | null | undefined, max: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, max) : null;
}

function cleanCountryCode(value: string | null | undefined): string | null {
  if (typeof value !== "string") return null;
  const code = value.trim().toUpperCase();
  return /^[A-Z]{2}$/.test(code) && code !== "XX" && code !== "T1" ? code : null;
}

function cleanEventSourceUrl(value: string | null | undefined): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  try {
    const parsed = trimmed.startsWith("/") ? new URL(trimmed, siteUrl()) : new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    // Strip auth/sensitive query tokens if any ever appear in referer
    for (const secretKey of ["token", "code", "access_token", "state"]) {
      parsed.searchParams.delete(secretKey);
    }
    return parsed.toString().slice(0, 1000);
  } catch {
    return null;
  }
}

function extractClientIp(headers: Headers): string | null {
  const candidates = [
    headers.get("cf-connecting-ip"),
    headers.get("x-real-ip"),
    headers.get("x-forwarded-for")?.split(",")[0],
    headers.get("forwarded")?.match(/for="?([^;,"]+)/i)?.[1]
  ];
  return candidates.map((value) => value?.trim()).find(Boolean) || null;
}

function extractCountryCode(headers: Headers): string | null {
  return (
    cleanCountryCode(headers.get("cf-ipcountry")) ||
    cleanCountryCode(headers.get("x-vercel-ip-country")) ||
    cleanCountryCode(headers.get("cloudfront-viewer-country"))
  );
}

function readCookieFromHeader(cookieHeader: string | null, name: string): string | null {
  if (!cookieHeader) return null;
  const prefix = `${name}=`;
  for (const part of cookieHeader.split(";")) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) {
      try {
        return decodeURIComponent(trimmed.slice(prefix.length).trim()) || null;
      } catch {
        return trimmed.slice(prefix.length).trim() || null;
      }
    }
  }
  return null;
}

export function extractMetaRequestContext(
  headers: Headers,
  cookieStore?: CookieReader | null,
  fallbackPath?: string | null
): MetaRequestContext {
  const rawCookie = headers.get("cookie");
  const fbc = sanitizeFbc(cookieStore?.get(META_FBC_COOKIE)?.value ?? readCookieFromHeader(rawCookie, META_FBC_COOKIE));
  const fbp = sanitizeFbp(cookieStore?.get(META_FBP_COOKIE)?.value ?? readCookieFromHeader(rawCookie, META_FBP_COOKIE));
  const referer = cleanEventSourceUrl(headers.get("referer"));
  const eventSourceUrl = referer || cleanEventSourceUrl(fallbackPath);
  return {
    fbc,
    fbp,
    clientIp: cleanText(extractClientIp(headers), 120),
    clientUserAgent: cleanText(headers.get("user-agent"), 512),
    countryCode: extractCountryCode(headers),
    eventSourceUrl
  };
}

function getMetaCapiConfig(): MetaCapiConfig | null {
  if (process.env.META_CAPI_ENABLED === "false") return null;
  const accessToken = process.env.META_CAPI_ACCESS_TOKEN?.trim();
  if (!accessToken) return null;
  const datasetId = process.env.META_DATASET_ID?.trim() || DEFAULT_DATASET_ID;
  const graphVersion = process.env.META_CAPI_GRAPH_VERSION?.trim() || DEFAULT_GRAPH_VERSION;
  const testEventCode = process.env.META_CAPI_TEST_EVENT_CODE?.trim() || null;
  return { datasetId, accessToken, graphVersion, testEventCode };
}

function parseMetaObject(raw: unknown): Record<string, unknown> {
  if (!raw) return {};
  if (typeof raw === "object" && !Array.isArray(raw)) return raw as Record<string, unknown>;
  if (typeof raw === "string") {
    try {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? (parsed as Record<string, unknown>) : {};
    } catch {
      return {};
    }
  }
  return {};
}

export async function saveUserMetaAttribution(userId: string, context: MetaRequestContext | null | undefined): Promise<boolean> {
  if (!userId || !context) return false;
  const fbc = sanitizeFbc(context.fbc);
  const fbp = sanitizeFbp(context.fbp);
  const clientIp = cleanText(context.clientIp, 120);
  const clientUserAgent = cleanText(context.clientUserAgent, 512);
  const countryCode = cleanCountryCode(context.countryCode);
  const eventSourceUrl = cleanEventSourceUrl(context.eventSourceUrl);

  if (!fbc && !fbp && !clientIp && !clientUserAgent && !countryCode && !eventSourceUrl) return false;

  try {
    const rows = await mysqlExecute<RowDataPacket[]>(
      "select raw_user_meta_data from users where id = ? limit 1",
      [userId]
    );
    if (!rows.length) return false;
    const meta = parseMetaObject(rows[0].raw_user_meta_data);
    const existing = parseMetaObject(meta.metaAttribution);
    const merged: UserMetaAttribution = {
      fbc: fbc || sanitizeFbc(existing.fbc as string | undefined) || null,
      fbp: fbp || sanitizeFbp(existing.fbp as string | undefined) || null,
      clientIp: clientIp || cleanText(existing.clientIp as string | undefined, 120) || null,
      clientUserAgent: clientUserAgent || cleanText(existing.clientUserAgent as string | undefined, 512) || null,
      countryCode: countryCode || cleanCountryCode(existing.countryCode as string | undefined) || null,
      eventSourceUrl: eventSourceUrl || cleanEventSourceUrl(existing.eventSourceUrl as string | undefined) || null,
      updatedAt: new Date().toISOString()
    };
    await mysqlExecute(
      "update users set raw_user_meta_data = json_set(coalesce(raw_user_meta_data, json_object()), '$.metaAttribution', json_extract(?, '$')) where id = ?",
      [JSON.stringify(merged), userId]
    );
    return true;
  } catch {
    return false;
  }
}

type StoredUserIdentity = {
  email: string | null;
  countryCode: string | null;
  attribution: MetaRequestContext;
};

async function loadUserMetaIdentity(userId: string | null | undefined): Promise<StoredUserIdentity> {
  if (!userId) return { email: null, countryCode: null, attribution: {} };
  try {
    const rows = await mysqlExecute<RowDataPacket[]>(
      "select email, raw_user_meta_data from users where id = ? limit 1",
      [userId]
    );
    const row = rows[0];
    if (!row) return { email: null, countryCode: null, attribution: {} };
    const meta = parseMetaObject(row.raw_user_meta_data);
    const attr = parseMetaObject(meta.metaAttribution);
    return {
      email: typeof row.email === "string" ? row.email.trim() : null,
      countryCode: cleanCountryCode((attr.countryCode as string | undefined) || (meta.countryCode as string | undefined)),
      attribution: {
        fbc: sanitizeFbc(attr.fbc as string | undefined),
        fbp: sanitizeFbp(attr.fbp as string | undefined),
        clientIp: cleanText(attr.clientIp as string | undefined, 120),
        clientUserAgent: cleanText(attr.clientUserAgent as string | undefined, 512),
        countryCode: cleanCountryCode(attr.countryCode as string | undefined),
        eventSourceUrl: cleanEventSourceUrl(attr.eventSourceUrl as string | undefined)
      }
    };
  } catch {
    return { email: null, countryCode: null, attribution: {} };
  }
}

export function buildMetaCapiPayload(
  input: {
    eventName: MetaCapiEventInput["eventName"];
    eventId: string;
    eventTime: number;
    eventSourceUrl: string;
    userId?: string | null;
    email?: string | null;
    context: MetaRequestContext;
    customData?: Record<string, unknown>;
    testEventCode?: string | null;
  }
) {
  const emailHash =
    input.email && !input.email.trim().toLowerCase().endsWith(".invalid")
      ? hashMetaValue(input.email)
      : null;
  const externalIdHash = hashMetaValue(input.userId);
  const countryHash = hashMetaValue(cleanCountryCode(input.context.countryCode));
  const fbc = sanitizeFbc(input.context.fbc);
  const fbp = sanitizeFbp(input.context.fbp);
  const clientIp = cleanText(input.context.clientIp, 120);
  const clientUserAgent = cleanText(input.context.clientUserAgent, 512);

  const userData: Record<string, unknown> = {};
  if (emailHash) userData.em = [emailHash];
  if (externalIdHash) userData.external_id = [externalIdHash];
  if (countryHash) userData.country = [countryHash];
  if (fbc) userData.fbc = fbc;
  if (fbp) userData.fbp = fbp;
  if (clientIp) userData.client_ip_address = clientIp;
  if (clientUserAgent) userData.client_user_agent = clientUserAgent;

  const eventPayload: Record<string, unknown> = {
    event_name: input.eventName,
    event_time: Math.trunc(input.eventTime),
    event_id: input.eventId,
    action_source: "website",
    event_source_url: input.eventSourceUrl,
    user_data: userData
  };

  if (input.customData && Object.keys(input.customData).length > 0) {
    eventPayload.custom_data = input.customData;
  }

  return {
    data: [eventPayload],
    ...(input.testEventCode ? { test_event_code: input.testEventCode } : {})
  };
}

function sleep(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

export async function postMetaCapiPayload(
  payload: Record<string, unknown>,
  meta: { eventName: string; eventId: string },
  options?: {
    config?: MetaCapiConfig;
    fetchImpl?: typeof fetch;
    retryDelaysMs?: readonly number[];
  }
): Promise<MetaCapiSendResult> {
  const config = options?.config || getMetaCapiConfig();
  if (!config) {
    return { sent: false, skipped: "not_configured", eventId: meta.eventId, eventName: meta.eventName };
  }

  const fetchImpl = options?.fetchImpl || fetch;
  const retryDelays = options?.retryDelaysMs ?? RETRY_DELAYS_MS;
  const endpoint = `https://graph.facebook.com/${config.graphVersion}/${encodeURIComponent(config.datasetId)}/events?access_token=${encodeURIComponent(config.accessToken)}`;
  const maxAttempts = retryDelays.length + 1;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
      const response = await fetchImpl(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
        cache: "no-store"
      });
      const responseJson = (await response.json().catch(() => null)) as
        | { events_received?: number; fbtrace_id?: string; error?: { message?: string; fbtrace_id?: string } }
        | null;

      if (response.ok) {
        const fbtraceId = responseJson?.fbtrace_id || null;
        console.info(
          JSON.stringify({
            event: "meta_capi_sent",
            eventName: meta.eventName,
            eventId: meta.eventId,
            status: response.status,
            attempts: attempt,
            eventsReceived: responseJson?.events_received ?? null,
            fbtraceId,
            testMode: Boolean(config.testEventCode)
          })
        );
        return {
          sent: true,
          eventId: meta.eventId,
          eventName: meta.eventName,
          status: response.status,
          attempts: attempt,
          eventsReceived: responseJson?.events_received,
          fbtraceId
        };
      }

      const retryable = response.status >= 500 || response.status === 429;
      const errorMessage = responseJson?.error?.message || `HTTP ${response.status}`;
      const fbtraceId = responseJson?.error?.fbtrace_id || responseJson?.fbtrace_id || null;

      if (!retryable || attempt === maxAttempts) {
        console.error(
          JSON.stringify({
            event: "meta_capi_failed",
            eventName: meta.eventName,
            eventId: meta.eventId,
            status: response.status,
            attempts: attempt,
            errorMessage,
            fbtraceId,
            testMode: Boolean(config.testEventCode)
          })
        );
        return {
          sent: false,
          eventId: meta.eventId,
          eventName: meta.eventName,
          status: response.status,
          attempts: attempt,
          fbtraceId,
          error: errorMessage
        };
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Network error";
      if (attempt === maxAttempts) {
        console.error(
          JSON.stringify({
            event: "meta_capi_failed",
            eventName: meta.eventName,
            eventId: meta.eventId,
            status: 0,
            attempts: attempt,
            errorMessage,
            testMode: Boolean(config.testEventCode)
          })
        );
        return {
          sent: false,
          eventId: meta.eventId,
          eventName: meta.eventName,
          status: 0,
          attempts: attempt,
          error: errorMessage
        };
      }
    } finally {
      clearTimeout(timer);
    }

    const delay = retryDelays[attempt - 1];
    if (delay > 0) await sleep(delay);
  }

  return { sent: false, eventId: meta.eventId, eventName: meta.eventName, error: "Exhausted retries" };
}

export async function sendMetaCapiEvent(input: MetaCapiEventInput): Promise<MetaCapiSendResult> {
  const config = getMetaCapiConfig();
  if (!config) {
    return { sent: false, skipped: "not_configured", eventId: input.eventId, eventName: input.eventName };
  }

  const stored = await loadUserMetaIdentity(input.userId);
  const email = input.email?.trim() || stored.email;
  if (email && email.toLowerCase().endsWith(".invalid")) {
    return { sent: false, skipped: "test_invalid_email", eventId: input.eventId, eventName: input.eventName };
  }

  const req = input.requestContext || {};
  const mergedContext: MetaRequestContext = {
    fbc: sanitizeFbc(req.fbc) || stored.attribution.fbc || null,
    fbp: sanitizeFbp(req.fbp) || stored.attribution.fbp || null,
    clientIp: cleanText(req.clientIp, 120) || stored.attribution.clientIp || null,
    clientUserAgent: cleanText(req.clientUserAgent, 512) || stored.attribution.clientUserAgent || null,
    countryCode: cleanCountryCode(req.countryCode) || stored.countryCode || null,
    eventSourceUrl: cleanEventSourceUrl(input.eventSourceUrl) || cleanEventSourceUrl(req.eventSourceUrl) || stored.attribution.eventSourceUrl || null
  };

  const defaultPath =
    input.eventName === "generation_completed"
      ? "/studio"
      : input.eventName === "Purchase"
        ? "/billing"
        : "/auth";
  const eventSourceUrl = mergedContext.eventSourceUrl || cleanEventSourceUrl(defaultPath) || "https://dreamface.io/studio";

  const payload = buildMetaCapiPayload({
    eventName: input.eventName,
    eventId: input.eventId,
    eventTime: input.eventTime ?? Math.floor(Date.now() / 1000),
    eventSourceUrl,
    userId: input.userId,
    email,
    context: mergedContext,
    customData: input.customData,
    testEventCode: config.testEventCode
  });

  return postMetaCapiPayload(payload, { eventName: input.eventName, eventId: input.eventId }, { config });
}

/** Fire-and-forget scheduler: never blocks the calling response and never throws. */
export function scheduleMetaCapiEvent(task: () => Promise<unknown>): void {
  const run = () => {
    void Promise.resolve()
      .then(task)
      .catch((error) => {
        console.error(
          JSON.stringify({
            event: "meta_capi_unhandled",
            errorMessage: error instanceof Error ? error.message : "Unknown error"
          })
        );
      });
  };
  run();
}

export function metaGenerationEventId(taskId: string) {
  return `gen_${taskId}`;
}

export function metaPurchaseEventId(transactionId: string) {
  return `purchase_${transactionId}`;
}

export function dispatchMetaCompleteRegistration(input: {
  userId: string;
  email?: string | null;
  eventId: string;
  requestContext?: MetaRequestContext | null;
  eventSourceUrl?: string | null;
}) {
  if (!input.userId || !input.eventId) return;
  scheduleMetaCapiEvent(() =>
    sendMetaCapiEvent({
      eventName: "CompleteRegistration",
      eventId: input.eventId,
      userId: input.userId,
      email: input.email,
      requestContext: input.requestContext,
      eventSourceUrl: input.eventSourceUrl || cleanEventSourceUrl("/auth")
    })
  );
}

export function dispatchMetaGenerationCompleted(input: {
  userId: string;
  taskId: string;
  mode?: string | null;
  provider?: string | null;
  requestContext?: MetaRequestContext | null;
  eventSourceUrl?: string | null;
}) {
  if (!input.userId || !input.taskId) return;
  scheduleMetaCapiEvent(() =>
    sendMetaCapiEvent({
      eventName: "generation_completed",
      eventId: metaGenerationEventId(input.taskId),
      userId: input.userId,
      requestContext: input.requestContext,
      eventSourceUrl: input.eventSourceUrl || cleanEventSourceUrl("/studio"),
      customData: {
        value: 0,
        currency: "USD",
        ...(input.mode ? { content_category: input.mode } : {}),
        ...(input.provider ? { content_name: input.provider } : {})
      }
    })
  );
}

export function dispatchMetaPurchase(input: {
  userId: string;
  transactionId: string;
  amountCents: number;
  currency?: string | null;
  packId?: string | null;
  paymentProvider?: string | null;
  requestContext?: MetaRequestContext | null;
  eventSourceUrl?: string | null;
}) {
  if (!input.userId || !input.transactionId || !Number.isFinite(input.amountCents) || input.amountCents <= 0) return;
  const value = Number((input.amountCents / 100).toFixed(2));
  const currency = (input.currency || "USD").trim().toUpperCase() || "USD";
  scheduleMetaCapiEvent(() =>
    sendMetaCapiEvent({
      eventName: "Purchase",
      eventId: metaPurchaseEventId(input.transactionId),
      userId: input.userId,
      requestContext: input.requestContext,
      eventSourceUrl: input.eventSourceUrl || cleanEventSourceUrl("/billing"),
      customData: {
        value,
        currency,
        ...(input.packId ? { content_ids: [input.packId], content_type: "product" } : {}),
        ...(input.paymentProvider ? { payment_provider: input.paymentProvider } : {})
      }
    })
  );
}
