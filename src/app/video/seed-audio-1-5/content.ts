import {
  SEED_AUDIO_TARGET_LANGUAGE_OPTIONS,
  seedAudioTranslationQuote
} from "../../../lib/seed-audio-translation";

export const PAGE_PATH = "/video/seed-audio-1-5";
export const STUDIO_TRANSLATOR_HREF = "/studio?view=apps&app=video-translation";
export const PAGE_TITLE = "Seed Audio 1.5 — AI Video Translation & Dubbing in 30 Languages | DreamFace";
export const PAGE_DESCRIPTION =
  "Translate and dub Chinese or English videos into 30 languages with ByteDance Seed Audio 1.5 on DreamFace. Preserve original speaker voice and timing, export dubbed video, separate audio track, and source & target SRT subtitles.";
export const RELEASED_AT = "2026-11-30";
export const UPDATED_AT = "2026-12-01";
export const SEED_BLOG_URL =
  "https://seed.bytedance.com/en/blog/introducing-seed-audio-1-5-audio-creation-for-professional-production";
export const FAL_LANDING_URL = "https://fal.ai/seed-audio-1.5";
export const FAL_MODEL_URL = "https://fal.ai/models/bytedance/seed-audio-1.5/video-translation";
export const SOCIAL_IMAGE_URL = "https://dreamface.io/images/home-hero-poster.webp";

export const creditExamples = [
  { seconds: 30, label: "30-second clip", quote: seedAudioTranslationQuote(30)! },
  { seconds: 60, label: "1-minute video", quote: seedAudioTranslationQuote(60)! },
  { seconds: 180, label: "3-minute video", quote: seedAudioTranslationQuote(180)! }
] as const;

export const languageHighlights = SEED_AUDIO_TARGET_LANGUAGE_OPTIONS;

export const specs: readonly [string, string][] = [
  ["Model & endpoint", "ByteDance Seed Audio 1.5 Video Translation (bytedance/seed-audio-1.5/video-translation via fal)"],
  ["Source speech", "Chinese or English speech inside an uploaded MP4 or MOV video"],
  ["Target languages", "30 languages & regional variants (including es-ES / es-MX and pt-BR / pt-PT)"],
  ["Supported video input", "MP4 or MOV · 4 to 360 seconds (up to 6 minutes) · 12–60 fps · up to 200 MB"],
  ["Voice & timing preservation", "Retains original speaker voice timbre and aligns dubbed pacing to the picture"],
  ["Outputs returned", "Dubbed video (MP4), separate dubbed audio track, target-language SRT, and source-language SRT"],
  ["Glossary term locking", "Optional source → target pairs to keep brand names and product terms consistent (mutually exclusive with custom SRT)"],
  ["Custom target SRT", "Optional UTF-8 .srt upload in the target language to bypass machine translation (each cue ≤ 15 seconds)"],
  ["Dialogue enhancement", "Configurable voice clarity filter: off (default), low, medium, or high"],
  ["Audio track formats", "MP3 (default), WAV, PCM, or OGG Opus · 8–48 kHz sample rates (48 kHz for OGG Opus)"],
  ["DreamFace billing", `Duration-verified before generation ($0.90/min supplier rate · ${creditExamples[1].quote.credits} credits per minute)`]
];

export const faqs: readonly [string, string][] = [
  [
    "What is ByteDance Seed Audio 1.5?",
    "Seed Audio 1.5 is ByteDance Seed's next-generation multimodal audio creation model announced on November 30, 2026 for professional film, advertising, podcast, audiobook, and video localization workflows. It adds video-referenced audio creation, 30-language video translation and dubbing, multi-track stem separation, and up to 6 minutes per generation."
  ],
  [
    "Which Seed Audio 1.5 capability is live in DreamFace Studio right now?",
    "DreamFace Studio Apps now connects directly to Seed Audio 1.5 Video Translation (?view=apps&app=video-translation). Upload any 4s–6m MP4 or MOV clip with Chinese or English speech, pick from 30 target languages, and download the dubbed video, standalone audio track, and both source & target SRT subtitle files."
  ],
  [
    "Does Seed Audio 1.5 keep the original speaker's voice?",
    "Yes. Seed Audio 1.5 preserves the speaker's voice characteristics and matches the original cadence and timing so the localized dialogue fits naturally onto the video without manual re-timing."
  ],
  [
    "How do glossaries and custom SRT subtitles work?",
    "If you want machine translation to keep brand names, product names, or specific terms intact, add glossary pairs under Optional Settings. If you already have an approved translation, upload a UTF-8 .srt file (with each subtitle segment at most 15 seconds) to skip machine translation and dub directly from your script. Glossaries and custom SRT are mutually exclusive."
  ],
  [
    "How is Video Translation billed in DreamFace?",
    `DreamFace inspects your uploaded video's exact duration on the server before starting so you always see the exact credit cost up front. Based on fal's $0.90/minute rate, a 30-second video costs ${creditExamples[0].quote.credits} credits and a 1-minute video costs ${creditExamples[1].quote.credits} credits. Failed tasks are automatically reconciled and refunded.`
  ],
  [
    "What files do I get after a translation finishes?",
    "Every completed Seed Audio 1.5 translation returns the dubbed video, a separate dubbed audio track in your chosen format (MP3, WAV, PCM, or OGG Opus), plus downloadable target-language and source-language SRT subtitle files when available."
  ]
];
