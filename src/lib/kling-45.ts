import { isPublicReferenceUrl } from "./heygen-reference-video";
import { referencePromptAssets, referencePromptParts } from "./reference-prompt";

export const KLING_45_PROVIDER = "kling-4.5-preview-video";
export const KLING_45_GUIDE_PATH = "/video/kling-4-5";
export const KLING_45_BASE = "kling/v4.5-preview";
export const KLING_45_DRAFT_TO_VIDEO_ENDPOINT = `${KLING_45_BASE}/draft-to-video`;
export const KLING_45_MIN_DURATION = 3;
export const KLING_45_MAX_DURATION = 45;
export const KLING_45_DEFAULT_DURATION = 3;
export const KLING_45_HOOK_DURATION = 3;
export const KLING_45_HOOK_CREDITS_480P = 20;
export const KLING_45_ENTRY_MAX_SECONDS = 5;
export const KLING_45_DURATIONS = Array.from(
  { length: KLING_45_MAX_DURATION - KLING_45_MIN_DURATION + 1 },
  (_, index) => `${index + KLING_45_MIN_DURATION}s`
);
export const KLING_45_RESOLUTIONS = ["480p", "1080p"] as const;
export type Kling45Resolution = (typeof KLING_45_RESOLUTIONS)[number];
export const KLING_45_RATIOS = ["auto", "16:9", "9:16", "1:1", "4:3", "3:4", "21:9"] as const;
export const KLING_45_I2V_RATIOS = ["source"] as const;
export const KLING_45_IMAGE_LIMIT = 9;
export const KLING_45_DRAFT_SECOND_PRICE_USD = 0.066;
export const KLING_45_HD_SECOND_PRICE_USD = 0.246;
export const KLING_45_DRAFT_EXPIRY_BUFFER_MS = 60_000;

export type Kling45Request = {
  mode: string;
  videoWorkflow?: string;
  prompt?: string;
  duration: string;
  ratio: string;
  resolution?: string;
  imageUrls?: string[];
  videoUrls?: string[];
  audioUrls?: string[];
  enableSafetyChecker?: boolean;
};

export function kling45Endpoint(workflow?: string) {
  if (workflow === "image-to-video" || workflow === "reference-to-video") {
    return `${KLING_45_BASE}/${workflow}`;
  }
  return `${KLING_45_BASE}/text-to-video`;
}

export function kling45Resolution(value?: string | null): Kling45Resolution {
  return value?.toLowerCase() === "1080p" ? "1080p" : "480p";
}

export function kling45Duration(value?: string | null): number {
  const parsed = Number.parseInt(String(value ?? ""), 10);
  return Number.isInteger(parsed) && parsed >= KLING_45_MIN_DURATION && parsed <= KLING_45_MAX_DURATION
    ? parsed
    : KLING_45_DEFAULT_DURATION;
}

export function kling45SecondPriceUsd(resolution?: string | null): number {
  return kling45Resolution(resolution) === "1080p" ? KLING_45_HD_SECOND_PRICE_USD : KLING_45_DRAFT_SECOND_PRICE_USD;
}

export function kling45CostUsd(input: { duration?: string | null; resolution?: string | null }): number {
  const seconds = kling45Duration(input.duration);
  const rate = kling45SecondPriceUsd(input.resolution);
  return Math.round(seconds * rate * 10_000) / 10_000;
}

export function isKling45HookTier(input: { duration?: string | null; resolution?: string | null }): boolean {
  return kling45Resolution(input.resolution) === "480p" && kling45Duration(input.duration) === KLING_45_HOOK_DURATION;
}

export function isKling45EntryTier(input: { duration?: string | null; resolution?: string | null }): boolean {
  const seconds = kling45Duration(input.duration);
  return kling45Resolution(input.resolution) === "480p" && seconds > KLING_45_HOOK_DURATION && seconds <= KLING_45_ENTRY_MAX_SECONDS;
}

/**
 * fal.ai Kling 4.5 prompt budget:
 * English/ASCII characters / 52000 + other characters / 22000 <= 1.
 */
export function isKling45PromptWithinBudget(prompt: string): boolean {
  let ascii = 0;
  let other = 0;
  for (const ch of prompt) {
    if (ch.charCodeAt(0) <= 0x7f) ascii += 1;
    else other += 1;
  }
  return ascii / 52000 + other / 22000 <= 1;
}

export function prepareKling45ReferencePrompt(prompt: string, images?: string[]) {
  const parts = referencePromptParts(prompt, referencePromptAssets(images ?? [], [], []));
  return {
    prompt: parts.map(({ text, asset }) => (asset ? `@Image${asset.index}` : text)).join(""),
    missing: parts.some((part) => part.missing)
  };
}

/**
 * Kling 4.5 Image-to-Video documents `@image_1` (start frame) and `@image_2` (end frame).
 * Convert Studio's `@Image1` / `@Image2` tags cleanly while preserving user text.
 */
export function prepareKling45ImageToVideoPrompt(prompt: string, imageCount: number): string {
  const trimmed = prompt.trim();
  if (!trimmed) return "";
  return trimmed
    .replace(/@image\s*1\b/gi, "@image_1")
    .replace(/@image\s*2\b/gi, imageCount >= 2 ? "@image_2" : "@image_1");
}

function isValidDurationInput(duration: string) {
  const match = /^(\d+)s?$/.exec(duration.trim());
  if (!match) return false;
  const seconds = Number.parseInt(match[1], 10);
  return Number.isInteger(seconds) && seconds >= KLING_45_MIN_DURATION && seconds <= KLING_45_MAX_DURATION;
}

function validImages(value: unknown, maximum: number) {
  return (
    value === undefined ||
    (Array.isArray(value) &&
      value.length <= maximum &&
      value.every(
        (url) =>
          isPublicReferenceUrl(url) ||
          (typeof url === "string" &&
            /^data:image\/(?:jpeg|png|webp|bmp|tiff|gif|heic|heif);base64,[A-Za-z0-9+/=]+$/i.test(url))
      ))
  );
}

const KLING_45_ERRORS = {
  workflow: "Kling 4.5 Preview supports Text to Video, Image to Video, and Reference to Video.",
  duration: "Kling 4.5 Preview supports durations from 3 to 45 seconds.",
  resolution: "Kling 4.5 Preview supports 480p (Draft Mode) or 1080p.",
  ratio: "Unsupported Kling 4.5 Preview aspect ratio.",
  prompt: "Prompt is required.",
  promptEndFrame: "A prompt is required when using an end frame.",
  promptLength: "Prompt exceeds Kling 4.5 Preview's maximum length.",
  images: "Image to Video supports a start frame and an optional end frame (up to 2 images).",
  startImage: "Image to Video requires a start frame image.",
  referenceImages: "Reference to Video requires 1 to 9 reference images.",
  noVideoAudioRefs: "Kling 4.5 Preview Reference to Video supports reference images only (1 to 9 images).",
  missingMention: "Your prompt references an image that has not been uploaded."
} as const;

type Kling45ErrorCode = keyof typeof KLING_45_ERRORS;

function kling45Issue(body: Kling45Request): Kling45ErrorCode | null {
  if (body.mode !== "video") return "workflow";
  const workflow = body.videoWorkflow || "text-to-video";
  if (!["text-to-video", "image-to-video", "reference-to-video"].includes(workflow)) return "workflow";
  if (!isValidDurationInput(body.duration)) return "duration";
  if (body.resolution !== undefined && !KLING_45_RESOLUTIONS.includes(body.resolution.toLowerCase() as Kling45Resolution)) {
    return "resolution";
  }

  const prompt = (body.prompt || "").trim();
  if (prompt && !isKling45PromptWithinBudget(prompt)) return "promptLength";

  if (workflow === "text-to-video") {
    if (!KLING_45_RATIOS.includes(body.ratio as (typeof KLING_45_RATIOS)[number])) return "ratio";
    if (!prompt) return "prompt";
    if (body.imageUrls?.length || body.videoUrls?.length || body.audioUrls?.length) return "images";
    return null;
  }

  if (workflow === "image-to-video") {
    if (body.ratio !== "source" && !KLING_45_RATIOS.includes(body.ratio as (typeof KLING_45_RATIOS)[number])) {
      return "ratio";
    }
    if (!validImages(body.imageUrls, 2)) return "images";
    if (!body.imageUrls?.length) return "startImage";
    if (body.imageUrls.length >= 2 && !prompt) return "promptEndFrame";
    if (body.videoUrls?.length || body.audioUrls?.length) return "noVideoAudioRefs";
    return null;
  }

  // reference-to-video
  if (!KLING_45_RATIOS.includes(body.ratio as (typeof KLING_45_RATIOS)[number])) return "ratio";
  if (body.videoUrls?.length || body.audioUrls?.length) return "noVideoAudioRefs";
  if (!validImages(body.imageUrls, KLING_45_IMAGE_LIMIT) || !body.imageUrls?.length) return "referenceImages";
  if (!prompt) return "prompt";
  if (prepareKling45ReferencePrompt(prompt, body.imageUrls).missing) return "missingMention";
  return null;
}

export function kling45Error(body: Kling45Request): string | null {
  const issue = kling45Issue(body);
  return issue ? KLING_45_ERRORS[issue] : null;
}

export function kling45ValidationKey(body: Kling45Request): string | null {
  const issue = kling45Issue(body);
  if (!issue) return null;
  if (issue === "missingMention") return "studio.mention.missing";
  return `studio.kling45.validation.${issue}`;
}

export function buildKling45Input(body: Kling45Request, prompt: string): Record<string, unknown> {
  const workflow = body.videoWorkflow || (body.imageUrls?.length ? "image-to-video" : "text-to-video");
  const duration = kling45Duration(body.duration);
  const resolution = kling45Resolution(body.resolution);
  const enable_safety_checker = body.enableSafetyChecker !== false;

  if (workflow === "image-to-video") {
    const start_image_url = body.imageUrls?.[0]?.trim() || "";
    const end_image_url = body.imageUrls?.[1]?.trim() || "";
    const preparedPrompt = prepareKling45ImageToVideoPrompt(prompt, end_image_url ? 2 : 1);
    return {
      ...(preparedPrompt ? { prompt: preparedPrompt } : {}),
      start_image_url,
      ...(end_image_url ? { end_image_url } : {}),
      duration,
      resolution,
      enable_safety_checker
    };
  }

  if (workflow === "reference-to-video") {
    const image_urls = (body.imageUrls || []).slice(0, KLING_45_IMAGE_LIMIT).map((url) => url.trim()).filter(Boolean);
    const prepared = prepareKling45ReferencePrompt(prompt.trim(), image_urls);
    const aspect_ratio = KLING_45_RATIOS.includes(body.ratio as (typeof KLING_45_RATIOS)[number]) ? body.ratio : "auto";
    return {
      prompt: prepared.prompt,
      image_urls,
      duration,
      resolution,
      aspect_ratio,
      enable_safety_checker
    };
  }

  const aspect_ratio = KLING_45_RATIOS.includes(body.ratio as (typeof KLING_45_RATIOS)[number]) ? body.ratio : "16:9";
  return {
    prompt: prompt.trim(),
    duration,
    resolution,
    aspect_ratio,
    enable_safety_checker
  };
}

export function kling45StudioHref(
  workflow: "text-to-video" | "image-to-video" | "reference-to-video" = "text-to-video",
  settings: { duration?: string; resolution?: Kling45Resolution; ratio?: string; prompt?: string } = {}
) {
  return `/studio?${new URLSearchParams({
    mode: "video",
    workflow,
    provider: KLING_45_PROVIDER,
    duration: settings.duration || `${KLING_45_DEFAULT_DURATION}s`,
    resolution: settings.resolution || "480p",
    ...(settings.ratio ? { ratio: settings.ratio } : {}),
    ...(settings.prompt ? { prompt: settings.prompt } : {})
  }).toString()}`;
}

export type Kling45DraftMetadata = {
  draftId: string;
  draftExpiresAt: number | null;
  durationSeconds: number;
};

/**
 * Extracts server-side draft metadata from a completed Kling 4.5 480p task's
 * `raw_result` and `request_settings`. Never expose `draftId` directly to browsers.
 */
export function extractKling45DraftMetadata(
  rawResult: unknown,
  requestSettings?: Record<string, unknown> | null
): Kling45DraftMetadata | null {
  if (!rawResult || typeof rawResult !== "object") return null;
  const record = rawResult as Record<string, unknown>;
  const draftId = typeof record.draft_id === "string" ? record.draft_id.trim() : "";
  if (!draftId || draftId.length > 256) return null;
  const rawExpires = record.draft_expires_at;
  const draftExpiresAt =
    typeof rawExpires === "number" && Number.isFinite(rawExpires) && rawExpires > 0
      ? Math.trunc(rawExpires)
      : null;
  const durationSetting = requestSettings?.duration;
  const durationSeconds = kling45Duration(
    typeof durationSetting === "string" || typeof durationSetting === "number" ? String(durationSetting) : null
  );
  return { draftId, draftExpiresAt, durationSeconds };
}

export function isKling45DraftConvertible(
  meta: Pick<Kling45DraftMetadata, "draftExpiresAt"> | null,
  now = Date.now()
): boolean {
  if (!meta) return false;
  if (meta.draftExpiresAt === null) return true;
  return now < meta.draftExpiresAt - KLING_45_DRAFT_EXPIRY_BUFFER_MS;
}
