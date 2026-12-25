import { isPublicReferenceUrl } from "./heygen-reference-video";

export const MUSE_IMAGE_2_PROVIDER = "muse-image-2";
export const MUSE_IMAGE_2_GUIDE_PATH = "/image/muse-image-2";
export const MUSE_IMAGE_2_BASE = "meta/muse-image-2";

export type MuseImageWorkflow = "text-to-image" | "image-to-image";

export const MUSE_IMAGE_2_RATIOS = [
  "auto",
  "1:1",
  "16:9",
  "9:16",
  "4:3",
  "3:4",
  "3:2",
  "2:3",
  "4:5",
  "5:4",
  "21:9"
] as const;
export type MuseImageRatio = (typeof MUSE_IMAGE_2_RATIOS)[number];

export const MUSE_IMAGE_2_OUTPUT_FORMATS = ["png", "webp", "jpeg"] as const;
export type MuseImageOutputFormat = (typeof MUSE_IMAGE_2_OUTPUT_FORMATS)[number];

export const MUSE_IMAGE_2_IMAGE_LIMIT = 10;
export const MUSE_IMAGE_2_MAX_NUM_IMAGES = 4;
export const MUSE_IMAGE_2_UNIT_PRICE_USD = 0.01;

export type MuseImageRequest = {
  mode?: string;
  imageWorkflow?: string;
  prompt?: string;
  ratio?: string | null;
  imageUrls?: string[];
  numImages?: number | null;
  outputFormat?: string | null;
};

export function museImage2Endpoint(edit = false) {
  return edit ? `${MUSE_IMAGE_2_BASE}/edit` : MUSE_IMAGE_2_BASE;
}

export function museImage2StudioHref(
  workflow: MuseImageWorkflow = "text-to-image",
  settings: Record<string, string> = {}
) {
  return `/studio?${new URLSearchParams({
    mode: "image",
    workflow,
    provider: MUSE_IMAGE_2_PROVIDER,
    ...settings
  })}`;
}

export function museImage2OutputFormat(value?: string | null): MuseImageOutputFormat {
  const normalized = value?.trim().toLowerCase();
  return normalized && MUSE_IMAGE_2_OUTPUT_FORMATS.includes(normalized as MuseImageOutputFormat)
    ? (normalized as MuseImageOutputFormat)
    : "png";
}

export function museImage2NumImages(value?: number | null): number {
  const parsed = typeof value === "number" ? value : Number.parseInt(String(value ?? ""), 10);
  if (!Number.isFinite(parsed)) return 1;
  return Math.min(MUSE_IMAGE_2_MAX_NUM_IMAGES, Math.max(1, Math.trunc(parsed)));
}

export function museImage2CostUsd(numImages?: number | null): number {
  return Math.round(museImage2NumImages(numImages) * MUSE_IMAGE_2_UNIT_PRICE_USD * 10_000) / 10_000;
}

function validReferenceImages(value: unknown) {
  return (
    value === undefined ||
    (Array.isArray(value) &&
      value.length <= MUSE_IMAGE_2_IMAGE_LIMIT &&
      value.every(
        (url) =>
          isPublicReferenceUrl(url) ||
          (typeof url === "string" && /^data:image\/[a-z0-9.+-]+;base64,[A-Za-z0-9+/=]+$/i.test(url))
      ))
  );
}

export function museImage2Error(body: MuseImageRequest): string | null {
  if (body.mode !== "image" || !["text-to-image", "image-to-image"].includes(body.imageWorkflow || "text-to-image")) {
    return "Muse Image 2 requires an image generation or editing workflow.";
  }
  if (!body.prompt?.trim()) return "Prompt is required.";
  if (body.ratio !== undefined && body.ratio !== null && body.ratio !== "" && !MUSE_IMAGE_2_RATIOS.includes(body.ratio as MuseImageRatio)) {
    return "Select a supported Muse Image 2 aspect ratio.";
  }
  if (
    body.outputFormat !== undefined &&
    body.outputFormat !== null &&
    !MUSE_IMAGE_2_OUTPUT_FORMATS.includes(body.outputFormat.toLowerCase() as MuseImageOutputFormat)
  ) {
    return "Muse Image 2 supports PNG, WebP, or JPEG output.";
  }
  if (
    body.numImages !== undefined &&
    body.numImages !== null &&
    (!Number.isInteger(body.numImages) || body.numImages < 1 || body.numImages > MUSE_IMAGE_2_MAX_NUM_IMAGES)
  ) {
    return "Muse Image 2 supports 1–4 output images per request.";
  }
  if (!validReferenceImages(body.imageUrls)) {
    return "Muse Image 2 accepts up to 10 reference images.";
  }
  if (body.imageWorkflow === "image-to-image" && !body.imageUrls?.length) {
    return "Image editing requires at least one reference image.";
  }
  return null;
}

export function buildMuseImage2Input(body: MuseImageRequest, prompt: string): Record<string, unknown> {
  const images = (body.imageUrls || [])
    .map((url) => url.trim())
    .filter(Boolean)
    .slice(0, MUSE_IMAGE_2_IMAGE_LIMIT);
  const explicitRatio =
    body.ratio && body.ratio !== "auto" && MUSE_IMAGE_2_RATIOS.includes(body.ratio as MuseImageRatio)
      ? body.ratio
      : null;

  return {
    prompt: prompt.trim(),
    ...(images.length ? { image_urls: images } : {}),
    ...(explicitRatio ? { aspect_ratio: explicitRatio } : {}),
    num_images: museImage2NumImages(body.numImages),
    output_format: museImage2OutputFormat(body.outputFormat),
    sync_mode: false
  };
}
