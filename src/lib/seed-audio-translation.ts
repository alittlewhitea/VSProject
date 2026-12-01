import { seedModelCreditsFromCostUsd } from "./seed-model-pricing";

export const SEED_AUDIO_TRANSLATION_PROVIDER = "seed-audio-1.5-video-translation";
export const SEED_AUDIO_TRANSLATION_ENDPOINT = "bytedance/seed-audio-1.5/video-translation";
export const SEED_AUDIO_TRANSLATION_WORKFLOW = "video-translation";
export const SEED_AUDIO_TRANSLATION_USD_PER_MINUTE = 0.9;
export const SEED_AUDIO_MIN_SECONDS = 4;
export const SEED_AUDIO_MAX_SECONDS = 360;
export const SEED_AUDIO_MIN_FPS = 12;
export const SEED_AUDIO_MAX_FPS = 60;
export const SEED_AUDIO_MAX_VIDEO_BYTES = 200 * 1024 * 1024;
export const SEED_AUDIO_MAX_SUBTITLE_SEGMENT_SECONDS = 15;
export const SEED_AUDIO_MAX_GLOSSARIES = 50;

export type SeedAudioTargetLanguageOption = {
  code: SeedAudioTargetLanguage;
  label: string;
  nativeLabel: string;
  zhLabel: string;
  flag: string;
  popular?: boolean;
};

export const SEED_AUDIO_TARGET_LANGUAGE_OPTIONS = [
  { code: "en", label: "English", nativeLabel: "English", zhLabel: "英语", flag: "🇺🇸", popular: true },
  { code: "zh", label: "Chinese", nativeLabel: "中文", zhLabel: "中文", flag: "🇨🇳", popular: true },
  { code: "es-ES", label: "Spanish (Spain)", nativeLabel: "Español (ES)", zhLabel: "西班牙语（西班牙）", flag: "🇪🇸", popular: true },
  { code: "es-MX", label: "Spanish (Mexico)", nativeLabel: "Español (MX)", zhLabel: "西班牙语（墨西哥）", flag: "🇲🇽", popular: true },
  { code: "ja", label: "Japanese", nativeLabel: "日本語", zhLabel: "日语", flag: "🇯🇵", popular: true },
  { code: "ko", label: "Korean", nativeLabel: "한국어", zhLabel: "韩语", flag: "🇰🇷", popular: true },
  { code: "fr", label: "French", nativeLabel: "Français", zhLabel: "法语", flag: "🇫🇷", popular: true },
  { code: "de", label: "German", nativeLabel: "Deutsch", zhLabel: "德语", flag: "🇩🇪", popular: true },
  { code: "pt-BR", label: "Portuguese (Brazil)", nativeLabel: "Português (BR)", zhLabel: "葡萄牙语（巴西）", flag: "🇧🇷", popular: true },
  { code: "ar", label: "Arabic", nativeLabel: "العربية", zhLabel: "阿拉伯语", flag: "🇸🇦", popular: true },
  { code: "hi", label: "Hindi", nativeLabel: "हिन्दी", zhLabel: "印地语", flag: "🇮🇳", popular: true },
  { code: "it", label: "Italian", nativeLabel: "Italiano", zhLabel: "意大利语", flag: "🇮🇹" },
  { code: "ru", label: "Russian", nativeLabel: "Русский", zhLabel: "俄语", flag: "🇷🇺" },
  { code: "pt-PT", label: "Portuguese (Portugal)", nativeLabel: "Português (PT)", zhLabel: "葡萄牙语（葡萄牙）", flag: "🇵🇹" },
  { code: "th", label: "Thai", nativeLabel: "ไทย", zhLabel: "泰语", flag: "🇹🇭" },
  { code: "id", label: "Indonesian", nativeLabel: "Bahasa Indonesia", zhLabel: "印度尼西亚语", flag: "🇮🇩" },
  { code: "vi", label: "Vietnamese", nativeLabel: "Tiếng Việt", zhLabel: "越南语", flag: "🇻🇳" },
  { code: "ms", label: "Malay", nativeLabel: "Bahasa Melayu", zhLabel: "马来语", flag: "🇲🇾" },
  { code: "fil", label: "Filipino", nativeLabel: "Filipino", zhLabel: "菲律宾语", flag: "🇵🇭" },
  { code: "nl", label: "Dutch", nativeLabel: "Nederlands", zhLabel: "荷兰语", flag: "🇳🇱" },
  { code: "pl", label: "Polish", nativeLabel: "Polski", zhLabel: "波兰语", flag: "🇵🇱" },
  { code: "tr", label: "Turkish", nativeLabel: "Türkçe", zhLabel: "土耳其语", flag: "🇹🇷" },
  { code: "sv", label: "Swedish", nativeLabel: "Svenska", zhLabel: "瑞典语", flag: "🇸🇪" },
  { code: "fi", label: "Finnish", nativeLabel: "Suomi", zhLabel: "芬兰语", flag: "🇫🇮" },
  { code: "da", label: "Danish", nativeLabel: "Dansk", zhLabel: "丹麦语", flag: "🇩🇰" },
  { code: "no", label: "Norwegian", nativeLabel: "Norsk", zhLabel: "挪威语", flag: "🇳🇴" },
  { code: "cs", label: "Czech", nativeLabel: "Čeština", zhLabel: "捷克语", flag: "🇨🇿" },
  { code: "hu", label: "Hungarian", nativeLabel: "Magyar", zhLabel: "匈牙利语", flag: "🇭🇺" },
  { code: "el", label: "Greek", nativeLabel: "Ελληνικά", zhLabel: "希腊语", flag: "🇬🇷" },
  { code: "ro", label: "Romanian", nativeLabel: "Română", zhLabel: "罗马尼亚语", flag: "🇷🇴" }
] as const;

export type SeedAudioTargetLanguage =
  | "zh"
  | "en"
  | "ja"
  | "ko"
  | "de"
  | "fr"
  | "pt-BR"
  | "th"
  | "id"
  | "vi"
  | "ms"
  | "fil"
  | "it"
  | "ru"
  | "nl"
  | "pl"
  | "tr"
  | "sv"
  | "es-ES"
  | "es-MX"
  | "ar"
  | "pt-PT"
  | "fi"
  | "da"
  | "no"
  | "cs"
  | "hu"
  | "el"
  | "ro"
  | "hi";

export const SEED_AUDIO_TARGET_LANGUAGES: readonly SeedAudioTargetLanguage[] =
  SEED_AUDIO_TARGET_LANGUAGE_OPTIONS.map((item) => item.code);

export const SEED_AUDIO_DIALOGUE_ENHANCEMENTS = ["off", "low", "medium", "high"] as const;
export type SeedAudioDialogueEnhancement = (typeof SEED_AUDIO_DIALOGUE_ENHANCEMENTS)[number];

export const SEED_AUDIO_OUTPUT_FORMATS = ["mp3", "wav", "pcm", "ogg_opus"] as const;
export type SeedAudioOutputFormat = (typeof SEED_AUDIO_OUTPUT_FORMATS)[number];

export const SEED_AUDIO_SAMPLE_RATES = [8000, 16000, 24000, 32000, 44100, 48000] as const;
export type SeedAudioSampleRate = (typeof SEED_AUDIO_SAMPLE_RATES)[number];

export type SeedAudioGlossaryEntry = {
  source: string;
  target: string;
};

export type SeedAudioTranslationOptions = {
  target_language: SeedAudioTargetLanguage;
  subtitle_url?: string;
  glossaries?: SeedAudioGlossaryEntry[];
  dialogue_enhancement: SeedAudioDialogueEnhancement;
  output_format: SeedAudioOutputFormat;
  sample_rate: SeedAudioSampleRate;
};

export type SeedAudioVideoMetadata = {
  width: number;
  height: number;
  duration: number;
  fps: number;
};

export type SeedAudioVideoSource = SeedAudioVideoMetadata & {
  url: string;
  proof: string;
};

export type SeedAudioTranslationOutputs = {
  videoUrl: string | null;
  audioUrl: string | null;
  subtitlesUrl: string | null;
  sourceSubtitlesUrl: string | null;
};

export function seedAudioLanguageByCode(code?: string | null): SeedAudioTargetLanguageOption | undefined {
  if (!code) return undefined;
  return SEED_AUDIO_TARGET_LANGUAGE_OPTIONS.find((item) => item.code === code);
}

export function defaultSampleRateForFormat(format: SeedAudioOutputFormat): SeedAudioSampleRate {
  return format === "ogg_opus" ? 48000 : 44100;
}

export function validSeedAudioVideoMetadata(video: SeedAudioVideoMetadata): boolean {
  return (
    Number.isFinite(video.width) &&
    video.width >= 1 &&
    video.width <= 16384 &&
    Number.isFinite(video.height) &&
    video.height >= 1 &&
    video.height <= 16384 &&
    Number.isFinite(video.duration) &&
    video.duration >= SEED_AUDIO_MIN_SECONDS &&
    video.duration <= SEED_AUDIO_MAX_SECONDS &&
    Number.isFinite(video.fps) &&
    video.fps >= SEED_AUDIO_MIN_FPS &&
    video.fps <= SEED_AUDIO_MAX_FPS
  );
}

export function seedAudioTranslationQuote(durationSeconds: number) {
  if (!Number.isFinite(durationSeconds) || durationSeconds < SEED_AUDIO_MIN_SECONDS || durationSeconds > SEED_AUDIO_MAX_SECONDS) {
    return null;
  }
  const costUsd = (durationSeconds / 60) * SEED_AUDIO_TRANSLATION_USD_PER_MINUTE;
  return {
    durationSeconds,
    costUsd: Number(costUsd.toFixed(4)),
    credits: seedModelCreditsFromCostUsd(costUsd)
  };
}

function isSafeHttpsUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" && !parsed.username && !parsed.password;
  } catch {
    return false;
  }
}

export function parseSeedAudioTranslationOptions(value: unknown): { options?: SeedAudioTranslationOptions; error?: string } {
  if (!value || typeof value !== "object") {
    return { error: "Select a target language before translating." };
  }
  const input = value as Record<string, unknown>;
  const targetLanguage = input.target_language as SeedAudioTargetLanguage;
  if (!SEED_AUDIO_TARGET_LANGUAGES.includes(targetLanguage)) {
    return { error: "Choose one of the 30 supported target languages." };
  }

  const dialogueEnhancement = (input.dialogue_enhancement ?? "off") as SeedAudioDialogueEnhancement;
  if (!SEED_AUDIO_DIALOGUE_ENHANCEMENTS.includes(dialogueEnhancement)) {
    return { error: "Choose a valid dialogue enhancement level." };
  }

  const outputFormat = (input.output_format ?? "mp3") as SeedAudioOutputFormat;
  if (!SEED_AUDIO_OUTPUT_FORMATS.includes(outputFormat)) {
    return { error: "Choose a valid output audio format." };
  }

  const requestedRate = input.sample_rate === undefined ? defaultSampleRateForFormat(outputFormat) : Number(input.sample_rate);
  if (!SEED_AUDIO_SAMPLE_RATES.includes(requestedRate as SeedAudioSampleRate)) {
    return { error: "Choose a supported audio sample rate." };
  }
  if (outputFormat === "ogg_opus" && requestedRate !== 48000) {
    return { error: "OGG Opus output only supports a 48,000 Hz sample rate." };
  }

  let subtitleUrl: string | undefined;
  if (input.subtitle_url !== undefined && input.subtitle_url !== null && String(input.subtitle_url).trim() !== "") {
    if (typeof input.subtitle_url !== "string" || !isSafeHttpsUrl(input.subtitle_url.trim())) {
      return { error: "Subtitle file URL must be a valid HTTPS URL." };
    }
    subtitleUrl = input.subtitle_url.trim();
  }

  let glossaries: SeedAudioGlossaryEntry[] | undefined;
  if (input.glossaries !== undefined && input.glossaries !== null) {
    if (!Array.isArray(input.glossaries)) {
      return { error: "Glossary entries must be a list of source and target pairs." };
    }
    const cleaned: SeedAudioGlossaryEntry[] = [];
    for (const raw of input.glossaries) {
      if (!raw || typeof raw !== "object") return { error: "Each glossary item needs both source and target terms." };
      const entry = raw as Record<string, unknown>;
      const source = typeof entry.source === "string" ? entry.source.trim() : "";
      const target = typeof entry.target === "string" ? entry.target.trim() : "";
      if (!source && !target) continue;
      if (!source || !target) return { error: "Fill in both source and target text for each glossary term." };
      if (source.length > 120 || target.length > 120) {
        return { error: "Keep each glossary term within 120 characters." };
      }
      cleaned.push({ source, target });
    }
    if (cleaned.length > SEED_AUDIO_MAX_GLOSSARIES) {
      return { error: `Use up to ${SEED_AUDIO_MAX_GLOSSARIES} glossary terms per translation.` };
    }
    if (cleaned.length > 0) glossaries = cleaned;
  }

  if (subtitleUrl && glossaries?.length) {
    return { error: "Custom SRT subtitles cannot be combined with a glossary. Use either subtitles or glossary terms." };
  }

  return {
    options: {
      target_language: targetLanguage,
      ...(subtitleUrl ? { subtitle_url: subtitleUrl } : {}),
      ...(glossaries?.length ? { glossaries } : {}),
      dialogue_enhancement: dialogueEnhancement,
      output_format: outputFormat,
      sample_rate: requestedRate as SeedAudioSampleRate
    }
  };
}

export function buildSeedAudioTranslationInput(videoUrl: string, options: SeedAudioTranslationOptions) {
  return {
    video_url: videoUrl,
    target_language: options.target_language,
    ...(options.subtitle_url ? { subtitle_url: options.subtitle_url } : {}),
    ...(options.glossaries?.length ? { glossaries: options.glossaries } : {}),
    dialogue_enhancement: options.dialogue_enhancement,
    output_format: options.output_format,
    sample_rate: options.sample_rate,
    enable_safety_checker: true
  };
}

function parseSrtTimestampSeconds(value: string): number | null {
  const match = /^(\d{2}):(\d{2}):(\d{2})[,.](\d{3})$/.exec(value.trim());
  if (!match) return null;
  const [, h, m, s, ms] = match;
  return Number(h) * 3600 + Number(m) * 60 + Number(s) + Number(ms) / 1000;
}

/** Validate a UTF-8 SRT subtitle file before upload so users catch >15s segments immediately. */
export function validateSrtSubtitleText(content: string): { ok: true; cueCount: number } | { ok: false; error: string } {
  const normalized = content.replace(/^\uFEFF/, "").trim();
  if (!normalized) return { ok: false, error: "The SRT subtitle file is empty." };
  const blocks = normalized.split(/\r?\n\r?\n+/);
  let cueCount = 0;
  for (const block of blocks) {
    const lines = block.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
    const timeLine = lines.find((line) => line.includes("-->"));
    if (!timeLine) continue;
    const [startRaw, endRaw] = timeLine.split("-->").map((part) => part.trim().split(/\s+/)[0] || "");
    const start = parseSrtTimestampSeconds(startRaw);
    const end = parseSrtTimestampSeconds(endRaw);
    if (start === null || end === null || end <= start) {
      return { ok: false, error: `Invalid SRT timestamp: "${timeLine}".` };
    }
    if (end - start > SEED_AUDIO_MAX_SUBTITLE_SEGMENT_SECONDS + 1e-6) {
      return {
        ok: false,
        error: `Subtitle cue "${timeLine}" is ${(end - start).toFixed(1)}s long. Each SRT segment must be 15 seconds or shorter.`
      };
    }
    cueCount += 1;
  }
  if (cueCount === 0) {
    return { ok: false, error: "No valid SRT subtitle timestamps were found in this file." };
  }
  return { ok: true, cueCount };
}

function pickUrl(value: unknown): string | null {
  if (typeof value === "string" && /^https?:\/\//i.test(value)) return value;
  if (value && typeof value === "object") {
    const url = (value as Record<string, unknown>).url;
    if (typeof url === "string" && /^https?:\/\//i.test(url)) return url;
  }
  return null;
}

export function extractSeedAudioOutputs(rawResult: unknown, fallbackVideoUrl?: string | null): SeedAudioTranslationOutputs {
  const data = rawResult && typeof rawResult === "object" ? (rawResult as Record<string, unknown>) : {};
  return {
    videoUrl: pickUrl(data.video) || (fallbackVideoUrl && /^https?:\/\//i.test(fallbackVideoUrl) ? fallbackVideoUrl : null),
    audioUrl: pickUrl(data.audio),
    subtitlesUrl: pickUrl(data.subtitles),
    sourceSubtitlesUrl: pickUrl(data.source_subtitles)
  };
}
