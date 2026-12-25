import { validateVideoImages, videoEndFrameInput } from "../../../lib/video-keyframes";
import { SEEDANCE_FLASH_PROVIDER, seedanceFlashEndpoint, seedanceFlashError, seedanceFlashDuration, seedanceFlashResolution, buildSeedanceFlashInput } from "../../../lib/seedance-flash";
import { HAPPY_WAN_PROVIDER, HAPPY_WAN_IMAGE_LIMIT, happyWanEndpoint, happyWanError, happyWanDuration, happyWanResolution, buildHappyWanInput } from "../../../lib/happy-wan";
import { MUSE_VIDEO_2_PROVIDER, MUSE_VIDEO_2_IMAGE_LIMIT, museVideo2Endpoint, museVideo2Error, museVideo2Duration, museVideo2Resolution, buildMuseVideo2Input } from "../../../lib/muse-video";
import { MUSE_IMAGE_2_PROVIDER, MUSE_IMAGE_2_IMAGE_LIMIT, museImage2Endpoint, museImage2Error, museImage2NumImages, museImage2OutputFormat, buildMuseImage2Input } from "../../../lib/muse-image";
import { MuseVideoImageError, prepareMuseVideo2Images } from "../../../lib/muse-video-image";
import { SEEDREAM_55_PROVIDER, seedream55Endpoint, seedream55Error, buildSeedream55Input } from "../../../lib/seedream-55";
import { GEMINI_OMNI_TEXT_MODEL, GEMINI_OMNI_IMAGE_MODEL, geminiOmniDuration, geminiOmniResolution } from "../../../lib/gemini-omni";
import { HEYGEN_REFERENCE_RATIOS, HEYGEN_REFERENCE_PROMPT_LIMIT, HEYGEN_PROMPT_ENHANCEMENTS, prepareHeygenReferencePrompt, validateHeygenReferences } from "../../../lib/heygen-reference-video";
import { heygenAvatarPrompt, heygenAvatarTiming } from "../../../lib/heygen-avatar";
import { heygenVideoSpokenPrompt, shouldDisableHeygenEnhancement, videoDialogueTiming } from "../../../lib/video-spoken-script";
import { heygenAspectRatioError } from "../../../lib/heygen-video-options";
import { MISCHIEF_RETIRED } from "../../../lib/model-release";
import { createH3DailyFreeTask, h3FreeContext } from "../../../lib/h3-daily-free";
import { isH3DailyFreeRequest, H3_DAILY_FREE_PROGRAM } from "../../../lib/h3-daily-free-policy";
import { isGptImageProvider, gptImageEndpoint, gptImageQuality, gptImageSize, normalizeGptImageProvider, gptImageOptionError, buildGptImageInput } from "../../../lib/gpt-image-models";
import { NextResponse } from "next/server";
import { GEMINI_TTS_PROVIDER, GEMINI_TTS_MODEL, prepareGeminiTts, type GeminiTtsOptions } from "../../../lib/gemini-tts";
import { HEYGEN_VOICE_PROVIDER, HEYGEN_VOICE_MODEL, HEYGEN_VOICE_FREE_END, prepareHeygenVoice, type HeygenVoiceOptions } from "../../../lib/heygen-voice";
import { MISCHIEF_PROVIDER, MISCHIEF_MODEL, MISCHIEF_DURATIONS, MISCHIEF_RESOLUTIONS, mischiefDuration, mischiefResolution, mischiefImageError } from "../../../lib/mischief";
import { randomUUID } from "node:crypto";
import { getUserFromBearerToken } from "../../../lib/server-auth";
import { createSupabaseAdminClient } from "../../../lib/supabase-admin";
import { fetchFal } from "../../../lib/fal-fetch";
import {
  FalApiError,
  falApiErrorFromResponse,
  falRefundCreditsFromCost,
  formatFalFailureReason,
  parseFalFailure
} from "../../../lib/fal-errors";
import {
  ensureCreditAccount,
  ensureSignupCreditAccount
} from "../../../lib/credits";
import { estimateGenerationCreditsWithLivePricing } from "../../../lib/fal-pricing";

import {
  EDIT_RESOLUTIONS,
  GROK_VIDEO_RESOLUTIONS,
  HAPPY_HORSE_VIDEO_RESOLUTIONS,
  MINIMAX_H3_MAX_VIDEO_RESOLUTIONS,
  NANO_3_RESOLUTIONS,
  SEEDANCE_MINI_VIDEO_RESOLUTIONS,
  SEEDANCE_VIDEO_RESOLUTIONS,
  getFalImageSize,
  normalizeBillableRequest
} from "../../../lib/generation-billing-normalize";
import {
  GENERATE_LIMITS,
  firstExceededLimit,
  rateLimitHeaders
} from "../../../lib/api-limits";
import { consumeRateLimit } from "../../../lib/request-security";
import { reserveGenerationTask, GenerationCapacityError } from "../../../lib/generation-capacity";
import { isRetiredProvider } from "../../../lib/retired-providers";
import { readRequestJson, RequestBodyError } from "../../../lib/request-body";
import { settleGenerationTask } from "../../../lib/generation-task-settlement";
import { prepareAvatarAudio, AvatarAudioError } from "../../../lib/avatar-audio";
import { signGenerationMedia, StudioMediaError } from "../../../lib/r2-studio-media";
import { TOPAZ_VIDEO_ENDPOINT, TOPAZ_VIDEO_PROVIDER, TOPAZ_VIDEO_WORKFLOW, buildTopazVideoInput, parseTopazVideoOptions, topazVideoQuote, type TopazVideoOptions } from "../../../lib/topaz-video-upscale";
import { verifySeedAudioVideoSource, verifyTopazVideoSource } from "../../../lib/topaz-video-inspection";
import {
  SEED_AUDIO_TRANSLATION_ENDPOINT,
  SEED_AUDIO_TRANSLATION_PROVIDER,
  SEED_AUDIO_TRANSLATION_WORKFLOW,
  buildSeedAudioTranslationInput,
  parseSeedAudioTranslationOptions,
  seedAudioLanguageByCode,
  seedAudioTranslationQuote,
  type SeedAudioTranslationOptions
} from "../../../lib/seed-audio-translation";
import { submitTrackedFal, recordTtsOutput, SubmissionNotStarted, type SubmissionStage } from "../../../lib/generation-submission";
import { applyGenerationSafety } from "../../../lib/generation-safety";
import {resolveFalTaskCostUsd} from "../../../lib/fal-billing";

type GenerateMode = "image" | "video" | "audio" | "avatar";
type StoredGenerateMode = "image" | "video" | "audio";

type GenerateRequest = {
  dailyFree?: boolean;
  mode: GenerateMode;
  imageWorkflow?: "text-to-image" | "image-to-image" | "enhance-cleanup" | "background-remove";
  videoWorkflow?: "avatar-video" | "text-to-video" | "image-to-video" | "reference-to-video" | typeof TOPAZ_VIDEO_WORKFLOW | typeof SEED_AUDIO_TRANSLATION_WORKFLOW;
  audioWorkflow?: "text-to-audio" | "text-to-music";
  geminiTts?: GeminiTtsOptions;
  heygenVoice?: HeygenVoiceOptions;
  provider: string;
  ratio: string;
  duration: string;
  prompt: string;
  imageSize?: string;
  imageWidth?: number; imageHeight?: number; background?: string; imageReasoningEffort?: string;
  outputCompression?: number; frameCount?: number; frameDurationMs?: number; svgModel?: string;
  maskUrl?: string; markupImageUrl?: string;
  imageUrls?: string[];
  videoUrls?: string[];
  topazVideoOptions?: TopazVideoOptions;
  topazVideoSource?: unknown;
  seedAudioOptions?: SeedAudioTranslationOptions;
  seedAudioSource?: unknown;
  audioUrls?: string[];
  heygenPromptEnhancement?: string;
  seedanceTask?: string;
  bitrateMode?: string;
  codec?: string;
  audioUrl?: string;
  resolution?: string;
  outputFormat?: string;
  quality?: string;
  numImages?: number;
  guidanceScale?: number;
  numInferenceSteps?: number;
  enableSafetyChecker?: boolean;
  acceleration?: string;
  limitGenerations?: boolean;
  seed?: number;
  safetyTolerance?: string;
  systemPrompt?: string;
  enableWebSearch?: boolean;
  thinkingLevel?: string;
  generateAudio?: boolean;
  reasoningLevel?: "low" | "high";
  expectedCredits?: number;
  voice?: string;
  stability?: number;
  timestamps?: boolean;
  languageCode?: string;
  textNormalization?: string;
  lyrics?: string;
  lyricsOptimizer?: boolean;
  isInstrumental?: boolean;
  musicSampleRate?: number;
  musicBitrate?: number;
  musicFormat?: "mp3" | "wav" | "pcm";
  promptEnhancement?: { originalPrompt?: string; finalPrompt?: string; status?: string; model?: string };
  idempotencyKey?: string;
};

type ExistingTask = {
  id: string;
  mode: "image" | "video" | "audio";
  provider: string;
  status: "queued" | "running" | "completed" | "failed";
  estimated_credits: number;
  transport: "real" | "mock";
  status_url: string | null;
  response_url: string | null;
  failure_code: string | null;
  failure_reason: string | null;
};

function isValidBody(body: unknown): body is GenerateRequest {
  if (!body || typeof body !== "object") {
    return false;
  }

  const payload = body as Record<string, unknown>;
  return (
    (payload.mode === "image" || payload.mode === "video" || payload.mode === "audio" || payload.mode === "avatar") &&
    typeof payload.provider === "string" &&
    typeof payload.ratio === "string" &&
    typeof payload.duration === "string" &&
    typeof payload.prompt === "string"
  );
}

function storedModeForRequest(body: Pick<GenerateRequest, "mode">): StoredGenerateMode {
  return body.mode === "avatar" ? "video" : body.mode;
}

function isAvatarRequest(body: GenerateRequest) {
  return (body.mode === "avatar" || body.videoWorkflow === "avatar-video") && (body.provider === "kling-avatar-standard" || body.provider === "kling-avatar-pro");
}

function isH3MaxAvatarRequest(body: GenerateRequest) {
  return body.mode === "avatar" && (body.provider === "minimax-h3-max-video" || body.provider === "minimax-h3-max-turbo-video");
}

function hasReferenceImages(body: GenerateRequest) {
  return body.mode === "image" && Array.isArray(body.imageUrls) && body.imageUrls.some((url) => typeof url === "string" && url.trim());
}

function hasInputImages(body: GenerateRequest) {
  return Array.isArray(body.imageUrls) && body.imageUrls.some((url) => typeof url === "string" && url.trim());
}

function firstInputImage(body: GenerateRequest) {
  return Array.isArray(body.imageUrls) ? body.imageUrls.find((url) => typeof url === "string" && url.trim())?.trim() || null : null;
}

function isValidAudioInput(value: unknown) {
  return typeof value === "string" && (/^https?:\/\//i.test(value.trim()) || /^data:audio\//i.test(value.trim()));
}

function getModelId(mode: StoredGenerateMode, provider: string, editImage = false): string | null {
  const keyByProvider: Record<string, string | undefined> = {
    [SEEDANCE_FLASH_PROVIDER]: seedanceFlashEndpoint(editImage ? "image-to-video" : "text-to-video"),
    [HAPPY_WAN_PROVIDER]: happyWanEndpoint(editImage ? "image-to-video" : "text-to-video"),
    [MUSE_VIDEO_2_PROVIDER]: museVideo2Endpoint(editImage ? "image-to-video" : "text-to-video"),
    [MUSE_IMAGE_2_PROVIDER]: museImage2Endpoint(editImage),
    [SEEDREAM_55_PROVIDER]: seedream55Endpoint(editImage),
    "chatgpt-image": gptImageEndpoint("chatgpt-image", editImage),
    "gpt-image-2.6-sunburst": gptImageEndpoint("gpt-image-2.6-sunburst", editImage),
    "flux-image": process.env.FAL_MODEL_IMAGE_FLUX || "fal-ai/flux/schnell",
    "flux-dev": process.env.FAL_MODEL_IMAGE_FLUX_DEV || "fal-ai/flux/dev",
    "topaz-image": process.env.FAL_MODEL_IMAGE_TOPAZ || "fal-ai/topaz/upscale/image",
    [TOPAZ_VIDEO_PROVIDER]: TOPAZ_VIDEO_ENDPOINT,
    [SEED_AUDIO_TRANSLATION_PROVIDER]: SEED_AUDIO_TRANSLATION_ENDPOINT,
    "bria-background-remove": process.env.FAL_MODEL_IMAGE_BRIA_BACKGROUND_REMOVE || "fal-ai/bria/background/remove",
    "nano-banana-image": editImage
      ? "google/nano-banana-3/edit"
      : "google/nano-banana-3",
    "nano-banana-pro": editImage
      ? process.env.FAL_MODEL_IMAGE_NANO_BANANA_PRO_EDIT || "fal-ai/nano-banana-pro/edit"
      : process.env.FAL_MODEL_IMAGE_NANO_BANANA_PRO || "fal-ai/nano-banana-pro",
    "nano-banana-lite": editImage
      ? process.env.FAL_MODEL_IMAGE_NANO_BANANA_LITE_EDIT || "google/nano-banana-lite/edit"
      : process.env.FAL_MODEL_IMAGE_NANO_BANANA_LITE || "google/nano-banana-lite",
    "nano-banana-2-lite": process.env.FAL_MODEL_IMAGE_NANO_BANANA_2_LITE || "google/nano-banana-2-lite",
    "nano-banana-edit": "google/nano-banana-3/edit",
    "recraft-image": process.env.FAL_MODEL_IMAGE_RECRAFT,
    "seedance-video": editImage
      ? process.env.FAL_MODEL_VIDEO_SEEDANCE_I2V || "bytedance/seedance-2.0/image-to-video"
      : process.env.FAL_MODEL_VIDEO_SEEDANCE || "bytedance/seedance-2.0/text-to-video",
    "seedance-mini-video": editImage
      ? process.env.FAL_MODEL_VIDEO_SEEDANCE_MINI_I2V || "bytedance/seedance-2.0/mini/image-to-video"
      : process.env.FAL_MODEL_VIDEO_SEEDANCE_MINI || "bytedance/seedance-2.0/mini/text-to-video",
    "minimax-h3-max-video": editImage
      ? process.env.FAL_MODEL_VIDEO_MINIMAX_H3_MAX_I2V || "minimax/h3-max/image-to-video"
      : process.env.FAL_MODEL_VIDEO_MINIMAX_H3_MAX || "minimax/h3-max/text-to-video",
    "minimax-h3-max-turbo-video": editImage
      ? process.env.FAL_MODEL_VIDEO_MINIMAX_H3_MAX_TURBO_I2V || "minimax/h3-max-turbo/image-to-video"
      : process.env.FAL_MODEL_VIDEO_MINIMAX_H3_MAX_TURBO || "minimax/h3-max-turbo/text-to-video",
    "kling-video": editImage
      ? process.env.FAL_MODEL_VIDEO_KLING_I2V || "fal-ai/kling-video/v3/pro/image-to-video"
      : process.env.FAL_MODEL_VIDEO_KLING || "fal-ai/kling-video/v3/pro/text-to-video",
    "kling-avatar-standard": process.env.FAL_MODEL_VIDEO_KLING_AVATAR_STANDARD || "fal-ai/kling-video/ai-avatar/v2/standard",
    "kling-avatar-pro": process.env.FAL_MODEL_VIDEO_KLING_AVATAR_PRO || "fal-ai/kling-video/ai-avatar/v2/pro",
    "flux-3-max-video": editImage
      ? "blackforestlabs/flux-3-max/image-to-video"
      : "blackforestlabs/flux-3-max/text-to-video",
    "heygen-video": editImage
      ? "heygen/heygen-video/image-to-video"
      : "heygen/heygen-video/text-to-video",
    "grok-video": editImage
      ? process.env.FAL_MODEL_VIDEO_GROK_I2V || "xai/grok-imagine-video/v1.5/lite/image-to-video"
      : process.env.FAL_MODEL_VIDEO_GROK || "xai/grok-imagine-video/v1.5/lite/text-to-video",
    "happy-horse-video": editImage
      ? process.env.FAL_MODEL_VIDEO_HAPPY_HORSE_I2V || "alibaba/happy-horse/v1.1/image-to-video"
      : process.env.FAL_MODEL_VIDEO_HAPPY_HORSE || "alibaba/happy-horse/v1.1/text-to-video",
    [MISCHIEF_PROVIDER]: MISCHIEF_MODEL,
    "gemini-omni-flash-video": editImage
      ? process.env.FAL_MODEL_VIDEO_GEMINI_OMNI_I2V || GEMINI_OMNI_IMAGE_MODEL
      : process.env.FAL_MODEL_VIDEO_GEMINI_OMNI || GEMINI_OMNI_TEXT_MODEL,
    [GEMINI_TTS_PROVIDER]: GEMINI_TTS_MODEL,
    [HEYGEN_VOICE_PROVIDER]: HEYGEN_VOICE_MODEL,
    "elevenlabs-tts": "elevenlabs/tts/eleven-v4-turbo",
    "minimax-music-2.6": process.env.FAL_MODEL_AUDIO_MINIMAX_26 || "fal-ai/minimax-music/v2.6"
  };

  return (
    keyByProvider[provider] ||
    (mode === "image"
      ? process.env.FAL_MODEL_IMAGE_DEFAULT
      : mode === "audio"
        ? process.env.FAL_MODEL_AUDIO_DEFAULT
        : process.env.FAL_MODEL_VIDEO_DEFAULT) ||
    null
  );
}

const EDIT_ASPECT_RATIOS = new Set(["auto", "21:9", "16:9", "3:2", "4:3", "5:4", "1:1", "4:5", "3:4", "2:3", "9:16", "4:1", "1:4", "8:1", "1:8"]);
const OUTPUT_FORMATS = new Set(["jpeg", "png", "webp"]);
const FLUX_OUTPUT_FORMATS = new Set(["jpeg", "png"]);
const IMAGE_QUALITIES = new Set(["auto", "low", "medium", "high"]);
const ACCELERATION_OPTIONS = new Set(["none", "regular", "high"]);
const SAFETY_TOLERANCES = new Set(["1", "2", "3", "4", "5", "6"]);
const THINKING_LEVELS = new Set(["minimal", "high"]);
const NANO_21_THINKING_LEVELS = new Set(["minimal", "medium", "high"]);
const TTS_TEXT_NORMALIZATION_OPTIONS = new Set(["auto", "on", "off"]);
const VIDEO_ASPECT_RATIOS = new Set(["16:9", "4:3", "3:2", "1:1", "2:3", "3:4", "9:16"]);
const SEEDANCE_VIDEO_ASPECT_RATIOS = new Set(["auto", "21:9", "16:9", "4:3", "1:1", "3:4", "9:16"]);
const HAPPY_HORSE_VIDEO_ASPECT_RATIOS = new Set(["16:9", "9:16", "1:1", "4:3", "3:4", "21:9", "9:21", "5:4", "4:5"]);
const KLING_TEXT_VIDEO_ASPECT_RATIOS = new Set(["16:9", "9:16", "1:1"]);
const GEMINI_OMNI_VIDEO_ASPECT_RATIOS = new Set(["16:9", "9:16"]);
const MINIMAX_H3_MAX_VIDEO_ASPECT_RATIOS = new Set(["21:9", "16:9", "4:3", "1:1", "3:4", "9:16"]);
const AVATAR_MAX_SECONDS = 15;
const AVATAR_KLING_BUFFER_SECONDS = 2;
const KLING_AVATAR_DEFAULT_SCRIPT =
  "Welcome to Cat Facts, where we explore the fascinating world of our feline friends. Did you know that cats spend 70% of their lives sleeping, which means a three-year-old cat has only been awake for about nine months of its life?";

function estimateAvatarScriptSeconds(text: string) {
  if (text.trim() === KLING_AVATAR_DEFAULT_SCRIPT) return AVATAR_MAX_SECONDS - AVATAR_KLING_BUFFER_SECONDS;
  const cleaned = text.replace(/\s+/g, " ").trim();
  if (!cleaned) return 0;
  const cjkCount = (cleaned.match(/[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]/g) || []).length;
  const latinWords = (cleaned.match(/[A-Za-z0-9]+(?:['-][A-Za-z0-9]+)*/g) || []).length;
  const nonSpaceCount = cleaned.replace(/\s/g, "").length;
  const cjkSeconds = cjkCount / 4.2;
  const wordSeconds = latinWords / 2.55;
  const fallbackSeconds = nonSpaceCount / 12;
  return Math.max(3, Math.ceil(Math.max(cjkSeconds, wordSeconds, fallbackSeconds)));
}

function avatarDurationFromPrompt(prompt: string) {
  const speechSeconds = estimateAvatarScriptSeconds(prompt);
  const outputSeconds = Math.min(AVATAR_MAX_SECONDS, Math.max(3, speechSeconds + AVATAR_KLING_BUFFER_SECONDS));
  return `${outputSeconds}s`;
}

function buildTtsInput(body: GenerateRequest, prompt: string) {
  const languageCode = cleanLanguageCode(body.languageCode);
  return {
    text: prompt,
    voice: typeof body.voice === "string" && body.voice.trim() ? body.voice.trim().slice(0, 80) : "Rachel",
    stability: clampNumber(body.stability, 0, 1, 0.5),
    similarity_boost: 0.75,
    output_format: "mp3_44100_128",
    timestamps: false,
    ...(languageCode ? { language_code: languageCode } : {}),
    apply_text_normalization: body.textNormalization && TTS_TEXT_NORMALIZATION_OPTIONS.has(body.textNormalization) ? body.textNormalization : "auto"
  };
}

function clampInt(value: unknown, min: number, max: number, fallback: number) {
  const parsed = typeof value === "number" ? value : Number.parseInt(String(value ?? ""), 10);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(max, Math.max(min, Math.trunc(parsed)));
}

function clampNumber(value: unknown, min: number, max: number, fallback: number) {
  const parsed = typeof value === "number" ? value : Number.parseFloat(String(value ?? ""));
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(max, Math.max(min, parsed));
}

function optionalSeed(value: unknown) {
  const parsed = typeof value === "number" ? value : Number.parseInt(String(value ?? ""), 10);
  if (!Number.isSafeInteger(parsed) || parsed < 0) return undefined;
  return parsed;
}

function cleanSystemPrompt(value: unknown) {
  return typeof value === "string" && value.trim() ? value.trim().slice(0, 2000) : undefined;
}

function cleanLanguageCode(value: unknown) {
  return typeof value === "string" && /^[a-z]{2}$/i.test(value.trim()) ? value.trim().toLowerCase() : undefined;
}

function buildFalInput(body: GenerateRequest, prompt: string, endUserId?: string) {
  if (body.provider === TOPAZ_VIDEO_PROVIDER) return buildTopazVideoInput(body.videoUrls![0], body.topazVideoOptions!);
  if (body.provider === SEED_AUDIO_TRANSLATION_PROVIDER) return buildSeedAudioTranslationInput(body.videoUrls![0], body.seedAudioOptions!);
  if (body.provider === SEEDANCE_FLASH_PROVIDER) return buildSeedanceFlashInput(body, prompt, endUserId);
  if (body.provider === HAPPY_WAN_PROVIDER) return buildHappyWanInput(body, prompt);
  if (body.provider === MUSE_VIDEO_2_PROVIDER) return buildMuseVideo2Input(body, prompt);
  if (body.provider === MUSE_IMAGE_2_PROVIDER) return buildMuseImage2Input(body, prompt);
  if (body.provider === SEEDREAM_55_PROVIDER) return buildSeedream55Input(body, prompt);
  if ((body.mode === "video" || body.mode === "avatar") && body.provider === "heygen-video") {
    const seed = optionalSeed(body.seed);
    return {
      prompt,
      duration: Number.parseInt(body.duration, 10),
      resolution: body.resolution || "768p",
      prompt_enhancement: shouldDisableHeygenEnhancement(prompt, body.promptEnhancement) ? "disabled" : body.videoWorkflow === "reference-to-video" ? body.heygenPromptEnhancement || "turbo" : "turbo",
      enable_safety_checker: body.enableSafetyChecker !== false,
      ...(body.videoWorkflow === "reference-to-video"
        ? { ...(body.videoUrls?.length ? {reference_video_urls: body.videoUrls.map(url => url.trim())} : {}), ...(body.imageUrls?.length ? {reference_image_urls: body.imageUrls.map(url => url.trim())} : {}), ...(body.audioUrls?.length ? {reference_audio_urls: body.audioUrls.map(url => url.trim())} : {}), aspect_ratio: body.ratio }
        : body.videoWorkflow === "image-to-video" || body.mode === "avatar"
        ? { image_url: firstInputImage(body) }
        : { aspect_ratio: body.ratio }),
      ...(seed !== undefined && seed <= 4294967295 ? { seed } : {})
    };
  }
  if (body.mode === "video" && body.provider === "flux-3-max-video") {
    const seconds = Number.parseInt(body.duration, 10);
    const seed = optionalSeed(body.seed);
    return {
      prompt,
      duration: Number.isInteger(seconds) && seconds >= 5 && seconds <= 20 ? seconds : 5,
      resolution: body.resolution === "1080p" ? "1080p" : "720p",
      aspect_ratio: ["auto","21:9","2:1","16:9","4:3","1:1","3:4","9:16"].includes(body.ratio) ? body.ratio : "auto",
      reasoning_level: body.reasoningLevel === "low" ? "low" : "high",
      generate_audio: body.generateAudio !== false,
      ...(hasInputImages(body) ? {image_url:firstInputImage(body),...videoEndFrameInput(body.provider,body.imageUrls)} : {}),
      ...(seed !== undefined ? {seed} : {})
    };
  }
  if (body.mode === "audio" && body.provider === "minimax-music-2.6") {
    const isInstrumental = Boolean(body.isInstrumental);
    const lyrics = typeof body.lyrics === "string" ? body.lyrics.trim().slice(0, 3500) : "";
    return {
      prompt: prompt.slice(0, 2000),
      lyrics: isInstrumental || body.lyricsOptimizer ? "" : lyrics,
      lyrics_optimizer: !isInstrumental && Boolean(body.lyricsOptimizer),
      is_instrumental: isInstrumental,
      audio_setting: {
        sample_rate: [16000, 24000, 32000, 44100].includes(Number(body.musicSampleRate)) ? Number(body.musicSampleRate) : 44100,
        bitrate: [32000, 64000, 128000, 256000].includes(Number(body.musicBitrate)) ? Number(body.musicBitrate) : 256000,
        format: body.musicFormat && ["mp3", "wav", "pcm"].includes(body.musicFormat) ? body.musicFormat : "mp3"
      }
    };
  }

  if (body.mode === "audio" && body.provider === GEMINI_TTS_PROVIDER) {
    return prepareGeminiTts(body.geminiTts?.mode === "dialogue" ? "" : prompt, body.geminiTts).input;
  }
  if(body.mode === "audio" && body.provider === HEYGEN_VOICE_PROVIDER) {
    return prepareHeygenVoice(prompt,body.heygenVoice).input;
  }
  if (body.mode === "audio" && body.provider === "elevenlabs-tts") {
    return {
      ...buildTtsInput(body, prompt),
      timestamps: Boolean(body.timestamps)
    };
  }

  if (body.mode === "image" && body.provider === "topaz-image") {
    return {
      image_url: firstInputImage(body),
      model: "Standard V2",
      upscale_factor: 2,
      output_format: body.outputFormat && new Set(["jpeg", "png"]).has(body.outputFormat) ? body.outputFormat : "jpeg",
      subject_detection: "All",
      face_enhancement: true,
      face_enhancement_strength: 0.8
    };
  }

  if (body.mode === "image" && body.provider === "bria-background-remove") {
    return {
      image_url: firstInputImage(body)
    };
  }

  if (isAvatarRequest(body)) {
    return {
      image_url: firstInputImage(body),
      audio_url: typeof body.audioUrl === "string" ? body.audioUrl.trim() : "",
      prompt: prompt || "."
    };
  }

  if (
    (body.mode === "video" && (body.provider === "minimax-h3-max-video" || body.provider === "minimax-h3-max-turbo-video")) ||
    (body.mode === "avatar" && (body.provider === "minimax-h3-max-video" || body.provider === "minimax-h3-max-turbo-video"))
  ) {
    const duration = clampInt(body.duration, 5, 15, 5);
    const resolution = body.resolution && MINIMAX_H3_MAX_VIDEO_RESOLUTIONS.has(body.resolution) ? body.resolution : "480p";
    const seed = optionalSeed(body.seed);
    const imageUrl = firstInputImage(body);
    return {
      prompt,
      duration,
      resolution: resolution.toUpperCase(),
      prompt_expansion_mode: "balanced",
      enable_safety_checker: false,
      ...(imageUrl
        ? { image_url: imageUrl, ...(body.mode === "video" ? videoEndFrameInput(body.provider, body.imageUrls) : {}) }
        : { aspect_ratio: MINIMAX_H3_MAX_VIDEO_ASPECT_RATIOS.has(body.ratio) ? body.ratio : "16:9" }),
      ...(seed !== undefined ? { seed } : {})
    };
  }

  if (body.mode === "video" && body.provider === MISCHIEF_PROVIDER) {
    return {
      prompt, image_url: firstInputImage(body),
      duration: mischiefDuration(body.duration), resolution: mischiefResolution(body.resolution),
      image_transform: "center_crop",
      // A fixed render seed also requires disabling the unseeded prompt rewrite.
      prompt_processing: body.seed === undefined ? "enhanced" : "original",
      ...(body.seed === undefined ? {} : { seed: body.seed })
    };
  }
  if (body.mode === "video" && body.provider === "gemini-omni-flash-video") {
    return {
      prompt,
      aspect_ratio: GEMINI_OMNI_VIDEO_ASPECT_RATIOS.has(body.ratio) ? body.ratio : "16:9",
      duration: geminiOmniDuration(body.duration, Boolean(body.imageUrls?.[1])),
      resolution: geminiOmniResolution(body.resolution),
      ...(hasInputImages(body) ? { image_url: firstInputImage(body), ...videoEndFrameInput(body.provider, body.imageUrls) } : {})
    };
  }

  if (body.mode === "video" && (body.provider === "seedance-video" || body.provider === "seedance-mini-video") && hasInputImages(body)) {
    const duration = Number.parseInt(body.duration, 10);
    const resolutionOptions = body.provider === "seedance-mini-video" ? SEEDANCE_MINI_VIDEO_RESOLUTIONS : SEEDANCE_VIDEO_RESOLUTIONS;
    return {
      prompt,
      image_url: firstInputImage(body),
      ...videoEndFrameInput(body.provider, body.imageUrls),
      duration: String(Number.isInteger(duration) && duration >= 4 && duration <= 15 ? duration : 5),
      resolution: body.resolution && resolutionOptions.has(body.resolution) ? body.resolution : "480p",
      aspect_ratio: SEEDANCE_VIDEO_ASPECT_RATIOS.has(body.ratio) ? body.ratio : "auto",
      generate_audio: body.generateAudio !== false
    };
  }

  if (body.mode === "video" && (body.provider === "seedance-video" || body.provider === "seedance-mini-video")) {
    const duration = Number.parseInt(body.duration, 10);
    const seed = optionalSeed(body.seed);
    const resolutionOptions = body.provider === "seedance-mini-video" ? SEEDANCE_MINI_VIDEO_RESOLUTIONS : SEEDANCE_VIDEO_RESOLUTIONS;
    return {
      prompt,
      duration: String(Number.isInteger(duration) && duration >= 4 && duration <= 15 ? duration : 5),
      resolution: body.resolution && resolutionOptions.has(body.resolution) ? body.resolution : "480p",
      aspect_ratio: SEEDANCE_VIDEO_ASPECT_RATIOS.has(body.ratio) ? body.ratio : "auto",
      generate_audio: body.generateAudio !== false,
      ...(seed !== undefined ? { seed } : {})
    };
  }

  if (body.mode === "video" && body.provider === "kling-video" && hasInputImages(body)) {
    const duration = Number.parseInt(body.duration, 10);
    return {
      prompt,
      start_image_url: firstInputImage(body),
      duration: String(Number.isInteger(duration) && duration >= 3 && duration <= 15 ? duration : 5),
      generate_audio: Boolean(body.generateAudio),
      negative_prompt: "blur, distort, and low quality",
      cfg_scale: 0.5
    };
  }

  if (body.mode === "video" && body.provider === "kling-video") {
    const duration = Number.parseInt(body.duration, 10);
    return {
      prompt,
      duration: String(Number.isInteger(duration) && duration >= 3 && duration <= 15 ? duration : 5),
      generate_audio: Boolean(body.generateAudio),
      aspect_ratio: KLING_TEXT_VIDEO_ASPECT_RATIOS.has(body.ratio) ? body.ratio : "16:9",
      negative_prompt: "blur, distort, and low quality",
      cfg_scale: 0.5
    };
  }

  if (body.mode === "video" && body.provider === "happy-horse-video" && hasInputImages(body)) {
    const duration = Number.parseInt(body.duration, 10);
    const seed = optionalSeed(body.seed);
    return {
      image_url: firstInputImage(body),
      prompt: prompt || "Bring the scene in the image to life.",
      resolution: body.resolution && HAPPY_HORSE_VIDEO_RESOLUTIONS.has(body.resolution) ? body.resolution : "720p",
      duration: Number.isInteger(duration) && duration >= 3 && duration <= 15 ? duration : 5,
      enable_safety_checker: body.enableSafetyChecker === true,
      ...(seed !== undefined ? { seed } : {})
    };
  }

  if (body.mode === "video" && body.provider === "happy-horse-video") {
    const duration = Number.parseInt(body.duration, 10);
    const seed = optionalSeed(body.seed);
    return {
      prompt,
      aspect_ratio: HAPPY_HORSE_VIDEO_ASPECT_RATIOS.has(body.ratio) ? body.ratio : "16:9",
      resolution: body.resolution && HAPPY_HORSE_VIDEO_RESOLUTIONS.has(body.resolution) ? body.resolution : "720p",
      duration: Number.isInteger(duration) && duration >= 3 && duration <= 15 ? duration : 5,
      enable_safety_checker: body.enableSafetyChecker === true,
      ...(seed !== undefined ? { seed } : {})
    };
  }

  if ((body.mode === "video" || body.mode === "avatar") && body.provider === "grok-video" && hasInputImages(body)) {
    const duration = Number.parseInt(body.duration, 10);
    return {
      prompt,
      image_url: firstInputImage(body),
      duration: Number.isInteger(duration) && duration >= 4 && duration <= 15 ? duration : 4,
      resolution: body.resolution && GROK_VIDEO_RESOLUTIONS.has(body.resolution) ? body.resolution : "480p",
      enable_safety_checker: body.enableSafetyChecker === true
    };
  }

  if (body.provider === "grok-video") {
    const duration = Number.parseInt(body.duration, 10);
    return {
      prompt,
      duration: Number.isInteger(duration) && duration >= 4 && duration <= 15 ? duration : 4,
      aspect_ratio: VIDEO_ASPECT_RATIOS.has(body.ratio) ? body.ratio : "16:9",
      resolution: body.resolution && GROK_VIDEO_RESOLUTIONS.has(body.resolution) ? body.resolution : "480p",
      enable_safety_checker: body.enableSafetyChecker === true
    };
  }

  if (body.provider === "nano-banana-edit" || (["nano-banana-image", "nano-banana-pro", "nano-banana-lite"].includes(body.provider) && hasReferenceImages(body))) {
    const isNano3 = body.provider === "nano-banana-image" || body.provider === "nano-banana-edit";
    const nano3Background = isNano3 && body.background && ["auto", "transparent", "opaque"].includes(body.background) ? body.background : "auto";
    const input: Record<string, unknown> = {
      prompt,
      image_urls: Array.isArray(body.imageUrls) ? body.imageUrls.slice(0, 14) : [],
      aspect_ratio: EDIT_ASPECT_RATIOS.has(body.ratio) ? body.ratio : "auto",
      output_format: isNano3 && nano3Background === "transparent" ? "png" : body.outputFormat && OUTPUT_FORMATS.has(body.outputFormat) ? body.outputFormat : "png",
      num_images: clampInt(body.numImages, 1, 4, 1),
      safety_tolerance: body.safetyTolerance && SAFETY_TOLERANCES.has(body.safetyTolerance) ? body.safetyTolerance : "4",
      limit_generations: body.limitGenerations !== false
    };
    const seed = optionalSeed(body.seed);
    const systemPrompt = cleanSystemPrompt(body.systemPrompt);
    if (seed !== undefined) input.seed = seed;
    if (systemPrompt) input.system_prompt = systemPrompt;
    if (isNano3) {
      input.resolution = body.resolution && NANO_3_RESOLUTIONS.has(body.resolution) ? body.resolution : "1K";
      input.enable_web_search = Boolean(body.enableWebSearch);
      input.background = nano3Background;
      input.thinking_level = body.thinkingLevel && NANO_21_THINKING_LEVELS.has(body.thinkingLevel) ? body.thinkingLevel : "medium";
    } else if (body.provider === "nano-banana-pro") {
      input.resolution = body.resolution && EDIT_RESOLUTIONS.has(body.resolution) ? body.resolution : "1K";
      input.enable_web_search = Boolean(body.enableWebSearch);
    } else if (body.provider === "nano-banana-lite" && body.thinkingLevel && THINKING_LEVELS.has(body.thinkingLevel)) {
      input.thinking_level = body.thinkingLevel;
    }
    return input;
  }

  if (isGptImageProvider(body.provider)) {
    return buildGptImageInput(body,prompt);
  }

  if (body.provider === "nano-banana-image" || body.provider === "nano-banana-pro" || body.provider === "nano-banana-lite" || body.provider === "nano-banana-2-lite") {
    const isNano3 = body.provider === "nano-banana-image";
    const nano3Background = isNano3 && body.background && ["auto", "transparent", "opaque"].includes(body.background) ? body.background : "auto";
    const input: Record<string, unknown> = {
      prompt,
      aspect_ratio: EDIT_ASPECT_RATIOS.has(body.ratio) ? body.ratio : "auto",
      output_format: isNano3 && nano3Background === "transparent" ? "png" : body.outputFormat && OUTPUT_FORMATS.has(body.outputFormat) ? body.outputFormat : "png",
      num_images: clampInt(body.numImages, 1, 4, 1),
      safety_tolerance: body.safetyTolerance && SAFETY_TOLERANCES.has(body.safetyTolerance) ? body.safetyTolerance : "4",
      limit_generations: body.limitGenerations !== false
    };
    const seed = optionalSeed(body.seed);
    const systemPrompt = cleanSystemPrompt(body.systemPrompt);
    if (seed !== undefined) input.seed = seed;
    if (systemPrompt) input.system_prompt = systemPrompt;
    if (isNano3) {
      input.resolution = body.resolution && NANO_3_RESOLUTIONS.has(body.resolution) ? body.resolution : "1K";
      input.enable_web_search = Boolean(body.enableWebSearch);
      input.background = nano3Background;
      input.thinking_level = body.thinkingLevel && NANO_21_THINKING_LEVELS.has(body.thinkingLevel) ? body.thinkingLevel : "medium";
    } else if (body.provider === "nano-banana-pro") {
      input.resolution = body.resolution && EDIT_RESOLUTIONS.has(body.resolution) ? body.resolution : "1K";
      input.enable_web_search = Boolean(body.enableWebSearch);
    } else if ((body.provider === "nano-banana-lite" || body.provider === "nano-banana-2-lite") && body.thinkingLevel && THINKING_LEVELS.has(body.thinkingLevel)) {
      input.thinking_level = body.thinkingLevel;
    }
    return input;
  }

  if (body.provider === "flux-image" || body.provider === "flux-dev") {
    const seed = optionalSeed(body.seed);
    return {
      prompt,
      image_size: getFalImageSize(body.ratio, body.imageSize),
      guidance_scale: clampNumber(body.guidanceScale, 0, 20, 3.5),
      num_inference_steps: clampInt(body.numInferenceSteps, 1, body.provider === "flux-dev" ? 50 : 12, body.provider === "flux-dev" ? 28 : 4),
      num_images: clampInt(body.numImages, 1, 4, 1),
      enable_safety_checker: body.enableSafetyChecker === true,
      output_format: body.outputFormat && FLUX_OUTPUT_FORMATS.has(body.outputFormat) ? body.outputFormat : "jpeg",
      acceleration: body.acceleration && ACCELERATION_OPTIONS.has(body.acceleration) ? body.acceleration : "none",
      ...(seed !== undefined ? { seed } : {})
    };
  }

  return { prompt };
}

function buildRequestSettings(body: GenerateRequest, modelId: string | null) {
  const imageUrls = Array.isArray(body.imageUrls)
    ? body.imageUrls.filter((url) => typeof url === "string" && url.trim()).slice(0, body.provider === HAPPY_WAN_PROVIDER ? HAPPY_WAN_IMAGE_LIMIT : body.provider === MUSE_VIDEO_2_PROVIDER ? MUSE_VIDEO_2_IMAGE_LIMIT : body.provider === MUSE_IMAGE_2_PROVIDER ? MUSE_IMAGE_2_IMAGE_LIMIT : isGptImageProvider(body.provider) ? 16 : 14)
    : [];

  return {
    mode: body.mode,
    workflow:
      isAvatarRequest(body) || body.mode === "avatar"
        ? "avatar-video"
        : body.provider === SEEDANCE_FLASH_PROVIDER || body.provider === HAPPY_WAN_PROVIDER || body.provider === MUSE_VIDEO_2_PROVIDER ? body.videoWorkflow
        : body.mode === "video" && (body.videoWorkflow === "reference-to-video" || body.videoWorkflow === TOPAZ_VIDEO_WORKFLOW || body.videoWorkflow === SEED_AUDIO_TRANSLATION_WORKFLOW)
        ? body.videoWorkflow
        : body.mode === "image" && body.provider === "bria-background-remove"
        ? "background-remove"
        : body.mode === "image" && imageUrls.length
        ? "image-to-image"
        : body.mode === "video" && imageUrls.length
          ? "image-to-video"
          : body.mode === "audio"
            ? body.audioWorkflow === "text-to-music" ? "text-to-music" : "text-to-audio"
            : body.imageWorkflow || (body.mode === "video" ? "text-to-video" : "text-to-image"),
    provider: body.provider,
    model_id: modelId,
    ratio: body.ratio,
    duration: body.duration,
    image_size: body.imageSize || null,
    image_urls: imageUrls,
    ...(body.provider === SEEDREAM_55_PROVIDER ? { image_width: body.imageWidth ?? null, image_height: body.imageHeight ?? null, background: body.background || "auto" } : {}),
    ...(body.provider === "nano-banana-image" || body.provider === "nano-banana-edit" ? { background: body.background || "auto" } : {}),
    ...(body.provider === SEEDANCE_FLASH_PROVIDER ? { audio_urls: body.audioUrls || [], seedance_task: body.seedanceTask || "reference", bitrate_mode: body.bitrateMode || "standard", codec: body.codec || "auto" } : {}),
    ...(body.provider === HAPPY_WAN_PROVIDER && body.videoWorkflow === "reference-to-video" ? { audio_urls: body.audioUrls?.map(url => url.trim()) || [] } : {}),
    ...(body.provider === MUSE_VIDEO_2_PROVIDER && body.videoWorkflow === "reference-to-video" ? { audio_urls: body.audioUrls?.map(url => url.trim()) || [] } : {}),
    ...(isGptImageProvider(body.provider) ? {image_width:body.imageWidth ?? null,image_height:body.imageHeight ?? null,background:body.background || "auto",reasoning_effort:body.imageReasoningEffort || "low",output_compression:body.outputCompression ?? null,frame_count:body.frameCount ?? null,frame_duration_ms:body.frameDurationMs ?? null,svg_model:body.svgModel || null,mask_url:body.maskUrl || null,markup_image_url:body.markupImageUrl || null} : {}),
    ...(body.mode === "video" && (body.videoWorkflow === "reference-to-video" || body.videoWorkflow === TOPAZ_VIDEO_WORKFLOW || body.videoWorkflow === SEED_AUDIO_TRANSLATION_WORKFLOW) ? {video_urls: body.videoUrls?.map(url => url.trim()) || []} : {}),
    ...(body.provider === TOPAZ_VIDEO_PROVIDER ? { topaz_video_options: body.topazVideoOptions } : {}),
    ...(body.provider === SEED_AUDIO_TRANSLATION_PROVIDER ? { seed_audio_options: body.seedAudioOptions, studio_app: "video-translation" } : {}),
    ...(body.provider === "heygen-video" && body.videoWorkflow === "reference-to-video" ? { audio_urls: body.audioUrls?.map(url => url.trim()) || [], heygen_prompt_enhancement: shouldDisableHeygenEnhancement(body.prompt, body.promptEnhancement) ? "disabled" : body.heygenPromptEnhancement || "turbo" } : {}),
    audio_url: body.audioUrl || null,
    ...(body.provider === GEMINI_TTS_PROVIDER ? { gemini_tts: prepareGeminiTts(body.geminiTts?.mode === "dialogue" ? "" : body.prompt, body.geminiTts).input } : {}),
    ...(body.provider === HEYGEN_VOICE_PROVIDER ? {heygen_voice:prepareHeygenVoice(body.prompt,body.heygenVoice).input} : {}),
    resolution: body.resolution || null,
    output_format: body.provider === GEMINI_TTS_PROVIDER || body.provider === HEYGEN_VOICE_PROVIDER ? "wav" : body.outputFormat || null,
    quality: body.quality || null,
    num_images: body.numImages || null,
    guidance_scale: body.guidanceScale || null,
    num_inference_steps: body.numInferenceSteps || null,
    enable_safety_checker: typeof body.enableSafetyChecker === "boolean" ? body.enableSafetyChecker : null,
    acceleration: body.acceleration || null,
    limit_generations: typeof body.limitGenerations === "boolean" ? body.limitGenerations : null,
    seed: body.seed ?? null,
    ...(body.provider === MISCHIEF_PROVIDER ? { image_transform: "center_crop", prompt_processing: body.seed === undefined ? "enhanced" : "original" } : {}),
    safety_tolerance: body.safetyTolerance || null,
    system_prompt: cleanSystemPrompt(body.systemPrompt) || null,
    enable_web_search: typeof body.enableWebSearch === "boolean" ? body.enableWebSearch : null,
    lyrics: typeof body.lyrics === "string" ? body.lyrics.trim().slice(0, 3500) : null,
    lyrics_optimizer: typeof body.lyricsOptimizer === "boolean" ? body.lyricsOptimizer : null,
    is_instrumental: typeof body.isInstrumental === "boolean" ? body.isInstrumental : null,
    music_sample_rate: body.musicSampleRate || null,
    music_bitrate: body.musicBitrate || null,
    music_format: body.musicFormat || null,
    thinking_level: body.thinkingLevel || null,
    generate_audio: typeof body.generateAudio === "boolean" ? body.generateAudio : null,
    reasoning_level: body.provider === "flux-3-max-video" ? body.reasoningLevel === "low" ? "low" : "high" : null,
    voice: body.voice || null,
    stability: typeof body.stability === "number" ? body.stability : null,
    timestamps: typeof body.timestamps === "boolean" ? body.timestamps : null,
    language_code: cleanLanguageCode(body.languageCode) || null,
    text_normalization: body.textNormalization || null
  };
}

async function submitFalQueue(falKey: string, modelId: string, input: unknown, context:{taskId:string;userId:string;stage:SubmissionStage}) {
  return submitTrackedFal(falKey,modelId,input,context);
}

function falFailureInfoFromError(error: unknown) {
  if (error instanceof FalApiError) return error.info;
  return parseFalFailure({
    detail: error instanceof Error ? error.message : "fal.ai request failed.",
    error_type: "provider_submit_failed"
  });
}

async function waitForFalResponse(falKey: string, submitPayload: { status_url: string; response_url?: string }, timeoutMs: number) {
  const startedAt = Date.now();
  let responseUrl = submitPayload.response_url || null;

  while (Date.now() - startedAt < timeoutMs) {
    if (responseUrl) {
      const response = await fetchFal(responseUrl, {
        attempts: 2,
        timeoutMs: 16000,
        headers: { Authorization: `Key ${falKey}` }
      });
      if (response.ok) return response.json();
    }

    const statusResponse = await fetchFal(submitPayload.status_url, {
      attempts: 2,
      timeoutMs: 12000,
      headers: { Authorization: `Key ${falKey}` }
    });

    if (statusResponse.ok) {
      const statusPayload = (await statusResponse.json()) as Record<string, unknown>;
      const status = typeof statusPayload.status === "string" ? statusPayload.status.toUpperCase() : "";
      if (typeof statusPayload.response_url === "string") {
        responseUrl = statusPayload.response_url;
      }
      if (status === "COMPLETED" && responseUrl) {
        continue;
      }
      if (status === "FAILED" || status === "ERROR") {
        throw new Error(typeof statusPayload.error === "string" ? statusPayload.error : "fal.ai TTS generation failed.");
      }
    }

    await new Promise((resolve) => setTimeout(resolve, 1500));
  }

  throw new Error("ElevenLabs voice generation timed out before Avatar submission.");
}

function pickAudioUrl(payload: unknown) {
  if (!payload || typeof payload !== "object") return null;
  const data = payload as Record<string, unknown>;
  const audio = data.audio;
  if (audio && typeof audio === "object" && typeof (audio as Record<string, unknown>).url === "string") {
    return (audio as Record<string, string>).url;
  }
  return null;
}

function generationTaskId(idempotencyKey: unknown) {
  const raw = typeof idempotencyKey === "string" ? idempotencyKey.trim() : "";
  const key = raw && /^[a-zA-Z0-9_-]{8,80}$/.test(raw) ? raw : randomUUID();
  return `tsk_${key}`;
}

async function findExistingTask(admin: NonNullable<ReturnType<typeof createSupabaseAdminClient>>, userId: string, taskId: string) {
  const { data, error } = await admin
    .from("generation_tasks")
    .select("id,mode,provider,status,estimated_credits,transport,status_url,response_url,failure_code,failure_reason")
    .eq("id", taskId)
    .eq("user_id", userId)
    .maybeSingle();

  if (error) {
    throw error;
  }
  return data as ExistingTask | null;
}

async function returnExistingTask(
  admin: NonNullable<ReturnType<typeof createSupabaseAdminClient>>,
  userId: string,
  task: ExistingTask
) {
  const account = await ensureCreditAccount(admin, userId);
  if (task.status === "failed" && task.failure_code === "insufficient_credits") {
    return NextResponse.json(
      { error: task.failure_reason || "Not enough credits.", taskId: task.id, duplicate: true },
      { status: 402 }
    );
  }

  return NextResponse.json({
    taskId: task.id,
    status: task.status,
    transport: task.transport,
    mode: task.mode,
    provider: task.provider,
    estimatedCredits: task.estimated_credits,
    balance: account.balance,
    statusUrl: task.status_url,
    responseUrl: task.response_url,
    failureCode: task.failure_code,
    failureReason: task.failure_reason,
    duplicate: true
  });
}

async function ensureRequestCreditAccount(
  admin: NonNullable<ReturnType<typeof createSupabaseAdminClient>>,
  user: { id: string; email: string | null; provider?: "email" | "google" | null },
  request: Request
) {
  return ensureSignupCreditAccount(admin, user.id, request.headers, {
    email: user.email,
    provider: user.provider
  });
}

export async function POST(request: Request) {
  try {
    const user = await getUserFromBearerToken(request.headers.get("authorization"));
    if (!user) {
      return NextResponse.json({ error: "Unauthorized. Invalid or missing Supabase access token." }, { status: 401 });
    }

    const body = await readRequestJson(request, 64 * 1024 * 1024);

    if (!isValidBody(body)) {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }
    body.provider=normalizeGptImageProvider(body.provider);
    if (isRetiredProvider(body.provider)) return NextResponse.json({error:"This model has been retired. Please choose another model.", code:"model_retired"}, {status:410});

    if (body.provider === MISCHIEF_PROVIDER && MISCHIEF_RETIRED) {
      return NextResponse.json({ error: "TBC mischief 1 is no longer available. Please choose another video model. No credits were charged.", code: "model_retired" }, { status: 410 });
    }

    const taskId = generationTaskId(body.idempotencyKey);
    const admin = createSupabaseAdminClient();
    if (!admin) {
      return NextResponse.json({ error: "Server auth storage is not configured." }, { status: 500 });
    }
    const existingTask = await findExistingTask(admin, user.id, taskId);
    if (existingTask) {
      return returnExistingTask(admin, user.id, existingTask);
    }

    // Idempotent replays return above; only new submissions count toward limits.
    const generationLimit = await firstExceededLimit(user.id, GENERATE_LIMITS, consumeRateLimit);
    if (generationLimit) {
      return NextResponse.json(
        { error: "Too many generation requests. Please wait a moment and try again. No credits were charged.", code: generationLimit.unavailable ? "generation_limits_unavailable" : "generation_rate_limited" },
        { status: generationLimit.unavailable ? 503 : 429, headers: rateLimitHeaders(generationLimit.retryAfterSeconds) }
      );
    }
    const isAvatarProvider = isAvatarRequest(body);
    const isH3MaxAvatar = isH3MaxAvatarRequest(body);
    const isTopazVideo = body.provider === TOPAZ_VIDEO_PROVIDER;
    let topazQuote: ReturnType<typeof topazVideoQuote> = null;
    if (isTopazVideo || body.videoWorkflow === TOPAZ_VIDEO_WORKFLOW) {
      const options = parseTopazVideoOptions(body.topazVideoOptions);
      if (!isTopazVideo || body.mode !== "video" || body.videoWorkflow !== TOPAZ_VIDEO_WORKFLOW || !options ||
        !Array.isArray(body.videoUrls) || body.videoUrls.length !== 1 || typeof body.videoUrls[0] !== "string" ||
        body.imageUrls?.length || body.audioUrl || body.audioUrls?.length || body.dailyFree === true) {
        return NextResponse.json({ error: "Video Upscale requires one uploaded video and valid Topaz settings." }, { status: 400 });
      }
      const source = verifyTopazVideoSource(user.id, body.videoUrls[0], body.topazVideoSource);
      topazQuote = topazVideoQuote(source, options);
      if (!topazQuote) return NextResponse.json({ error: "Choose a lower scale to keep output within 4K." }, { status: 400 });
      body.topazVideoOptions = options;
      body.duration = `${source.duration}s`;
      body.resolution = `${topazQuote.width}x${topazQuote.height}`;
      body.ratio = "source";
    }
    const isSeedAudioTranslation = body.provider === SEED_AUDIO_TRANSLATION_PROVIDER;
    let seedAudioQuote: ReturnType<typeof seedAudioTranslationQuote> = null;
    if (isSeedAudioTranslation || body.videoWorkflow === SEED_AUDIO_TRANSLATION_WORKFLOW) {
      const parsedOptions = parseSeedAudioTranslationOptions(body.seedAudioOptions);
      if (!isSeedAudioTranslation || body.mode !== "video" || body.videoWorkflow !== SEED_AUDIO_TRANSLATION_WORKFLOW || !parsedOptions.options ||
        !Array.isArray(body.videoUrls) || body.videoUrls.length !== 1 || typeof body.videoUrls[0] !== "string" ||
        body.imageUrls?.length || body.audioUrl || body.audioUrls?.length || body.dailyFree === true) {
        return NextResponse.json({ error: parsedOptions.error || "Video Translation requires one uploaded MP4/MOV video and a target language." }, { status: 400 });
      }
      const source = verifySeedAudioVideoSource(user.id, body.videoUrls[0], body.seedAudioSource);
      seedAudioQuote = seedAudioTranslationQuote(source.duration);
      if (!seedAudioQuote) {
        return NextResponse.json({ error: "Choose a video between 4 seconds and 6 minutes long." }, { status: 400 });
      }
      body.seedAudioOptions = parsedOptions.options;
      body.duration = `${Math.round(source.duration)}s`;
      body.resolution = `${source.width}x${source.height}`;
      body.ratio = "source";
    }

    const storageMode = storedModeForRequest(body);
    const isPromptlessImageTool = body.mode === "image" && (body.provider === "topaz-image" || body.provider === "bria-background-remove");
    if (body.provider === SEEDANCE_FLASH_PROVIDER || body.provider === SEEDREAM_55_PROVIDER || body.provider === HAPPY_WAN_PROVIDER || body.provider === MUSE_VIDEO_2_PROVIDER || body.provider === MUSE_IMAGE_2_PROVIDER) {
      const error = body.provider === SEEDANCE_FLASH_PROVIDER
        ? seedanceFlashError(body)
        : body.provider === HAPPY_WAN_PROVIDER
          ? happyWanError(body)
          : body.provider === MUSE_VIDEO_2_PROVIDER
            ? museVideo2Error(body)
            : body.provider === MUSE_IMAGE_2_PROVIDER
              ? museImage2Error(body)
              : seedream55Error(body);
      if (error) return NextResponse.json({ error }, { status: 400 });
      if (!process.env.FAL_KEY?.trim()) return NextResponse.json({ error: "Generation provider is not configured." }, { status: 503 });
    }
    if (body.audioUrls !== undefined && body.provider !== SEEDANCE_FLASH_PROVIDER && !(body.mode === "video" && (body.provider === "heygen-video" || body.provider === HAPPY_WAN_PROVIDER || body.provider === MUSE_VIDEO_2_PROVIDER) && body.videoWorkflow === "reference-to-video")) return NextResponse.json({ error: "Audio references require a supported Reference to Video workflow." }, { status: 400 });
    if (body.heygenPromptEnhancement !== undefined && !(body.mode === "video" && body.provider === "heygen-video" && body.videoWorkflow === "reference-to-video")) return NextResponse.json({ error: "HeyGen reference prompt settings require the HeyGen Reference to Video workflow." }, { status: 400 });
    const isPromptlessSeedance = body.provider === SEEDANCE_FLASH_PROVIDER && body.videoWorkflow !== "text-to-video";
    const geminiSpeech = body.provider === GEMINI_TTS_PROVIDER ? prepareGeminiTts(body.prompt, body.geminiTts) : null;
    if(body.provider === HEYGEN_VOICE_PROVIDER) {
      if(body.mode!=="audio"||(body.audioWorkflow!==undefined&&body.audioWorkflow!=="text-to-audio")||body.imageUrls?.length||body.videoUrls?.length||body.audioUrl||body.dailyFree===true)return NextResponse.json({error:"HeyGen Voice Turbo requires the text-to-speech workspace without image or video inputs.",code:"heygen_voice_invalid_workflow"},{status:400});
      const speech=prepareHeygenVoice(body.prompt,body.heygenVoice);
      if(speech.error)return NextResponse.json({error:"Check the speech text, voice, language, expression and public reference audio URL.",code:`heygen_voice_${speech.error}`},{status:400});
      if(!process.env.FAL_KEY?.trim())return NextResponse.json({error:"Audio provider is not configured."},{status:503});
    }
    if (body.provider === GEMINI_TTS_PROVIDER) {
      if (body.mode !== "audio" || (body.audioWorkflow !== undefined && body.audioWorkflow !== "text-to-audio") || body.imageUrls?.length || body.videoUrls?.length || body.audioUrl || body.dailyFree === true) return NextResponse.json({ error: "Gemini Flash TTS requires the text-to-speech workspace without media inputs." }, { status: 400 });
      if (geminiSpeech?.error) return NextResponse.json({ error: "Check the speech text, voices, dialogue turns and input length.", code: `gemini_tts_${geminiSpeech.error}` }, { status: 400 });
      if (!process.env.FAL_KEY?.trim()) return NextResponse.json({ error: "Audio provider is not configured." }, { status: 503 });
    }
    const seedAudioLabel = isSeedAudioTranslation
      ? `Seed Audio 1.5 Video Translation (${seedAudioLanguageByCode(body.seedAudioOptions?.target_language)?.label || body.seedAudioOptions?.target_language || "target"})`
      : null;
    const prompt = isTopazVideo ? "Topaz Video Upscale" : seedAudioLabel || geminiSpeech?.transcript || body.prompt.trim() || (isAvatarProvider || isPromptlessImageTool ? "." : "");
    if (!isPromptlessImageTool && !isPromptlessSeedance && !prompt.trim()) {
      return NextResponse.json({ error: "Prompt is required." }, { status: 400 });
    }
    if ((body.provider === "elevenlabs-tts" || (isAvatarProvider && !body.audioUrl)) && prompt.length > 5000) {
      return NextResponse.json({ error: "Eleven v4 Turbo supports up to 5000 characters per request." }, { status: 400 });
    }
    if (body.mode === "audio" && body.provider === "minimax-music-2.6" && (prompt.length < 10 || prompt.length > 2000)) {
      return NextResponse.json({ error: "MiniMax Music prompt must contain 10 to 2000 characters." }, { status: 400 });
    }
    if (
      body.mode === "audio" &&
      body.provider === "minimax-music-2.6" &&
      !body.isInstrumental &&
      !body.lyricsOptimizer &&
      !(typeof body.lyrics === "string" && body.lyrics.trim())
    ) {
      return NextResponse.json({ error: "Lyrics are required unless instrumental mode or automatic lyrics is enabled." }, { status: 400 });
    }
    const avatarScriptSeconds = isAvatarProvider ? estimateAvatarScriptSeconds(prompt) : 0;
    const avatarOutputSeconds = isAvatarProvider ? avatarScriptSeconds + AVATAR_KLING_BUFFER_SECONDS : 0;
    const isDefaultAvatarScript = isAvatarProvider && prompt.trim() === KLING_AVATAR_DEFAULT_SCRIPT;
    if (isAvatarProvider && !body.audioUrl && !isDefaultAvatarScript && avatarOutputSeconds > AVATAR_MAX_SECONDS) {
      return NextResponse.json({ error: `AI Avatar output is about ${avatarOutputSeconds}s including Kling buffer. Please keep it within ${AVATAR_MAX_SECONDS}s.` }, { status: 400 });
    }
    if (isAvatarProvider) {
      // With user audio the output follows the audio, not the (placeholder) script.
      const userAudio = typeof body.audioUrl === "string" ? body.audioUrl.trim() : "";
      if (userAudio) {
        const audio = await prepareAvatarAudio(admin, user.id, userAudio, AVATAR_MAX_SECONDS);
        body.audioUrl = audio.audioUrl;
        body.duration = `${audio.billableSeconds}s`;
      } else {
        body.duration = avatarDurationFromPrompt(prompt);
      }
      body.videoWorkflow = "avatar-video";
      body.ratio = "source";
    }
    if (isH3MaxAvatar) {
      body.duration = `${clampInt(body.duration, 5, 15, 5)}s`;
      body.videoWorkflow = "avatar-video";
      body.ratio = "source";
    }

    let promptForProvider = prompt;
    if (body.videoWorkflow === "reference-to-video" && body.provider !== SEEDANCE_FLASH_PROVIDER && body.provider !== HAPPY_WAN_PROVIDER && body.provider !== MUSE_VIDEO_2_PROVIDER) {
      if (body.mode !== "video" || body.provider !== "heygen-video") return NextResponse.json({error:"Reference to Video requires HeyGen Video in the video workspace."},{status:400});
      const referenceError = validateHeygenReferences(body.videoUrls, body.imageUrls, body.audioUrls);
      if (referenceError) return NextResponse.json({error:referenceError},{status:400});
      const prepared = prepareHeygenReferencePrompt(prompt, body.imageUrls, body.videoUrls, body.audioUrls);
      if (prepared.missing) return NextResponse.json({error:"Update any prompt references that do not have matching media.",code:"heygen_reference_mention_missing"},{status:400});
      promptForProvider = prepared.prompt;
      if (promptForProvider.length > HEYGEN_REFERENCE_PROMPT_LIMIT) return NextResponse.json({error:"HeyGen reference prompts support up to 32,000 characters."},{status:400});
      if (body.heygenPromptEnhancement !== undefined && !HEYGEN_PROMPT_ENHANCEMENTS.some(value => value === body.heygenPromptEnhancement)) return NextResponse.json({error:"Unsupported HeyGen prompt enhancement option."},{status:400});
      if (!process.env.FAL_KEY?.trim()) return NextResponse.json({error:"Video provider is not configured."},{status:503});
      if (!HEYGEN_REFERENCE_RATIOS.includes(body.ratio as typeof HEYGEN_REFERENCE_RATIOS[number])) return NextResponse.json({error:"Unsupported HeyGen reference aspect ratio."},{status:400});
    } else if (!isTopazVideo && !isSeedAudioTranslation && body.videoWorkflow !== "reference-to-video" && body.videoUrls !== undefined) {
      return NextResponse.json({error:"Select Reference to Video to use a video URL."},{status:400});
    }
    if (body.mode === "video" && body.videoWorkflow !== "reference-to-video") {
      const imageError = validateVideoImages(body.provider, body.imageUrls);
      if (imageError) return NextResponse.json({ error: imageError }, { status: 400 });
      if (body.videoWorkflow === "text-to-video" && hasInputImages(body)) return NextResponse.json({ error: "Select Image to Video to use images." }, { status: 400 });
    }
    const imageUrls = Array.isArray(body.imageUrls) ? body.imageUrls.filter((url) => typeof url === "string" && url.trim()) : [];
    if (body.provider === MISCHIEF_PROVIDER) {
      if (body.mode !== "video" || body.videoWorkflow !== "image-to-video" || imageUrls.length !== 1 || body.audioUrl) return NextResponse.json({ error: "Mischief 1 requires the image-to-video workspace and one starting image." }, { status: 400 });
      if (!MISCHIEF_DURATIONS.includes(body.duration as typeof MISCHIEF_DURATIONS[number])) return NextResponse.json({ error: "Mischief 1 supports 3 or 5 second clips." }, { status: 400 });
      if (body.resolution && (typeof body.resolution !== "string" || !MISCHIEF_RESOLUTIONS.includes(body.resolution.toLowerCase() as typeof MISCHIEF_RESOLUTIONS[number]))) return NextResponse.json({ error: "Mischief 1 supports 480p or 720p." }, { status: 400 });
      if (body.ratio !== "16:9") return NextResponse.json({ error: "Mischief 1 generates landscape video only (16:9)." }, { status: 400 });
      if (body.seed !== undefined && (!Number.isInteger(body.seed) || body.seed < 0 || body.seed > 2147483647)) return NextResponse.json({ error: "Mischief 1 seed must be an integer from 0 to 2147483647." }, { status: 400 });
      const imageError = mischiefImageError(imageUrls[0].trim());
      if (imageError) return NextResponse.json({ error: imageError }, { status: 400 });
      if (!process.env.FAL_KEY?.trim()) return NextResponse.json({ error: "Video provider is not configured." }, { status: 503 });
      body.duration = `${mischiefDuration(body.duration)}s`;
      body.resolution = mischiefResolution(body.resolution);
      body.imageUrls = [imageUrls[0].trim()];
      body.generateAudio = false;
      if (body.dailyFree === true) return NextResponse.json({ error: "Mischief 1 uses credits and is not part of the daily free program." }, { status: 400 });
    }
    if (body.provider === "gemini-omni-flash-video") {
      if (body.mode !== "video") return NextResponse.json({ error: "Gemini Omni Flash 1.2 requires the video workspace." }, { status: 400 });
      // Quote, stored settings and payload use the same normalized parameters.
      body.duration = `${geminiOmniDuration(body.duration, imageUrls.length > 1)}s`;
      body.resolution = geminiOmniResolution(body.resolution);
      body.generateAudio = true;
    }
    const isHeygenAvatar = body.mode === "avatar" && body.provider === "heygen-video";
    const isGrokAvatar = body.mode === "avatar" && body.provider === "grok-video";
    if (isHeygenAvatar) {
      if (body.videoWorkflow !== "avatar-video" || imageUrls.length !== 1 || body.audioUrl || body.videoUrls?.length) return NextResponse.json({error:"HeyGen Avatar requires one image and a spoken script."},{status:400});
      const timing=heygenAvatarTiming(prompt);
      if (timing.tooLong) return NextResponse.json({error:"Shorten the spoken script to fit a video of up to 15 seconds.",code:"avatar_script_too_long"},{status:400});
      // Duration is an explicit user choice. Validation and credit estimation
      // below use this same selected duration before any charge or submission.
      body.ratio="source";
    }
    if (isGrokAvatar) {
      if (body.videoWorkflow !== "avatar-video" || imageUrls.length !== 1 || body.audioUrl || body.videoUrls?.length) return NextResponse.json({error:"Grok Avatar requires one image and a spoken script."},{status:400});
      const timing=heygenAvatarTiming(prompt, 4);
      if (timing.tooLong) return NextResponse.json({error:"Shorten the spoken script to fit a video of up to 15 seconds.",code:"avatar_script_too_long"},{status:400});
      if (!/^(?:[4-9]|1[0-5])s$/.test(body.duration)) {
        return NextResponse.json({ error: "Grok Avatar supports durations from 4 to 15 seconds." }, { status: 400 });
      }
      if (body.resolution && !GROK_VIDEO_RESOLUTIONS.has(body.resolution)) {
        return NextResponse.json({ error: "Grok Video supports 480p, 720p, and 1080p." }, { status: 400 });
      }
      body.ratio = "source";
      body.resolution ||= "480p";
    }
    if (body.provider === "heygen-video") {
      if (!isHeygenAvatar && (body.mode !== "video" || !["text-to-video", "image-to-video", "reference-to-video"].includes(body.videoWorkflow || ""))) {
        return NextResponse.json({ error: "HeyGen Video requires a text-to-video, image-to-video or reference-to-video workflow." }, { status: 400 });
      }
      if (!/^(?:[5-9]|1[0-5])s$/.test(body.duration)) {
        return NextResponse.json({ error: "HeyGen Video supports durations from 5 to 15 seconds." }, { status: 400 });
      }
      const speech = body.mode === "video" ? videoDialogueTiming(prompt, body.duration) : null;
      if (speech?.tooLong) {
        return NextResponse.json({ error: `The spoken dialogue needs about ${speech.requiredSeconds}s; the selected clip is ${speech.selectedSeconds}s (maximum 15s). Shorten the dialogue or select a duration that fits.`, code: "video_dialogue_too_long", requiredSeconds: speech.requiredSeconds, selectedSeconds: speech.selectedSeconds, maxSeconds: speech.maxSeconds }, { status: 400 });
      }
      if (body.resolution && !["480p", "768p", "1080p", "2k"].includes(body.resolution)) {
        return NextResponse.json({ error: "HeyGen Video supports 480p, 768p, 1080p, and 2k." }, { status: 400 });
      }
      const aspectRatioError = heygenAspectRatioError(body.videoWorkflow || "", body.resolution, body.ratio);
      if (aspectRatioError) return NextResponse.json({ error: aspectRatioError, code: "heygen_resolution_aspect_ratio" }, { status: 400 });
      if (body.videoWorkflow === "image-to-video" && imageUrls.length !== 1) {
        return NextResponse.json({ error: "HeyGen Video image-to-video requires one reference image." }, { status: 400 });
      }
      if (body.videoWorkflow === "text-to-video" && !MINIMAX_H3_MAX_VIDEO_ASPECT_RATIOS.has(body.ratio)) {
        return NextResponse.json({ error: "Unsupported HeyGen Video aspect ratio." }, { status: 400 });
      }
      if (body.enableSafetyChecker !== undefined && typeof body.enableSafetyChecker !== "boolean") {
        return NextResponse.json({ error: "Invalid safety checker option." }, { status: 400 });
      }
      if (body.seed !== undefined && (!Number.isInteger(body.seed) || body.seed < 0 || body.seed > 4294967295)) {
        return NextResponse.json({ error: "HeyGen Video seed must be an integer from 0 to 4294967295." }, { status: 400 });
      }
      body.resolution ||= "480p";
      body.enableSafetyChecker ??= true;
    }
    if(isGptImageProvider(body.provider)) {
      if(body.mode!=="image") return NextResponse.json({error:"GPT Image requires the image workspace."},{status:400});
      if(body.imageWorkflow!==undefined&&!["text-to-image","image-to-image"].includes(body.imageWorkflow))return NextResponse.json({error:"GPT Image requires text-to-image or image-to-image."},{status:400});
      if(body.imageWorkflow === "image-to-image" && !imageUrls.length) return NextResponse.json({error:"Image to Image requires at least one reference image."},{status:400});
      const optionError=gptImageOptionError(body);
      if(optionError) return NextResponse.json({error:"Invalid GPT Image 2.6 settings.",code:optionError},{status:400});
      if(!process.env.FAL_KEY?.trim())return NextResponse.json({error:"Image provider is not configured."},{status:503});
      body.quality=gptImageQuality(body.quality);
      body.imageUrls=imageUrls.map(url=>url.trim());
    }

    // Price and provider payload must use identical values (see generation-billing-normalize).
    if (body.provider === SEEDANCE_FLASH_PROVIDER) {
      const seconds = body.videoWorkflow === "reference-to-video" && body.seedanceTask === "editing" ? "auto" : seedanceFlashDuration(body.duration);
      body.duration = seconds === "auto" ? "auto" : `${seconds}s`;
      body.resolution = seedanceFlashResolution(body.resolution);
      if (body.videoWorkflow === "image-to-video" || body.videoWorkflow === "reference-to-video" && ["editing", "extension"].includes(body.seedanceTask || "")) body.ratio = "auto";
      body.generateAudio ??= true;
    }
    if (body.provider === HAPPY_WAN_PROVIDER) {
      const seconds = happyWanDuration(body.duration);
      body.duration = seconds === "auto" ? "auto" : `${seconds}s`;
      body.resolution = happyWanResolution(body.resolution);
      body.generateAudio ??= true;
    }
    if (body.provider === MUSE_VIDEO_2_PROVIDER) {
      body.duration = `${museVideo2Duration(body.duration)}s`;
      body.resolution = museVideo2Resolution(body.resolution);
      body.generateAudio = true;
    }
    if (body.provider === MUSE_IMAGE_2_PROVIDER) {
      body.numImages = museImage2NumImages(body.numImages);
      body.outputFormat = museImage2OutputFormat(body.outputFormat);
    }
    normalizeBillableRequest(body);
    applyGenerationSafety(body);
    const baseEstimatedCredits = topazQuote?.credits ?? seedAudioQuote?.credits ?? await estimateGenerationCreditsWithLivePricing({
          mode: storageMode,
          provider: body.provider,
          imageSize: body.imageSize,
          imageWidth:body.imageWidth,imageHeight:body.imageHeight,outputFormat:body.outputFormat,
          imageReasoningEffort:body.imageReasoningEffort,frameCount:body.frameCount,svgModel:body.svgModel,
          videoWorkflow: body.videoWorkflow === "reference-to-video" ? "reference-to-video" : undefined,
          duration: body.duration,
          hasReferences: imageUrls.length > 0,
          referenceCount: imageUrls.length+Number(isGptImageProvider(body.provider)&&Boolean(body.maskUrl||body.markupImageUrl)),
          referenceVideoCount: body.videoUrls?.length || 0,
          seedanceTask: body.seedanceTask,
          resolution: body.resolution,
          quality: body.quality,
          numImages: body.numImages,
          enableWebSearch: body.enableWebSearch,
          thinkingLevel: body.thinkingLevel,
          generateAudio: body.generateAudio,
          promptText: geminiSpeech?.billableText ?? prompt
        });
    if (body.provider === "flux-3-max-video" && body.mode !== "video") {
      return NextResponse.json({error:"FLUX 3 Max is only available for video generation."},{status:400});
    }
    if (body.mode === "video" && body.provider === "flux-3-max-video" && body.videoWorkflow === "image-to-video" && !imageUrls.length) {
      return NextResponse.json({error:"FLUX 3 Max image-to-video requires a start frame."},{status:400});
    }
    if ([SEEDANCE_FLASH_PROVIDER, HAPPY_WAN_PROVIDER, MUSE_VIDEO_2_PROVIDER, MUSE_IMAGE_2_PROVIDER, SEEDREAM_55_PROVIDER, "heygen-video", "flux-3-max-video", "minimax-h3-max-video", "minimax-h3-max-turbo-video", "gemini-omni-flash-video"].includes(body.provider) && (body.provider === "heygen-video" || body.provider === "gemini-omni-flash-video" || body.dailyFree !== true) && body.expectedCredits !== undefined && body.expectedCredits !== baseEstimatedCredits) {
      return NextResponse.json({error:"The price has changed. Review the updated credits and try again.",code:"video_price_changed",pricingTime:Date.now(),estimatedCredits:baseEstimatedCredits},{status:409});
    }
    if (body.mode === "image" && body.provider === "nano-banana-edit") {
      if (!imageUrls.length) {
        return NextResponse.json({ error: "Image to Image requires at least one reference image." }, { status: 400 });
      }
    }
    if (body.mode === "image" && body.provider === "topaz-image" && !imageUrls.length) {
      return NextResponse.json({ error: "Enhance & Cleanup requires one image for Topaz upscale." }, { status: 400 });
    }
    if (body.mode === "image" && body.provider === "bria-background-remove" && !imageUrls.length) {
      return NextResponse.json({ error: "Background Remove requires one image." }, { status: 400 });
    }
    if (body.mode === "video" && body.provider === "gemini-omni-flash-video" && body.videoWorkflow === "image-to-video" && !imageUrls.length) {
      return NextResponse.json({ error: "Gemini Omni Flash image-to-video requires one reference image." }, { status: 400 });
    }
    if (body.mode === "video" && (body.provider === "minimax-h3-max-video" || body.provider === "minimax-h3-max-turbo-video") && body.videoWorkflow === "image-to-video" && !imageUrls.length) {
      return NextResponse.json({ error: "MiniMax H3 image-to-video requires one reference image." }, { status: 400 });
    }
    if (isAvatarProvider) {
      if (!imageUrls.length) {
        return NextResponse.json({ error: "AI Avatar requires one avatar reference image." }, { status: 400 });
      }
      if (body.audioUrl && !isValidAudioInput(body.audioUrl)) {
        return NextResponse.json({ error: "AI Avatar audio input is invalid." }, { status: 400 });
      }
    }
    if (isH3MaxAvatar && !imageUrls.length) {
      return NextResponse.json({ error: "MiniMax H3 Avatar requires one reference image." }, { status: 400 });
    }

    const falKey = process.env.FAL_KEY;
    const modelId = body.provider === SEEDANCE_FLASH_PROVIDER
      ? seedanceFlashEndpoint(body.videoWorkflow)
      : body.provider === HAPPY_WAN_PROVIDER
        ? happyWanEndpoint(body.videoWorkflow)
        : body.provider === MUSE_VIDEO_2_PROVIDER
          ? museVideo2Endpoint(body.videoWorkflow)
          : body.videoWorkflow === "reference-to-video"
            ? "heygen/heygen-video/reference-to-video"
            : getModelId(storageMode, body.provider, hasInputImages(body));
    if ((!falKey || !modelId) && (process.env.NODE_ENV === "production" || process.env.ALLOW_MOCK_GENERATION !== "true")) {
      return NextResponse.json({ error: "This generation model is unavailable. No credits were charged.", code: "provider_not_configured" }, { status: 503 });
    }
    const submittedPrompt = isHeygenAvatar || isGrokAvatar ? heygenAvatarPrompt(prompt) : body.mode === "video" && body.provider === "heygen-video" ? heygenVideoSpokenPrompt(promptForProvider) : prompt;
    if (body.provider === "heygen-video" && body.videoWorkflow === "reference-to-video" && submittedPrompt.length > HEYGEN_REFERENCE_PROMPT_LIMIT) return NextResponse.json({error:"Shorten the prompt so the submitted instructions fit within 32,000 characters."},{status:400});

    const creditAccount = await ensureRequestCreditAccount(admin, user, request);
    let estimatedCredits = baseEstimatedCredits;
    let billingSource: "credits" | "daily_free" = "credits";
    let freeUnitsUsed = 0;
    let dailyUnitsRemaining: number | null = null;

    const quotedCredits = body.dailyFree === true ? 0 : estimatedCredits;
    if (body.expectedCredits !== undefined && body.expectedCredits !== quotedCredits) {
      return NextResponse.json({error:"The price has changed. Review the updated credits and try again.", code:"generation_price_changed", pricingTime:Date.now(), estimatedCredits:quotedCredits}, {status:409});
    }

    if (creditAccount.balance < estimatedCredits && body.dailyFree !== true) {
      return NextResponse.json(
        { error: `Not enough credits. This task needs ${estimatedCredits} credits, but your balance is ${creditAccount.balance}.` },
        { status: 402 }
      );
    }

    const transport = !falKey || !modelId ? "mock" : "real";
    const requestSettings = {
      ...buildRequestSettings(body, modelId),
      ...(body.provider===HEYGEN_VOICE_PROVIDER?{credit_promotion:estimatedCredits===0?{id:"heygen-voice-november-2026",ends_at:new Date(HEYGEN_VOICE_FREE_END).toISOString()}:null}:{}),
      ...(body.mode === "video" && body.promptEnhancement && typeof body.promptEnhancement === "object" ? {
        prompt_enhancement: {
          original_prompt: typeof body.promptEnhancement.originalPrompt === "string" ? body.promptEnhancement.originalPrompt.slice(0, 5000) : prompt,
          final_prompt: prompt,
          status: ["enhanced", "fallback", "disabled", "off"].includes(body.promptEnhancement.status || "") ? body.promptEnhancement.status : "off",
          model: typeof body.promptEnhancement.model === "string" ? body.promptEnhancement.model.slice(0, 120) : null
        }
      } : {}),
      ...(submittedPrompt !== prompt ? { submitted_prompt: submittedPrompt } : {}),
      billing_source: billingSource as "credits" | "daily_free",
      free_units_used: freeUnitsUsed,
      ...(body.dailyFree === true ? { free_program: H3_DAILY_FREE_PROGRAM } : {})
    };
    const [providerImages, providerVideos, providerAudio, providerAvatarAudio, providerMask, providerMarkup, providerVoiceAudio, providerSubtitleUrl] = await Promise.all([
      Array.isArray(body.imageUrls)
        ? body.provider === MUSE_VIDEO_2_PROVIDER && transport === "real"
          ? prepareMuseVideo2Images(user.id, body.imageUrls)
          : Promise.all(body.imageUrls.map(url => signGenerationMedia(user.id, url, "image")))
        : body.imageUrls,
      Array.isArray(body.videoUrls) ? Promise.all(body.videoUrls.map(url => signGenerationMedia(user.id, url, "video"))) : body.videoUrls,
      Array.isArray(body.audioUrls) ? Promise.all(body.audioUrls.map(url => signGenerationMedia(user.id, url, "audio"))) : body.audioUrls,
      body.audioUrl && signGenerationMedia(user.id, body.audioUrl, "audio"),
      body.maskUrl && signGenerationMedia(user.id, body.maskUrl, "image"),
      body.markupImageUrl && signGenerationMedia(user.id, body.markupImageUrl, "image"),
      body.heygenVoice?.referenceAudioUrl && signGenerationMedia(user.id, body.heygenVoice.referenceAudioUrl, "audio"),
      body.seedAudioOptions?.subtitle_url && signGenerationMedia(user.id, body.seedAudioOptions.subtitle_url, "subtitle")
    ]);
    let h3FreeTaskCreated = false;
    if (body.dailyFree === true) {
      if (!isH3DailyFreeRequest(body)) {
        return NextResponse.json({ error: "Daily free generation requires H3 Max Turbo, 480p and 5 seconds." }, { status: 400 });
      }
      try {
        const reservation = await createH3DailyFreeTask({
          id: taskId, userId: user.id, prompt, mode: "video", transport, settings: requestSettings
        }, await h3FreeContext(request.headers));
        if (!reservation.allowed) {
          const existing = await findExistingTask(admin, user.id, taskId);
          if (existing) return returnExistingTask(admin, user.id, existing);
          return NextResponse.json({ error: "Today's free generation is unavailable. Please review the credit cost before trying again.", code: "daily_free_unavailable" }, { status: 409 });
        }
        h3FreeTaskCreated = true;
        estimatedCredits = 0;
        billingSource = "daily_free";
        freeUnitsUsed = 1;
        dailyUnitsRemaining = 0;
        requestSettings.billing_source = billingSource;
        requestSettings.free_units_used = freeUnitsUsed;
      } catch (error) {
        if (error instanceof GenerationCapacityError) throw error;
        const existing = await findExistingTask(admin, user.id, taskId);
        if (existing) return returnExistingTask(admin, user.id, existing);
        console.error("H3 daily free reservation failed; no paid fallback was attempted.");
        return NextResponse.json({ error: "Daily free generation is temporarily unavailable. No credits were charged.", code: "daily_free_unavailable" }, { status: 503 });
      }
    }
    let spendResult = { ok: true, balance: creditAccount.balance };
    if (!h3FreeTaskCreated) {
      const reservation = await reserveGenerationTask(admin, {id:taskId, user_id:user.id, mode:storageMode, provider:body.provider, prompt, estimated_credits:estimatedCredits, transport, request_settings:requestSettings});
      if (reservation.duplicate && reservation.task) return returnExistingTask(admin, user.id, reservation.task as ExistingTask);
      if (!reservation.allowed) return NextResponse.json({error:"Your balance changed. Refresh your credits and try again."}, {status:402});
      spendResult = {ok:true, balance:reservation.balance};
    }

    if (transport === "mock") {
      return NextResponse.json({
        taskId,
        status: "queued",
        transport: "mock" as const,
        mode: storageMode,
        provider: body.provider,
        estimatedCredits,
        balance: spendResult.balance,
        billingSource,
        freeUnitsUsed,
        dailyUnitsRemaining
      });
    }
    if ((!falKey || !modelId)) {
      throw new Error("fal.ai model configuration is missing.");
    }

    let ttsStep:
      | {
          provider: string;
          model_id: string;
          request_id: string;
          status_url: string;
          response_url: string | null;
          audio_url: string;
          voice: string;
          stability: number;
          language_code: string | null;
          text_normalization: string;
          estimated_seconds: number;
          estimated_avatar_seconds: number;
        }
      | null = null;
    let submitPayload: {
      request_id: string;
      status: string;
      status_url: string;
      response_url?: string;
    } | null = null;
    try {
      if (isAvatarProvider && !body.audioUrl) {
        const ttsModelId = getModelId("audio", "elevenlabs-tts") || "elevenlabs/tts/eleven-v4-turbo";
        const ttsInput = buildTtsInput(body, prompt);
        const ttsSubmitPayload = await submitFalQueue(falKey as string, ttsModelId, ttsInput, {taskId,userId:user.id,stage:"tts"});
        const ttsResult = await waitForFalResponse(falKey as string, ttsSubmitPayload, 90000);
        const audioUrl = pickAudioUrl(ttsResult);
        if (!audioUrl) {
          throw new Error("ElevenLabs voice generation did not return an audio URL.");
        }
        body.audioUrl = audioUrl;
        ttsStep = {
          provider: "elevenlabs-tts",
          model_id: ttsModelId,
          request_id: ttsSubmitPayload.request_id,
          status_url: ttsSubmitPayload.status_url,
          response_url: ttsSubmitPayload.response_url || null,
          audio_url: audioUrl,
          voice: typeof ttsInput.voice === "string" ? ttsInput.voice : "Rachel",
          stability: typeof ttsInput.stability === "number" ? ttsInput.stability : 0.5,
          language_code: "language_code" in ttsInput && typeof ttsInput.language_code === "string" ? ttsInput.language_code : null,
          text_normalization: typeof ttsInput.apply_text_normalization === "string" ? ttsInput.apply_text_normalization : "auto",
          estimated_seconds: avatarScriptSeconds,
          estimated_avatar_seconds: Math.min(AVATAR_MAX_SECONDS, Math.max(3, avatarOutputSeconds))
        };
        await recordTtsOutput(taskId, user.id, ttsStep);
      }
      const providerBody = {
        ...body, imageUrls: providerImages, videoUrls: providerVideos, audioUrls: providerAudio,
        audioUrl: providerAvatarAudio || body.audioUrl, maskUrl: providerMask, markupImageUrl: providerMarkup,
        heygenVoice: body.heygenVoice && { ...body.heygenVoice, referenceAudioUrl: providerVoiceAudio || body.heygenVoice.referenceAudioUrl },
        seedAudioOptions: body.seedAudioOptions && {
          ...body.seedAudioOptions,
          ...(providerSubtitleUrl ? { subtitle_url: providerSubtitleUrl } : {})
        }
      };
      submitPayload = await submitFalQueue(falKey as string, modelId as string, buildFalInput(providerBody, submittedPrompt, user.id), {taskId,userId:user.id,stage:"primary"});
    } catch (networkError) {
      if(networkError instanceof SubmissionNotStarted&&!ttsStep) {
        const settled=await settleGenerationTask(admin,user.id,taskId,{status:"failed",failure_code:"provider_not_submitted",failure_reason:"The provider request could not be prepared. No generation was submitted.",updated_at:new Date().toISOString()},estimatedCredits);
        return NextResponse.json({error:"Generation could not be submitted. Your credits were returned.",code:"provider_not_submitted",refundedCredits:settled.refundedCredits,balance:settled.balance},{status:503});
      }

      const failureInfo = falFailureInfoFromError(networkError);
      if (!(networkError instanceof FalApiError) || networkError.status >= 500 || [408,409].includes(networkError.status)) {
        const failureReason = "The provider submission is awaiting confirmation. Do not resubmit this task. Its payment will be reconciled when the provider result is known.";
        await settleGenerationTask(admin, user.id, taskId, { status: "queued", failure_code: "provider_submission_unknown", failure_reason: failureReason, updated_at: new Date().toISOString() });
        return NextResponse.json({ taskId, status: "queued", transport: "real", mode: storageMode, provider: body.provider, estimatedCredits, balance: spendResult.balance, failureCode: "provider_submission_unknown", failureReason }, { status: 202 });
      }
      if(ttsStep) {
        const cost=await resolveFalTaskCostUsd(falKey as string,{request_settings:{tts_step:ttsStep}},failureInfo.costUsd);
        if(cost.pendingAuxiliary) {
          await settleGenerationTask(admin,user.id,taskId,{status:"queued",failure_code:"billing_reconciliation_pending",failure_reason:"Provider rejection is confirmed. Voice-stage cost is being verified.",updated_at:new Date().toISOString()});
          return NextResponse.json({taskId,status:"queued",transport:"real",provider:body.provider,estimatedCredits,balance:spendResult.balance,failureCode:"billing_reconciliation_pending"},{status:202});
        }
        failureInfo.costUsd=cost.costUsd;
      }
      const refundedCredits = falRefundCreditsFromCost(failureInfo.costUsd, estimatedCredits, body.provider);
      const failedSurface = body.mode === "avatar" ? "Avatar generation" : "provider generation";
      const failureReason =
        networkError instanceof FalApiError
          ? formatFalFailureReason(failureInfo, estimatedCredits, refundedCredits)
          : `fal.ai error before ${failedSurface} started. ${formatFalFailureReason(failureInfo, estimatedCredits, refundedCredits)}`;
      const settled = await settleGenerationTask(admin, user.id, taskId, {
          status: "failed",
          failure_code: failureInfo.code || "provider_submit_failed",
          failure_reason: failureReason,
          raw_result: failureInfo.details,
          updated_at: new Date().toISOString()
        }, refundedCredits);
      const balance = settled.balance ?? spendResult.balance;
      return NextResponse.json(
        {
          error: failureReason,
          failureCode: failureInfo.code,
          failureReason,
          refundedCredits: settled.refundedCredits,
          actualCredits: Math.max(0, estimatedCredits - refundedCredits),
          balance
        },
        { status: networkError instanceof FalApiError && networkError.status < 500 ? 422 : 502 }
      );
    }

    if (!submitPayload) {
      throw new Error("Provider submission did not return tracking information.");
    }

    try {
      const normalizedStatus = submitPayload.status?.toUpperCase() === "IN_PROGRESS" ? "running" : "queued";
      await settleGenerationTask(admin, user.id, taskId, {provider_request_id:submitPayload.request_id, status:normalizedStatus, status_url:submitPayload.status_url, response_url:submitPayload.response_url || null, updated_at:new Date().toISOString()});
    } catch {
      // Provider acceptance is not a failure or a reason to grant a free job.
      try {
        await settleGenerationTask(admin, user.id, taskId, { status: "queued", provider_request_id: submitPayload.request_id, status_url: submitPayload.status_url, response_url: submitPayload.response_url || null, failure_code: "tracking_recovery_pending", failure_reason: "Your generation was accepted and its tracking is being recovered.", updated_at: new Date().toISOString() });
      } catch {
        console.error(JSON.stringify({ event: "generation_tracking_recovery_required", taskId, providerRequestId: submitPayload.request_id }));
      }
      return NextResponse.json({ taskId, status: "queued", transport: "real", provider: body.provider, mode: storageMode, estimatedCredits, balance: spendResult.balance, statusUrl: submitPayload.status_url, responseUrl: submitPayload.response_url || null, providerRequestId: submitPayload.request_id, failureCode: "tracking_recovery_pending" }, { status: 202 });
    }

    return NextResponse.json({
      taskId,
      status: submitPayload.status?.toLowerCase() || "queued",
      transport: "real" as const,
      mode: storageMode,
      provider: body.provider,
      estimatedCredits,
      balance: spendResult.balance,
      billingSource,
      freeUnitsUsed,
      dailyUnitsRemaining,
      statusUrl: submitPayload.status_url,
      responseUrl: submitPayload.response_url || null,
      providerRequestId: submitPayload.request_id
    });
  } catch (error) {
    if (error instanceof AvatarAudioError) return NextResponse.json({error:error.message, code:"audio_verification_failed"}, {status:error.status});
    if (error instanceof MuseVideoImageError) return NextResponse.json({error:error.message, code:"image_verification_failed"}, {status:error.status});
    if (error instanceof StudioMediaError) return NextResponse.json({ error: error.message, code: "media_reference_unavailable" }, { status: error.status });
    if (error instanceof GenerationCapacityError) return NextResponse.json({error:error.message, code:"generation_concurrency_limit"}, {status:429, headers:rateLimitHeaders(30)});
    return NextResponse.json(
      {
        error: error instanceof RequestBodyError ? error.message : "Unable to process generation request. Please try again.", code: error instanceof RequestBodyError ? "invalid_request_body" : "generation_unavailable"
      },
      { status: error instanceof RequestBodyError ? error.status : 500 }
    );
  }
}

