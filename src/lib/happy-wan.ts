import { isPublicReferenceUrl } from "./heygen-reference-video";
import { referencePromptAssets, referencePromptParts } from "./reference-prompt";

export const HAPPY_WAN_PROVIDER = "happy-wan-video";
export const HAPPY_WAN_GUIDE_PATH = "/video/happy-wan";
export const HAPPY_WAN_BASE = "alibaba/happy-wan";

export function happyWanStudioHref(
  workflow: HappyWanWorkflow = "text-to-video",
  settings: Record<string, string> = {}
) {
  return `/studio?${new URLSearchParams({
    mode: "video",
    workflow,
    provider: HAPPY_WAN_PROVIDER,
    duration: "4s",
    resolution: "480p",
    ...settings
  })}`;
}
export const HAPPY_WAN_PROMOTION_END = Date.parse("2026-12-14T00:00:00Z");

export const HAPPY_WAN_RESOLUTIONS = ["480p", "720p", "1080p"] as const;
export type HappyWanResolution = (typeof HAPPY_WAN_RESOLUTIONS)[number];

export const HAPPY_WAN_RATIOS = ["adaptive", "16:9", "9:16", "1:1", "4:3", "3:4", "21:9"] as const;
export const HAPPY_WAN_DURATIONS = Array.from({ length: 44 }, (_, index) => `${index + 2}s`);

export const HAPPY_WAN_MIN_DURATION = 2;
export const HAPPY_WAN_MAX_DURATION = 45;
export const HAPPY_WAN_DEFAULT_DURATION = 4;
export const HAPPY_WAN_ENTRY_MAX_SECONDS = 5;

export const HAPPY_WAN_IMAGE_LIMIT = 50;
export const HAPPY_WAN_VIDEO_LIMIT = 10;
export const HAPPY_WAN_AUDIO_LIMIT = 10;
export const HAPPY_WAN_AUDIO_BYTES = 15 * 1024 * 1024;
export const HAPPY_WAN_REFERENCE_VIDEO_MAX_SECONDS = 45;

export type HappyWanWorkflow = "text-to-video" | "image-to-video" | "reference-to-video";

export type HappyWanRequest = {
  mode: string;
  videoWorkflow?: string;
  prompt?: string;
  duration: string;
  ratio: string;
  resolution?: string;
  imageUrls?: string[];
  videoUrls?: string[];
  audioUrls?: string[];
  generateAudio?: boolean;
  enableSafetyChecker?: boolean;
};

export function isHappyWanPromotion(pricingTime = Date.now()) {
  return pricingTime < HAPPY_WAN_PROMOTION_END;
}

export function happyWanEndpoint(workflow?: string) {
  if (workflow === "image-to-video" || workflow === "reference-to-video") {
    return `${HAPPY_WAN_BASE}/${workflow}`;
  }
  return `${HAPPY_WAN_BASE}/text-to-video`;
}

export function happyWanResolution(value?: string | null): HappyWanResolution {
  const normalized = value?.toLowerCase();
  if (normalized === "720p" || normalized === "1080p") return normalized;
  return "480p";
}

export function happyWanDuration(value?: string | null): number | "auto" {
  if (value === "auto") return "auto";
  const parsed = Number.parseInt(String(value ?? ""), 10);
  return Number.isInteger(parsed) && parsed >= HAPPY_WAN_MIN_DURATION && parsed <= HAPPY_WAN_MAX_DURATION
    ? parsed
    : HAPPY_WAN_DEFAULT_DURATION;
}

export function happyWanQuoteSeconds(value?: string | null): number {
  const duration = happyWanDuration(value);
  return duration === "auto" ? HAPPY_WAN_MAX_DURATION : duration;
}

export function happyWanSecondPriceUsd(resolution?: string | null, pricingTime = Date.now()): number {
  const resolved = happyWanResolution(resolution);
  const listRate = resolved === "1080p" ? 0.2 : resolved === "720p" ? 0.1 : 0.05;
  return isHappyWanPromotion(pricingTime) ? listRate * 0.5 : listRate;
}

export function happyWanCostUsd(input: {
  resolution?: string | null;
  duration?: string | null;
  videoWorkflow?: string;
  referenceVideoCount?: number;
  pricingTime?: number;
}): number {
  const outputSeconds = happyWanQuoteSeconds(input.duration);
  // Remote video durations are untrusted: quote the documented 45s combined input
  // ceiling so browser metadata cannot underpay supplier reference-video billing.
  const hasRefVideos = input.videoWorkflow === "reference-to-video" && (input.referenceVideoCount || 0) > 0;
  const billableSeconds = outputSeconds + (hasRefVideos ? HAPPY_WAN_REFERENCE_VIDEO_MAX_SECONDS : 0);
  return billableSeconds * happyWanSecondPriceUsd(input.resolution, input.pricingTime);
}

/**
 * Entry breakeven pricing (1x fal cost) applies ONLY to short 480p clips (<= 5s)
 * without reference videos. Higher resolutions (720p/1080p), longer clips (> 5s,
 * e.g. 6s-45s / 15s / 30s), auto duration, and video-reference requests all use
 * the platform's profitable margin tier.
 */
export function isHappyWanEntryTier(input: {
  resolution?: string | null;
  duration?: string | null;
  videoWorkflow?: string;
  referenceVideoCount?: number;
}): boolean {
  const resolution = happyWanResolution(input.resolution);
  const duration = happyWanDuration(input.duration);
  const hasRefVideos = input.videoWorkflow === "reference-to-video" && (input.referenceVideoCount || 0) > 0;
  return resolution === "480p" && duration !== "auto" && duration <= HAPPY_WAN_ENTRY_MAX_SECONDS && !hasRefVideos;
}

export function prepareHappyWanReferencePrompt(
  prompt: string,
  images?: string[],
  videos?: string[],
  audio?: string[]
) {
  const parts = referencePromptParts(prompt, referencePromptAssets(images ?? [], videos, audio));
  const labels = { image: "Image", video: "Video", audio: "Audio" } as const;
  return {
    prompt: parts.map(({ text, asset }) => (asset ? `${labels[asset.kind]} ${asset.index}` : text)).join(""),
    missing: parts.some((part) => part.missing)
  };
}

function isValidDurationInput(duration: string) {
  if (duration === "auto") return true;
  const match = /^(\d+)s?$/.exec(duration.trim());
  if (!match) return false;
  const seconds = Number.parseInt(match[1], 10);
  return Number.isInteger(seconds) && seconds >= HAPPY_WAN_MIN_DURATION && seconds <= HAPPY_WAN_MAX_DURATION;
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

function validMedia(value: unknown, maximum: number) {
  return value === undefined || (Array.isArray(value) && value.length <= maximum && value.every(isPublicReferenceUrl));
}

const HAPPY_WAN_ERRORS = {
  workflow: "Happy Wan requires Text to Video, Image to Video, or Reference to Video.",
  prompt: "Prompt is required for Happy Wan.",
  duration: "Happy Wan supports durations from 2 to 45 seconds or auto.",
  resolution: "Happy Wan supports 480p, 720p, or 1080p resolution.",
  ratio: "Unsupported Happy Wan aspect ratio.",
  audio: "Invalid audio option.",
  safety: "Invalid safety checker option.",
  media: "Use up to 50 images, 10 public video URLs, and 10 public audio URLs.",
  referenceWorkflow: "Select Reference to Video to use video or audio references.",
  images: "Use one start image and an optional end image in Image to Video.",
  startImage: "Image to Video requires a start image.",
  missingMention: "Update any prompt references that do not have matching media."
} as const;

function happyWanIssue(body: HappyWanRequest): keyof typeof HAPPY_WAN_ERRORS | null {
  if (
    body.mode !== "video" ||
    !["text-to-video", "image-to-video", "reference-to-video"].includes(body.videoWorkflow || "")
  ) {
    return "workflow";
  }
  if (!body.prompt?.trim()) return "prompt";
  if (!isValidDurationInput(body.duration)) return "duration";
  if (
    body.resolution !== undefined &&
    !HAPPY_WAN_RESOLUTIONS.includes(body.resolution.toLowerCase() as HappyWanResolution)
  ) {
    return "resolution";
  }
  if (
    !HAPPY_WAN_RATIOS.includes(body.ratio as (typeof HAPPY_WAN_RATIOS)[number]) &&
    !(body.videoWorkflow === "image-to-video" && body.ratio === "source")
  ) {
    return "ratio";
  }
  if (body.generateAudio !== undefined && typeof body.generateAudio !== "boolean") return "audio";
  if (body.enableSafetyChecker !== undefined && typeof body.enableSafetyChecker !== "boolean") return "safety";

  if (body.videoWorkflow === "reference-to-video") {
    if (
      !validImages(body.imageUrls, HAPPY_WAN_IMAGE_LIMIT) ||
      !validMedia(body.videoUrls, HAPPY_WAN_VIDEO_LIMIT) ||
      !validMedia(body.audioUrls, HAPPY_WAN_AUDIO_LIMIT)
    ) {
      return "media";
    }
    const prepared = prepareHappyWanReferencePrompt(body.prompt.trim(), body.imageUrls, body.videoUrls, body.audioUrls);
    if (prepared.missing) return "missingMention";
  } else {
    if (body.videoUrls?.length || body.audioUrls?.length) return "referenceWorkflow";
    if (!validImages(body.imageUrls, body.videoWorkflow === "image-to-video" ? 2 : 0)) return "images";
    if (body.videoWorkflow === "image-to-video" && !body.imageUrls?.length) return "startImage";
  }
  return null;
}

export function happyWanError(body: HappyWanRequest): string | null {
  const issue = happyWanIssue(body);
  return issue ? HAPPY_WAN_ERRORS[issue] : null;
}

export function happyWanValidationKey(body: HappyWanRequest): string | null {
  const issue = happyWanIssue(body);
  if (!issue) return null;
  if (issue === "missingMention") return "studio.mention.missing";
  return `studio.happyWan.validation.${issue}`;
}

export function buildHappyWanInput(body: HappyWanRequest, prompt: string): Record<string, unknown> {
  const resolution = happyWanResolution(body.resolution);
  const duration = happyWanDuration(body.duration);
  const aspectRatio =
    body.ratio === "source" || !HAPPY_WAN_RATIOS.includes(body.ratio as (typeof HAPPY_WAN_RATIOS)[number])
      ? "adaptive"
      : body.ratio;
  const images = (body.imageUrls || []).map((url) => url.trim()).filter(Boolean);
  const videos = (body.videoUrls || []).map((url) => url.trim()).filter(Boolean);
  const audios = (body.audioUrls || []).map((url) => url.trim()).filter(Boolean);

  const common: Record<string, unknown> = {
    prompt: prompt.trim(),
    resolution,
    aspect_ratio: aspectRatio,
    duration: duration === "auto" ? null : duration,
    audio: body.generateAudio !== false,
    enable_safety_checker: body.enableSafetyChecker !== false
  };

  if (body.videoWorkflow === "image-to-video") {
    return {
      ...common,
      start_image_url: images[0],
      ...(images[1] ? { end_image_url: images[1] } : {})
    };
  }

  if (body.videoWorkflow === "reference-to-video") {
    const prepared = prepareHappyWanReferencePrompt(prompt.trim(), images, videos, audios);
    return {
      ...common,
      prompt: prepared.prompt,
      ...(images.length ? { reference_image_urls: images.slice(0, HAPPY_WAN_IMAGE_LIMIT) } : {}),
      ...(videos.length ? { reference_video_urls: videos.slice(0, HAPPY_WAN_VIDEO_LIMIT) } : {}),
      ...(audios.length ? { reference_audio_urls: audios.slice(0, HAPPY_WAN_AUDIO_LIMIT) } : {})
    };
  }

  return common;
}
