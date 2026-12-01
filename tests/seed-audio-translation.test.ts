import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { test } from "node:test";
import {
  SEED_AUDIO_TARGET_LANGUAGES,
  SEED_AUDIO_TARGET_LANGUAGE_OPTIONS,
  SEED_AUDIO_TRANSLATION_PROVIDER,
  buildSeedAudioTranslationInput,
  extractSeedAudioOutputs,
  parseSeedAudioTranslationOptions,
  seedAudioTranslationQuote,
  validateSrtSubtitleText
} from "../src/lib/seed-audio-translation";
import { isSeedModelProvider, seedModelCreditsFromCostUsd } from "../src/lib/seed-model-pricing";
import { studioMediaUrl } from "../src/lib/r2-studio-media";
import { verifySeedAudioVideoSource } from "../src/lib/topaz-video-inspection";

test("Seed Audio 1.5 exposes all 30 unique target languages and registers as a Seed model", () => {
  assert.equal(SEED_AUDIO_TARGET_LANGUAGES.length, 30);
  assert.equal(new Set(SEED_AUDIO_TARGET_LANGUAGES).size, 30);
  assert.equal(SEED_AUDIO_TARGET_LANGUAGE_OPTIONS.length, 30);
  assert.equal(isSeedModelProvider(SEED_AUDIO_TRANSLATION_PROVIDER), true);
  for (const required of ["zh", "en", "ja", "ko", "es-ES", "es-MX", "pt-BR", "pt-PT", "ar", "hi"]) {
    assert.ok((SEED_AUDIO_TARGET_LANGUAGES as readonly string[]).includes(required), `missing ${required}`);
  }
});

test("Seed Audio 1.5 quotes $0.90/min within 4-360 seconds using Seed pricing", () => {
  assert.equal(seedAudioTranslationQuote(3.9), null);
  assert.equal(seedAudioTranslationQuote(361), null);
  const oneMin = seedAudioTranslationQuote(60);
  assert.ok(oneMin);
  assert.equal(oneMin.costUsd, 0.9);
  assert.equal(oneMin.credits, seedModelCreditsFromCostUsd(0.9));

  const halfMin = seedAudioTranslationQuote(30);
  assert.ok(halfMin);
  assert.equal(halfMin.costUsd, 0.45);
  assert.equal(halfMin.credits, seedModelCreditsFromCostUsd(0.45));
});

test("Seed Audio 1.5 validates options, ogg_opus 48kHz rule, and glossary/SRT exclusivity", () => {
  const minimal = parseSeedAudioTranslationOptions({ target_language: "es-ES" });
  assert.ok(minimal.options);
  assert.deepEqual(buildSeedAudioTranslationInput("https://media.test/clip.mp4", minimal.options), {
    video_url: "https://media.test/clip.mp4",
    target_language: "es-ES",
    dialogue_enhancement: "off",
    output_format: "mp3",
    sample_rate: 44100,
    enable_safety_checker: true
  });

  const opusDefault = parseSeedAudioTranslationOptions({ target_language: "ja", output_format: "ogg_opus" });
  assert.equal(opusDefault.options?.sample_rate, 48000);

  const opusInvalid = parseSeedAudioTranslationOptions({
    target_language: "ja",
    output_format: "ogg_opus",
    sample_rate: 44100
  });
  assert.ok(opusInvalid.error);

  const bothConflict = parseSeedAudioTranslationOptions({
    target_language: "fr",
    subtitle_url: "https://media.test/sub.srt",
    glossaries: [{ source: "DreamFace", target: "DreamFace" }]
  });
  assert.ok(bothConflict.error);

  const glossaryOk = parseSeedAudioTranslationOptions({
    target_language: "de",
    dialogue_enhancement: "medium",
    output_format: "wav",
    sample_rate: 48000,
    glossaries: [{ source: "DreamFace", target: "DreamFace" }]
  });
  assert.ok(glossaryOk.options);
  assert.deepEqual(glossaryOk.options.glossaries, [{ source: "DreamFace", target: "DreamFace" }]);
});

test("validateSrtSubtitleText enforces UTF-8 SRT timestamps and the 15-second cue limit", () => {
  const valid = `1
00:00:00,000 --> 00:00:04,500
Hello world!

2
00:00:05,000 --> 00:00:19,500
Second line within 15 seconds.
`;
  const ok = validateSrtSubtitleText(valid);
  assert.equal(ok.ok, true);
  if (ok.ok) assert.equal(ok.cueCount, 2);

  const tooLong = `1
00:00:00,000 --> 00:00:16,000
This cue exceeds 15 seconds.
`;
  const rejected = validateSrtSubtitleText(tooLong);
  assert.equal(rejected.ok, false);
});

test("verifySeedAudioVideoSource validates signed MP4/MOV metadata and rejects tampering", (t) => {
  const prior = process.env.AUTH_SESSION_SECRET;
  process.env.AUTH_SESSION_SECRET = "seed-audio-test-secret";
  t.after(() => {
    if (prior === undefined) delete process.env.AUTH_SESSION_SECRET;
    else process.env.AUTH_SESSION_SECRET = prior;
  });

  const key = "01234567-89ab-4cde-8f01-23456789abcd-4096-0123456789abcdef0123456789abcdef.mp4";
  const url = studioMediaUrl(key);
  const expires = Date.now() + 60_000;
  const sig = createHmac("sha256", "seed-audio-test-secret")
    .update(JSON.stringify(["seed-audio-video-metadata", "alice", key, expires, 1280, 720, 45, 30]))
    .digest("hex");
  const proof = `${expires}.${sig}`;

  const verified = verifySeedAudioVideoSource("alice", url, { width: 1280, height: 720, duration: 45, fps: 30, proof });
  assert.equal(verified.duration, 45);
  assert.equal(verified.fps, 30);

  assert.throws(() =>
    verifySeedAudioVideoSource("alice", url, { width: 1280, height: 720, duration: 20, fps: 30, proof })
  );
  assert.throws(() =>
    verifySeedAudioVideoSource("bob", url, { width: 1280, height: 720, duration: 45, fps: 30, proof })
  );
  assert.throws(() =>
    verifySeedAudioVideoSource("alice", studioMediaUrl(key.replace(".mp4", ".webm")), {
      width: 1280,
      height: 720,
      duration: 45,
      fps: 30,
      proof
    })
  );
});

test("extractSeedAudioOutputs reads dubbed video, audio, target SRT and source SRT URLs", () => {
  const outputs = extractSeedAudioOutputs({
    video: { url: "https://fal.media/dubbed.mp4" },
    audio: { url: "https://fal.media/dubbed.mp3" },
    subtitles: { url: "https://fal.media/target.srt" },
    source_subtitles: { url: "https://fal.media/source.srt" }
  });
  assert.deepEqual(outputs, {
    videoUrl: "https://fal.media/dubbed.mp4",
    audioUrl: "https://fal.media/dubbed.mp3",
    subtitlesUrl: "https://fal.media/target.srt",
    sourceSubtitlesUrl: "https://fal.media/source.srt"
  });
});
