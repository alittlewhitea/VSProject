import { isGptImageProvider } from "./gpt-image-models";
import { creditsFromFalUsd, gptImageCreditsFromCostUsd } from "./model-pricing";
import { isSeedModelProvider, seedModelCreditsFromCostUsd } from "./seed-model-pricing";
import { TOPAZ_VIDEO_PROVIDER } from "./topaz-video-upscale";

type FalModelError = {
  loc?: unknown[];
  msg?: string;
  type?: string;
  url?: string;
  ctx?: Record<string, unknown>;
};

export type FalFailureInfo = {
  code: string;
  message: string;
  userMessage: string;
  retryable: boolean | null;
  costUsd: number | null;
  details: unknown;
};

export class FalApiError extends Error {
  status: number;
  info: FalFailureInfo;

  constructor(status: number, info: FalFailureInfo) {
    super(info.userMessage);
    this.name = "FalApiError";
    this.status = status;
    this.info = info;
  }
}

function retryableFromHeader(value: string | null) {
  if (!value) return null;
  if (value.toLowerCase() === "true") return true;
  if (value.toLowerCase() === "false") return false;
  return null;
}

function firstModelError(payload: unknown): FalModelError | null {
  if (!payload || typeof payload !== "object") return null;
  const detail = (payload as Record<string, unknown>).detail;
  if (Array.isArray(detail)) {
    const first = detail.find((item) => item && typeof item === "object");
    return (first as FalModelError | undefined) || null;
  }
  return null;
}

function requestErrorType(payload: unknown) {
  if (!payload || typeof payload !== "object") return null;
  const value = (payload as Record<string, unknown>).error_type;
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function requestErrorDetail(payload: unknown) {
  if (!payload || typeof payload !== "object") return null;
  const data = payload as Record<string, unknown>;
  const direct = data.detail;
  if (typeof direct === "string" && direct.trim()) return direct.trim();
  const error = data.error;
  if (typeof error === "string" && error.trim()) return error.trim();
  if (error && typeof error === "object") {
    const nested = error as Record<string, unknown>;
    for (const key of ["detail", "message", "error"]) {
      const value = nested[key];
      if (typeof value === "string" && value.trim()) return value.trim();
    }
  }
  return null;
}

const TERMINAL_FAL_500_ERROR_TYPES = new Set([
  "downstream_service_error",
  "downstream_service_unavailable",
  "generation_timeout",
  "request_timeout",
  "startup_timeout",
  "content_policy_violation",
  "face_detection_error",
  "image_load_error",
  "file_download_error",
  "no_media_generated"
]);

/**
 * fal.ai returns HTTP 500 on the queue result endpoint when a COMPLETED job
 * failed inside the model or downstream provider with a structured detail[].type
 * (such as `downstream_service_error`). Unstructured 5xx gateway errors remain
 * transient holds so we never falsely refund an in-flight or ambiguous job.
 */
export function isTerminalFalResultError(status: number, info: Pick<FalFailureInfo, "details">): boolean {
  if (status !== 500) return false;
  const modelError = firstModelError(info.details);
  const type = typeof modelError?.type === "string" ? modelError.type.trim() : "";
  if (!type) return false;
  return TERMINAL_FAL_500_ERROR_TYPES.has(type) || type.startsWith("runner_");
}

export function falResultLooksFailed(payload: unknown) {
  if (!payload || typeof payload !== "object") return false;
  const data = payload as Record<string, unknown>;
  if (firstModelError(payload)) return true;
  if (requestErrorType(payload)) return true;
  if (typeof data.error === "string" && data.error.trim()) return true;
  if (data.error && typeof data.error === "object") return true;
  const status = typeof data.status === "string" ? data.status.toLowerCase() : "";
  return status === "failed" || status === "error";
}

export function falNoMediaFailurePayload(result: unknown) {
  return {
    detail: "The provider completed without returning a usable media URL.",
    error_type: "no_media_generated",
    result
  };
}

function formatBytes(value: unknown) {
  const bytes = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(bytes) || bytes <= 0) return null;
  if (bytes >= 1024 * 1024) return `${Math.round(bytes / 1024 / 1024)}MB`;
  if (bytes >= 1024) return `${Math.round(bytes / 1024)}KB`;
  return `${bytes} bytes`;
}

function userMessageForError(code: string, modelError: FalModelError | null, rawMessage = "") {
  const ctx = modelError?.ctx || {};
  const normalizedMessage = `${modelError?.msg || ""} ${rawMessage}`.toLowerCase();
  if (normalizedMessage.includes("no recognizable elements") || normalizedMessage.includes("clearly visible subject")) {
    return "We could not find a clearly visible subject in the reference image. Please use a clearer image with the face or subject visible and try again.";
  }
  if (code === "content_policy_violation") {
    return "We could not process this request because the prompt or reference media appears to include adult, sensitive, or otherwise restricted content. Please soften the prompt or use a different reference and try again.";
  }
  if (code === "face_detection_error") {
    return "We could not detect a clear face in the reference image. Please use a front-facing image with one visible face and try again.";
  }
  if (code === "image_load_error" || code === "file_download_error") {
    return "We could not load the reference file. Please make sure the URL is public, the file opens in a browser, and then try again.";
  }
  if (code === "unsupported_image_format") {
    return "That image format is not supported. Please use JPG, PNG, or WEBP and try again.";
  }
  if (code === "unsupported_video_format") {
    return "That video format is not supported. Please use MP4, MOV, or WEBM and try again.";
  }
  if (code === "unsupported_audio_format") {
    return "That audio format is not supported. Please use MP3, WAV, or OGG and try again.";
  }
  if (code === "image_too_small") {
    const width = ctx.min_width;
    const height = ctx.min_height;
    return `The reference image is too small.${width && height ? ` Please use an image at least ${width}x${height}px.` : " Please use a larger image."}`;
  }
  if (
    code === "image_too_large" ||
    normalizedMessage.includes("image dimensions are too large") ||
    normalizedMessage.includes("maximum dimensions are")
  ) {
    const dimMatch = /(\d{3,5})\s*x\s*(\d{3,5})/i.exec(`${modelError?.msg || ""} ${rawMessage}`);
    const width = ctx.max_width || dimMatch?.[1];
    const height = ctx.max_height || dimMatch?.[2];
    return `The reference image is too large.${width && height ? ` Please use an image up to ${width}x${height}px.` : " Please use a smaller image."}`;
  }
  if (code === "file_too_large") {
    const maxSize = formatBytes(ctx.max_size);
    return `The uploaded file is too large.${maxSize ? ` Please use a file under ${maxSize}.` : " Please use a smaller file."}`;
  }
  if (code === "audio_duration_too_long" || code === "video_duration_too_long") {
    const maxDuration = ctx.max_duration;
    return `The media file is too long.${maxDuration ? ` Please keep it under ${maxDuration} seconds.` : " Please use a shorter file."}`;
  }
  if (code === "audio_duration_too_short" || code === "video_duration_too_short") {
    const minDuration = ctx.min_duration;
    return `The media file is too short.${minDuration ? ` Please use at least ${minDuration} seconds.` : " Please use a longer file."}`;
  }
  if (code === "no_media_generated") {
    return "The model could not produce a usable result from this input. Please adjust the prompt or reference media and try again.";
  }
  if (code === "feature_not_supported" || code === "one_of") {
    return "This combination of settings is not supported by the selected model. Please adjust the settings and try again.";
  }
  if (code === "generation_timeout" || code === "request_timeout" || code === "startup_timeout") {
    return "The provider took too long to finish this request. Please try again in a moment or use a simpler prompt.";
  }
  if (code.startsWith("runner_") || code === "downstream_service_unavailable" || code === "downstream_service_error") {
    return "The provider is temporarily having trouble. Please try again in a moment.";
  }
  if (code === "bad_request") {
    return "The provider could not accept this request. Please adjust the input and try again.";
  }
  return modelError?.msg || "The provider could not complete this request. Please adjust the input and try again.";
}

export function extractFalCostUsd(value: unknown): number | null {
  const seen = new Set<unknown>();
  const candidates: number[] = [];

  function visit(node: unknown, key = "") {
    if (!node || candidates.length > 12) return;
    if (typeof node === "object") {
      if (seen.has(node)) return;
      seen.add(node);
      for (const [childKey, childValue] of Object.entries(node as Record<string, unknown>)) {
        visit(childValue, childKey);
      }
      return;
    }
    if (typeof node !== "number" && typeof node !== "string") return;
    const normalizedKey = key.toLowerCase();
    if (!normalizedKey.includes("cost")) return;
    const amount = typeof node === "number" ? node : Number.parseFloat(node);
    if (Number.isFinite(amount) && amount > 0 && amount < 1000) {
      candidates.push(amount);
    }
  }

  visit(value);
  return candidates.length ? Math.max(...candidates) : null;
}

export function parseFalFailure(payload: unknown, headers?: Headers | null, status = 0): FalFailureInfo {
  const modelError = firstModelError(payload);
  const headerCode = headers?.get("x-fal-error-type") || null;
  const code = modelError?.type || requestErrorType(payload) || headerCode || `fal_http_${status || "error"}`;
  const message = modelError?.msg || requestErrorDetail(payload) || (payload && typeof payload === "object" ? JSON.stringify(payload).slice(0, 500) : "fal.ai request failed.");
  return {
    code,
    message,
    userMessage: userMessageForError(code, modelError, message),
    retryable: retryableFromHeader(headers?.get("x-fal-retryable") || null),
    costUsd: extractFalCostUsd(payload),
    details: payload
  };
}

export async function falApiErrorFromResponse(response: Response) {
  let payload: unknown = null;
  try {
    payload = await response.clone().json();
  } catch {
    try {
      payload = { detail: await response.text() };
    } catch {
      payload = { detail: "fal.ai request failed." };
    }
  }
  return new FalApiError(response.status, parseFalFailure(payload, response.headers, response.status));
}

export function falActualCreditsFromCost(costUsd: number | null, estimatedCredits: number, provider?: string | null) {
  if (!Number.isFinite(costUsd || 0) || !costUsd || costUsd <= 0) return 0;
  const actualCredits = isSeedModelProvider(provider) || provider === TOPAZ_VIDEO_PROVIDER ? seedModelCreditsFromCostUsd(costUsd, 0)
    : provider && isGptImageProvider(provider) ? gptImageCreditsFromCostUsd(costUsd, 0) : creditsFromFalUsd(costUsd, 1);
  return Math.min(Math.max(0, estimatedCredits), actualCredits);
}

export function falRefundCreditsFromCost(costUsd: number | null, estimatedCredits: number, provider?: string | null) {
  return Math.max(0, estimatedCredits - falActualCreditsFromCost(costUsd, estimatedCredits, provider));
}

export function formatFalFailureReason(info: FalFailureInfo, estimatedCredits: number, refundedCredits: number) {
  const actualCredits = Math.max(0, estimatedCredits - refundedCredits);
  const creditNote =
    actualCredits > 0
      ? `The provider reported a processing cost, so ${actualCredits} credits were used and ${refundedCredits} credits were returned.`
      : refundedCredits > 0
        ? `${refundedCredits} credits were returned to your balance.`
        : "No additional credits were used.";
  return `${info.userMessage} ${creditNote}`;
}
