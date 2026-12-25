import { isPublicReferenceUrl } from "./heygen-reference-video";
import { referencePromptAssets, referencePromptParts } from "./reference-prompt";

export const MUSE_VIDEO_2_PROVIDER = "muse-video-2";
export const MUSE_VIDEO_2_GUIDE_PATH = "/video/muse-video-2";
export const MUSE_VIDEO_2_BASE = "meta/muse-video-2";

export type MuseVideoWorkflow = "text-to-video" | "image-to-video" | "reference-to-video";

export function museVideo2StudioHref(
  workflow: MuseVideoWorkflow = "text-to-video",
  settings: Record<string, string> = {}
) {
  return `/studio?${new URLSearchParams({
    mode: "video",
    workflow,
    provider: MUSE_VIDEO_2_PROVIDER,
    duration: "4s",
    resolution: "720p",
    ...settings
  })}`;
}

export const MUSE_VIDEO_2_RESOLUTIONS = ["720p"] as const;
export type MuseVideoResolution = (typeof MUSE_VIDEO_2_RESOLUTIONS)[number];

export const MUSE_VIDEO_2_RATIOS = ["16:9", "9:16", "1:1", "4:3", "3:4", "21:9"] as const;
export const MUSE_VIDEO_2_I2V_RATIOS = ["source", ...MUSE_VIDEO_2_RATIOS] as const;

export const MUSE_VIDEO_2_MIN_DURATION = 4;
export const MUSE_VIDEO_2_MAX_DURATION = 30;
export const MUSE_VIDEO_2_DEFAULT_DURATION = 4;
export const MUSE_VIDEO_2_ENTRY_MAX_SECONDS = 4;

export const MUSE_VIDEO_2_DURATIONS = Array.from(
  { length: MUSE_VIDEO_2_MAX_DURATION - MUSE_VIDEO_2_MIN_DURATION + 1 },
  (_, index) => `${index + MUSE_VIDEO_2_MIN_DURATION}s`
);

export const MUSE_VIDEO_2_IMAGE_LIMIT = 20;
export const MUSE_VIDEO_2_MAX_IMAGE_EDGE = 4096;
export const MUSE_VIDEO_2_TARGET_IMAGE_EDGE = 2048;
export const MUSE_VIDEO_2_AUDIO_LIMIT = 5;
export const MUSE_VIDEO_2_AUDIO_BYTES = 15 * 1024 * 1024;
export const MUSE_VIDEO_2_PROMPT_LIMIT = 32000;
export const MUSE_VIDEO_2_I2V_PROMPT_LIMIT = 31964;
export const MUSE_VIDEO_2_SECOND_PRICE_USD = 0.08;
export const MUSE_VIDEO_2_PROMO_SECOND_PRICE_USD = 0.04;
/** 50% OFF fal.ai promotion through Jan 1, 2027 UTC (inclusive). */
export const MUSE_VIDEO_2_PROMOTION_END = Date.parse("2027-01-02T00:00:00Z");

export function isMuseVideo2Promotion(pricingTime = Date.now()) {
  return pricingTime < MUSE_VIDEO_2_PROMOTION_END;
}

export function museVideo2SecondPriceUsd(pricingTime = Date.now()) {
  return isMuseVideo2Promotion(pricingTime) ? MUSE_VIDEO_2_PROMO_SECOND_PRICE_USD : MUSE_VIDEO_2_SECOND_PRICE_USD;
}

export type MuseVideoRequest = {
  mode: string;
  videoWorkflow?: string;
  prompt?: string;
  duration: string;
  ratio: string;
  resolution?: string;
  imageUrls?: string[];
  videoUrls?: string[];
  audioUrls?: string[];
};

export function museVideo2Endpoint(workflow?: string) {
  if (workflow === "image-to-video" || workflow === "reference-to-video") {
    return `${MUSE_VIDEO_2_BASE}/${workflow}`;
  }
  return `${MUSE_VIDEO_2_BASE}/text-to-video`;
}

export function museVideo2Resolution(value?: string | null): MuseVideoResolution {
  void value;
  return "720p";
}

export function museVideo2Duration(value?: string | null): number {
  const parsed = Number.parseInt(String(value ?? ""), 10);
  return Number.isInteger(parsed) && parsed >= MUSE_VIDEO_2_MIN_DURATION && parsed <= MUSE_VIDEO_2_MAX_DURATION
    ? parsed
    : MUSE_VIDEO_2_DEFAULT_DURATION;
}

export function museVideo2CostUsd(input: { duration?: string | null; pricingTime?: number }): number {
  const seconds = museVideo2Duration(input.duration);
  const rate = museVideo2SecondPriceUsd(input.pricingTime);
  return Math.round(seconds * rate * 10_000) / 10_000;
}

/**
 * Entry breakeven tier (1x fal cost: $0.16 -> 24 credits during 50% promo;
 * $0.32 -> 48 credits after Jan 1, 2027 UTC) applies to the default lowest
 * tier (720p, 4s). Longer clips (5s-30s) use the standard profitable margin tier.
 */
export function isMuseVideo2EntryTier(input: {
  duration?: string | null;
  resolution?: string | null;
}): boolean {
  return museVideo2Resolution(input.resolution) === "720p" && museVideo2Duration(input.duration) <= MUSE_VIDEO_2_ENTRY_MAX_SECONDS;
}

export function prepareMuseVideo2ReferencePrompt(
  prompt: string,
  images?: string[],
  audio?: string[]
) {
  const parts = referencePromptParts(prompt, referencePromptAssets(images ?? [], [], audio));
  const labels = { image: "@Image", video: "@Video", audio: "@Audio" } as const;
  return {
    prompt: parts.map(({ text, asset }) => (asset ? `${labels[asset.kind]}${asset.index}` : text)).join(""),
    missing: parts.some((part) => part.missing)
  };
}

function isValidDurationInput(duration: string) {
  const match = /^(\d+)s?$/.exec(duration.trim());
  if (!match) return false;
  const seconds = Number.parseInt(match[1], 10);
  return Number.isInteger(seconds) && seconds >= MUSE_VIDEO_2_MIN_DURATION && seconds <= MUSE_VIDEO_2_MAX_DURATION;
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

const MUSE_VIDEO_2_ERRORS = {
  workflow: "Muse Video 2 requires Text to Video, Image to Video, or Reference to Video.",
  prompt: "Prompt is required for Muse Video 2.",
  promptLength: "Prompt exceeds the maximum length for Muse Video 2.",
  duration: "Muse Video 2 supports durations from 4 to 30 seconds.",
  resolution: "Muse Video 2 generates at 720p resolution.",
  ratio: "Unsupported Muse Video 2 aspect ratio.",
  media: "Use up to 20 reference images and 5 public audio URLs.",
  referenceWorkflow: "Select Reference to Video to use audio references.",
  noVideoRefs: "Muse Video 2 Reference to Video accepts images and audio references (up to 20 images and 5 audio files).",
  images: "Use one start image in Image to Video.",
  startImage: "Image to Video requires a start image.",
  missingMention: "Update any prompt references that do not have matching media."
} as const;

function museVideo2Issue(body: MuseVideoRequest): keyof typeof MUSE_VIDEO_2_ERRORS | null {
  if (
    body.mode !== "video" ||
    !["text-to-video", "image-to-video", "reference-to-video"].includes(body.videoWorkflow || "")
  ) {
    return "workflow";
  }
  const trimmedPrompt = body.prompt?.trim() || "";
  if (!trimmedPrompt) return "prompt";
  const maxLen = body.videoWorkflow === "image-to-video" ? MUSE_VIDEO_2_I2V_PROMPT_LIMIT : MUSE_VIDEO_2_PROMPT_LIMIT;
  if (trimmedPrompt.length > maxLen) return "promptLength";
  if (!isValidDurationInput(body.duration)) return "duration";
  if (
    body.resolution !== undefined &&
    !MUSE_VIDEO_2_RESOLUTIONS.includes(body.resolution.toLowerCase() as MuseVideoResolution)
  ) {
    return "resolution";
  }
  const validRatio =
    MUSE_VIDEO_2_RATIOS.includes(body.ratio as (typeof MUSE_VIDEO_2_RATIOS)[number]) ||
    (body.videoWorkflow === "image-to-video" && body.ratio === "source");
  if (!validRatio) return "ratio";

  if (body.videoWorkflow === "reference-to-video") {
    if (body.videoUrls?.length) return "noVideoRefs";
    if (!validImages(body.imageUrls, MUSE_VIDEO_2_IMAGE_LIMIT) || !validMedia(body.audioUrls, MUSE_VIDEO_2_AUDIO_LIMIT)) {
      return "media";
    }
    const prepared = prepareMuseVideo2ReferencePrompt(trimmedPrompt, body.imageUrls, body.audioUrls);
    if (prepared.missing) return "missingMention";
  } else {
    if (body.videoUrls?.length || body.audioUrls?.length) return "referenceWorkflow";
    if (!validImages(body.imageUrls, body.videoWorkflow === "image-to-video" ? 1 : 0)) return "images";
    if (body.videoWorkflow === "image-to-video" && !body.imageUrls?.length) return "startImage";
  }
  return null;
}

export function museVideo2Error(body: MuseVideoRequest): string | null {
  const issue = museVideo2Issue(body);
  return issue ? MUSE_VIDEO_2_ERRORS[issue] : null;
}

export function museVideo2ValidationKey(body: MuseVideoRequest): string | null {
  const issue = museVideo2Issue(body);
  if (!issue) return null;
  if (issue === "missingMention") return "studio.mention.missing";
  return `studio.museVideo2.validation.${issue}`;
}

export function buildMuseVideo2Input(body: MuseVideoRequest, prompt: string): Record<string, unknown> {
  const duration = museVideo2Duration(body.duration);
  const resolution = museVideo2Resolution(body.resolution);
  const explicitRatio = MUSE_VIDEO_2_RATIOS.includes(body.ratio as (typeof MUSE_VIDEO_2_RATIOS)[number])
    ? body.ratio
    : null;
  const images = (body.imageUrls || []).map((url) => url.trim()).filter(Boolean);
  const audios = (body.audioUrls || []).map((url) => url.trim()).filter(Boolean);

  if (body.videoWorkflow === "image-to-video") {
    return {
      prompt: prompt.trim(),
      image_url: images[0],
      duration,
      resolution,
      ...(explicitRatio ? { aspect_ratio: explicitRatio } : {})
    };
  }

  if (body.videoWorkflow === "reference-to-video") {
    const prepared = prepareMuseVideo2ReferencePrompt(prompt.trim(), images, audios);
    return {
      prompt: prepared.prompt,
      duration,
      resolution,
      aspect_ratio: explicitRatio || "16:9",
      ...(images.length ? { reference_image_urls: images.slice(0, MUSE_VIDEO_2_IMAGE_LIMIT) } : {}),
      ...(audios.length ? { reference_audio_urls: audios.slice(0, MUSE_VIDEO_2_AUDIO_LIMIT) } : {})
    };
  }

  return {
    prompt: prompt.trim(),
    duration,
    resolution,
    aspect_ratio: explicitRatio || "16:9"
  };
}
