import { MODEL_PRICING_ROWS, estimateGenerationCredits } from "./model-pricing";
import { SEEDANCE_FLASH_PROVIDER, seedanceFlashEndpoint } from "./seedance-flash";
import { HAPPY_WAN_PROVIDER, happyWanEndpoint } from "./happy-wan";
import { MUSE_VIDEO_2_PROVIDER, museVideo2Endpoint } from "./muse-video";
import { KLING_45_PROVIDER, kling45Endpoint } from "./kling-45";
import { MUSE_IMAGE_2_PROVIDER, museImage2Endpoint } from "./muse-image";
import { SEEDREAM_55_PROVIDER, seedream55Endpoint } from "./seedream-55";
import { MISCHIEF_PROVIDER, MISCHIEF_MODEL } from "./mischief";
import { GEMINI_TTS_PROVIDER, GEMINI_TTS_MODEL } from "./gemini-tts";
import { HEYGEN_VOICE_PROVIDER, HEYGEN_VOICE_MODEL, isHeygenVoiceFree } from "./heygen-voice";
import { GEMINI_OMNI_TEXT_MODEL, GEMINI_OMNI_IMAGE_MODEL } from "./gemini-omni";
import { isGptImageProvider, gptImageEndpoint } from "./gpt-image-models";

type FalPricingResponse = {
  unit_price?: number;
  unit?: string | null;
  currency?: string;
};

type FalPricingMapCache = {
  expiresAt: number;
  value: Map<string, FalPricingResponse>;
};

type FalModelEndpointCache = {
  expiresAt: number;
  value: Set<string>;
};

export type LiveModelPricingRow = {
  provider: string;
  label: string;
  mode: "image" | "video" | "audio";
  workflow: string;
  endpointId: string;
  falBasis: string;
  unitNote: string;
  fallbackCredits: number;
  typicalCredits: number;
  liveUnitPriceUsd: number | null;
  unit: string | null;
  currency: string;
  source: "live" | "fallback";
  checkedAt: string;
};

const CACHE_TTL_MS = 6 * 60 * 60 * 1000;
const cache = new Map<string, { expiresAt: number; value: FalPricingResponse | null }>();
let pricingMapCache: FalPricingMapCache | null = null;
let modelEndpointCache: FalModelEndpointCache | null = null;

const EXTRA_PRICING_ENDPOINT_IDS = [
  "google/nano-banana-3/edit",
  "fal-ai/nano-banana-pro/edit",
  "fal-ai/nano-banana/edit",
  "google/nano-banana-lite/edit"
];

function endpointForProvider(provider: string, hasReferences = false) {
  if (provider === SEEDANCE_FLASH_PROVIDER) return seedanceFlashEndpoint(hasReferences ? "image-to-video" : "text-to-video");
  if (provider === HAPPY_WAN_PROVIDER) return happyWanEndpoint(hasReferences ? "image-to-video" : "text-to-video");
  if (provider === MUSE_VIDEO_2_PROVIDER) return museVideo2Endpoint(hasReferences ? "image-to-video" : "text-to-video");
  if (provider === KLING_45_PROVIDER) return kling45Endpoint(hasReferences ? "image-to-video" : "text-to-video");
  if (provider === MUSE_IMAGE_2_PROVIDER) return museImage2Endpoint(hasReferences);
  if (provider === SEEDREAM_55_PROVIDER) return seedream55Endpoint(hasReferences);
  if (provider === HEYGEN_VOICE_PROVIDER) return HEYGEN_VOICE_MODEL;
  if (provider === GEMINI_TTS_PROVIDER) return GEMINI_TTS_MODEL;
  if (provider === MISCHIEF_PROVIDER) return MISCHIEF_MODEL;
  if (isGptImageProvider(provider)) return gptImageEndpoint(provider,hasReferences);
  if (provider === "nano-banana-image") return hasReferences ? "google/nano-banana-3/edit" : "google/nano-banana-3";
  if (provider === "nano-banana-edit") return "google/nano-banana-3/edit";
  if (provider === "nano-banana-pro") return hasReferences ? "fal-ai/nano-banana-pro/edit" : "fal-ai/nano-banana-pro";
  if (provider === "nano-banana-pro-edit") return "fal-ai/nano-banana-pro/edit";
  if (provider === "nano-banana-lite") return hasReferences ? "google/nano-banana-lite/edit" : "google/nano-banana-lite";
  if (provider === "nano-banana-2-lite") return "google/nano-banana-2-lite";
  if (provider === "flux-image") return "fal-ai/flux/schnell";
  if (provider === "flux-dev") return "fal-ai/flux/dev";
  if (provider === "topaz-image") return "fal-ai/topaz/upscale/image";
  if (provider === "bria-background-remove") return "fal-ai/bria/background/remove";
  if (provider === "seedance-video") return hasReferences ? "bytedance/seedance-2.0/image-to-video" : "bytedance/seedance-2.0/text-to-video";
  if (provider === "seedance-mini-video") return hasReferences ? "bytedance/seedance-2.0/mini/image-to-video" : "bytedance/seedance-2.0/mini/text-to-video";
  if (provider === "happy-horse-video") return hasReferences ? "alibaba/happy-horse/v1.1/image-to-video" : "alibaba/happy-horse/v1.1/text-to-video";
  if (provider === "kling-video") return hasReferences ? "fal-ai/kling-video/v3/pro/image-to-video" : "fal-ai/kling-video/v3/pro/text-to-video";
  if (provider === "kling-avatar-standard") return "fal-ai/kling-video/ai-avatar/v2/standard";
  if (provider === "kling-avatar-pro") return "fal-ai/kling-video/ai-avatar/v2/pro";
  if (provider === "heygen-video") return hasReferences ? "heygen/heygen-video/image-to-video" : "heygen/heygen-video/text-to-video";
  if (provider === "flux-3-max-video") return hasReferences ? "blackforestlabs/flux-3-max/image-to-video" : "blackforestlabs/flux-3-max/text-to-video";
  if (provider === "grok-video") return hasReferences ? "xai/grok-imagine-video/v1.5/lite/image-to-video" : "xai/grok-imagine-video/v1.5/lite/text-to-video";
  if (provider === "gemini-omni-flash-video") return hasReferences ? GEMINI_OMNI_IMAGE_MODEL : GEMINI_OMNI_TEXT_MODEL;
  if (provider === "minimax-h3-max-video") return hasReferences ? "minimax/h3-max/image-to-video" : "minimax/h3-max/text-to-video";
  if (provider === "minimax-h3-max-turbo-video") return hasReferences ? "minimax/h3-max-turbo/image-to-video" : "minimax/h3-max-turbo/text-to-video";
  if (provider === "minimax-music-2.6") return "fal-ai/minimax-music/v2.6";
  if (provider === "elevenlabs-tts") return "elevenlabs/tts/eleven-v4-turbo";
  return null;
}

function falAuthHeader() {
  const key = process.env.FAL_KEY?.trim();
  if (!key) return null;
  return key.toLowerCase().startsWith("key ") ? key : `Key ${key}`;
}

function configuredPricingEndpointIds() {
  return Array.from(new Set([...MODEL_PRICING_ROWS.map((row) => row.endpointId), ...EXTRA_PRICING_ENDPOINT_IDS]));
}

function normalizeFalPricingEntry(entry: unknown): FalPricingResponse | null {
  if (!entry || typeof entry !== "object") return null;
  const data = entry as Record<string, unknown>;
  const unitPrice = Number(data.unit_price ?? data.unitPrice ?? data.price);
  if (!Number.isFinite(unitPrice) || unitPrice <= 0) return null;
  const unit = typeof data.unit === "string" ? data.unit : null;
  const supportedUnits = new Set([
    "image",
    "images",
    "generation",
    "generations",
    "second",
    "seconds",
    "megapixel",
    "megapixels",
    "character",
    "characters",
    "1000 characters",
    "audio",
    "audios",
    "minute",
    "minutes",
    "output minute",
    "output minutes",
    "unit",
    "units"
  ]);
  if (unit && !supportedUnits.has(unit.toLowerCase())) return null;
  return {
    unit_price: unitPrice,
    unit,
    currency: typeof data.currency === "string" ? data.currency : "USD"
  };
}

function normalizeFalPricing(payload: unknown): FalPricingResponse | null {
  if (!payload || typeof payload !== "object") return null;
  const root = payload as Record<string, unknown>;
  const prices = Array.isArray(root.prices) ? root.prices : null;
  return normalizeFalPricingEntry(prices?.[0] || root);
}

async function getFalModelEndpointSet(endpointIds: string[]) {
  const now = Date.now();
  if (modelEndpointCache && modelEndpointCache.expiresAt > now) return modelEndpointCache.value;

  const authorization = falAuthHeader();
  const discovered = new Set<string>();

  try {
    for (let start = 0; start < endpointIds.length; start += 50) {
      const batch = endpointIds.slice(start, start + 50);
      const url = new URL("https://api.fal.ai/v1/models");
      url.searchParams.set("limit", String(batch.length));
      for (const endpointId of batch) url.searchParams.append("endpoint_id", endpointId);

      const response = await fetch(url.toString(), {
        headers: authorization ? { Authorization: authorization } : undefined,
        next: { revalidate: Math.floor(CACHE_TTL_MS / 1000) }
      });
      if (!response.ok) throw new Error(`fal models ${response.status}`);

      const payload = (await response.json()) as Record<string, unknown>;
      const models = Array.isArray(payload.models) ? payload.models : [];
      for (const model of models) {
        if (!model || typeof model !== "object") continue;
        const endpointId = (model as Record<string, unknown>).endpoint_id;
        if (typeof endpointId === "string") discovered.add(endpointId);
      }
    }
  } catch {
    // Model metadata is advisory for our UI; pricing remains the source of truth.
  }

  modelEndpointCache = { expiresAt: now + CACHE_TTL_MS, value: discovered };
  return discovered;
}

async function fetchFalPricingForEndpoints(endpointIds: string[], authorization: string) {
  const pricesByEndpoint = new Map<string, FalPricingResponse>();

  for (let start = 0; start < endpointIds.length; start += 50) {
    const batch = endpointIds.slice(start, start + 50);
    if (!batch.length) continue;

    const url = new URL("https://api.fal.ai/v1/models/pricing");
    for (const endpointId of batch) url.searchParams.append("endpoint_id", endpointId);

    const response = await fetch(url.toString(), {
      headers: { Authorization: authorization },
      next: { revalidate: Math.floor(CACHE_TTL_MS / 1000) }
    });
    if (!response.ok) throw new Error(`fal pricing batch ${response.status}`);

    const payload = (await response.json()) as Record<string, unknown>;
    const prices = Array.isArray(payload.prices) ? payload.prices : [];
    for (const item of prices) {
      if (!item || typeof item !== "object") continue;
      const raw = item as Record<string, unknown>;
      const endpointId = typeof raw.endpoint_id === "string" ? raw.endpoint_id : null;
      const value = normalizeFalPricingEntry(raw);
      if (endpointId && value) pricesByEndpoint.set(endpointId, value);
    }
  }

  return pricesByEndpoint;
}

async function getFalPricingMap() {
  const now = Date.now();
  if (pricingMapCache && pricingMapCache.expiresAt > now) return pricingMapCache.value;

  const authorization = falAuthHeader();
  if (!authorization) {
    const empty = new Map<string, FalPricingResponse>();
    pricingMapCache = { expiresAt: now + CACHE_TTL_MS, value: empty };
    return empty;
  }

  const pricesByEndpoint = new Map<string, FalPricingResponse>();

  try {
    const endpointIds = configuredPricingEndpointIds();
    await getFalModelEndpointSet(endpointIds);
    const values = await fetchFalPricingForEndpoints(endpointIds, authorization);
    for (const [endpointId, value] of values) pricesByEndpoint.set(endpointId, value);
  } catch {
    // Fall through and cache partial results briefly.
  }

  pricingMapCache = { expiresAt: now + (pricesByEndpoint.size ? CACHE_TTL_MS : 10 * 60 * 1000), value: pricesByEndpoint };
  return pricesByEndpoint;
}

export async function getFalModelPricing(endpointId: string) {
  const now = Date.now();
  const cached = cache.get(endpointId);
  if (cached && cached.expiresAt > now) return cached.value;

  const authorization = falAuthHeader();
  if (!authorization) {
    cache.set(endpointId, { expiresAt: now + CACHE_TTL_MS, value: null });
    return null;
  }

  const pricingMap = await getFalPricingMap();
  if (pricingMap.has(endpointId)) {
    const value = pricingMap.get(endpointId) || null;
    cache.set(endpointId, { expiresAt: now + CACHE_TTL_MS, value });
    return value;
  }

  try {
    const response = await fetch(`https://api.fal.ai/v1/models/pricing?endpoint_id=${encodeURIComponent(endpointId)}`, {
      headers: { Authorization: authorization },
      next: { revalidate: Math.floor(CACHE_TTL_MS / 1000) }
    });
    if (!response.ok) throw new Error(`fal pricing ${response.status}`);
    const value = normalizeFalPricing(await response.json());
    cache.set(endpointId, { expiresAt: now + CACHE_TTL_MS, value });
    return value;
  } catch {
    cache.set(endpointId, { expiresAt: now + 10 * 60 * 1000, value: null });
    return null;
  }
}

export async function estimateGenerationCreditsWithLivePricing(input: {
  mode: "image" | "video" | "audio";
  videoWorkflow?: "text-to-video" | "image-to-video" | "reference-to-video";
  provider: string;
  imageSize?: string | null;
  imageWidth?: number | null; imageHeight?: number | null; outputFormat?: string | null;
  imageReasoningEffort?: string | null; frameCount?: number | null; svgModel?: string | null;
  duration?: string | null;
  hasReferences?: boolean;
  referenceCount?: number;
  referenceVideoCount?: number;
  seedanceTask?: string;
  resolution?: string | null;
  quality?: string | null;
  numImages?: number | null;
  enableWebSearch?: boolean | null;
  thinkingLevel?: string | null;
  generateAudio?: boolean | null;
  promptText?: string | null;
}) {
  if(input.mode==="audio"&&input.provider===HEYGEN_VOICE_PROVIDER&&isHeygenVoiceFree())return 0;
  const endpointId = input.provider === SEEDANCE_FLASH_PROVIDER && input.videoWorkflow === "reference-to-video"
    ? seedanceFlashEndpoint("reference-to-video")
    : input.provider === HAPPY_WAN_PROVIDER && input.videoWorkflow === "reference-to-video"
      ? happyWanEndpoint("reference-to-video")
      : input.provider === MUSE_VIDEO_2_PROVIDER && input.videoWorkflow === "reference-to-video"
        ? museVideo2Endpoint("reference-to-video")
        : input.provider === KLING_45_PROVIDER && input.videoWorkflow === "reference-to-video"
          ? kling45Endpoint("reference-to-video")
        : input.provider === "heygen-video" && input.videoWorkflow === "reference-to-video"
        ? "heygen/heygen-video/reference-to-video"
        : endpointForProvider(input.provider, input.hasReferences);
  const livePricing = endpointId ? await getFalModelPricing(endpointId) : null;
  return estimateGenerationCredits({
    ...input,
    falUnitPriceUsd: livePricing?.unit_price ?? null,
    falUnit: livePricing?.unit ?? null
  });
}

export async function getLiveModelPricingRows(): Promise<LiveModelPricingRow[]> {
  const checkedAt = new Date().toISOString();
  return Promise.all(
    MODEL_PRICING_ROWS.map(async (row) => {
      const live = await getFalModelPricing(row.endpointId);
      const typicalCredits = estimateGenerationCredits({
        mode: row.mode,
        provider: row.provider,
        duration: row.referenceDuration ?? (row.provider === "flux-3-max-video" || row.provider === "minimax-h3-max-video" || row.provider === "minimax-h3-max-turbo-video" ? "5s" : row.mode === "video" ? "6s" : undefined),
        resolution: row.referenceResolution ?? (row.provider === "minimax-h3-max-video" || row.provider === "minimax-h3-max-turbo-video" ? "480p" : undefined),
        imageSize: row.provider === "flux-image" ? "landscape_16_9" : "default_4_3",
        hasReferences: row.workflow.toLowerCase().includes("image to image") || row.workflow.toLowerCase().includes("image to video"),
        promptText: row.mode === "audio" ? "x".repeat(1000) : undefined,
        falUnitPriceUsd: live?.unit_price ?? null,
        falUnit: live?.unit ?? null
      });

      return {
        ...row,
        fallbackCredits: row.provider === "flux-3-max-video" || row.provider === HEYGEN_VOICE_PROVIDER || row.provider === HAPPY_WAN_PROVIDER || row.provider === MUSE_VIDEO_2_PROVIDER || row.provider === MUSE_IMAGE_2_PROVIDER || row.provider === KLING_45_PROVIDER ? typicalCredits : row.typicalCredits,
        typicalCredits,
        liveUnitPriceUsd: live?.unit_price ?? null,
        unit: live?.unit || null,
        currency: live?.currency || "USD",
        source: live?.unit_price ? "live" : "fallback",
        checkedAt
      };
    })
  );
}
