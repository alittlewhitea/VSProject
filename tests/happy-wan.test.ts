import assert from "node:assert/strict";
import { test } from "node:test";
import {
  HAPPY_WAN_PROVIDER,
  HAPPY_WAN_PROMOTION_END,
  buildHappyWanInput,
  happyWanCostUsd,
  happyWanEndpoint,
  happyWanError,
  isHappyWanEntryTier,
  isHappyWanPromotion,
  prepareHappyWanReferencePrompt
} from "../src/lib/happy-wan";
import { creditsFromFalUsd, estimateGenerationCostUsd, estimateGenerationCredits } from "../src/lib/model-pricing";
import { seedModelCreditsFromCostUsd } from "../src/lib/seed-model-pricing";
import { videoSupportsEndFrame } from "../src/lib/video-keyframes";
import {
  VIDEO_MODEL_CONFIGS,
  VIDEO_PROVIDERS_BY_WORKFLOW,
  videoModelDefaultDuration,
  videoModelDefaultGenerateAudio,
  videoModelDefaultResolution
} from "../src/features/studio/video-models";

import { WORKFLOW_META } from "../src/features/studio/studio-workspace-config";

const PROMO_TIME = Date.parse("2027-01-14T12:00:00Z");
const POST_PROMO_TIME = Date.parse("2027-01-15T00:00:00Z");
const IMG_1 = "https://example.invalid/frame1.png";
const IMG_2 = "https://example.invalid/frame2.png";
const VID_1 = "https://example.invalid/clip1.mp4";
const AUD_1 = "https://example.invalid/voice1.wav";

test("Happy Wan studio defaults, endpoints, and keyframes", () => {
  assert.equal(happyWanEndpoint("text-to-video"), "alibaba/happy-wan/text-to-video");
  assert.equal(happyWanEndpoint("image-to-video"), "alibaba/happy-wan/image-to-video");
  assert.equal(happyWanEndpoint("reference-to-video"), "alibaba/happy-wan/reference-to-video");

  assert.ok(VIDEO_MODEL_CONFIGS[HAPPY_WAN_PROVIDER]);
  assert.equal(videoModelDefaultResolution(HAPPY_WAN_PROVIDER), "480p");
  assert.equal(videoModelDefaultDuration(HAPPY_WAN_PROVIDER), "4s");
  assert.equal(videoModelDefaultGenerateAudio(HAPPY_WAN_PROVIDER), true);
  assert.equal(videoSupportsEndFrame(HAPPY_WAN_PROVIDER), true);
  assert.equal(VIDEO_MODEL_CONFIGS[HAPPY_WAN_PROVIDER].durations.length, 44);
  assert.equal(VIDEO_MODEL_CONFIGS[HAPPY_WAN_PROVIDER].durations[0], "2s");
  assert.equal(VIDEO_MODEL_CONFIGS[HAPPY_WAN_PROVIDER].durations.at(-1), "45s");
  assert.ok(VIDEO_MODEL_CONFIGS[HAPPY_WAN_PROVIDER].durations.includes("17s"));

  for (const workflow of ["text-to-video", "image-to-video", "reference-to-video"] as const) {
    assert.ok(VIDEO_PROVIDERS_BY_WORKFLOW[workflow].includes(HAPPY_WAN_PROVIDER));
    assert.equal(VIDEO_PROVIDERS_BY_WORKFLOW[workflow][0], HAPPY_WAN_PROVIDER);
    assert.equal(WORKFLOW_META[workflow].recommendedProvider, HAPPY_WAN_PROVIDER);
  }
});

test("Happy Wan 50% OFF promotion cutoff and tiered margin pricing", () => {
  assert.equal(isHappyWanPromotion(PROMO_TIME), true);
  assert.equal(isHappyWanPromotion(HAPPY_WAN_PROMOTION_END - 1), true);
  assert.equal(isHappyWanPromotion(POST_PROMO_TIME), false);

  // Entry breakeven tier: 480p 4s and 480p 5s without reference videos
  assert.equal(isHappyWanEntryTier({ resolution: "480p", duration: "4s" }), true);
  assert.equal(isHappyWanEntryTier({ resolution: "480p", duration: "5s" }), true);
  assert.equal(isHappyWanEntryTier({ resolution: "480p", duration: "6s" }), false);
  assert.equal(isHappyWanEntryTier({ resolution: "480p", duration: "15s" }), false);
  assert.equal(isHappyWanEntryTier({ resolution: "480p", duration: "30s" }), false);
  assert.equal(isHappyWanEntryTier({ resolution: "720p", duration: "4s" }), false);
  assert.equal(isHappyWanEntryTier({ resolution: "1080p", duration: "4s" }), false);
  assert.equal(
    isHappyWanEntryTier({ resolution: "480p", duration: "4s", videoWorkflow: "reference-to-video", referenceVideoCount: 1 }),
    false
  );

  // During 50% promo: 480p = $0.025/s, 720p = $0.05/s, 1080p = $0.10/s
  const promo480_4s = estimateGenerationCredits({
    mode: "video",
    provider: HAPPY_WAN_PROVIDER,
    duration: "4s",
    resolution: "480p",
    pricingTime: PROMO_TIME
  });
  assert.equal(promo480_4s, creditsFromFalUsd(0.10, 1, 1));
  assert.equal(promo480_4s, 15);

  const promo480_5s = estimateGenerationCredits({
    mode: "video",
    provider: HAPPY_WAN_PROVIDER,
    duration: "5s",
    resolution: "480p",
    pricingTime: PROMO_TIME
  });
  assert.equal(promo480_5s, creditsFromFalUsd(0.125, 1, 1));
  assert.equal(promo480_5s, 19);

  // Longer 480p clips (15s, 30s) and higher resolutions (720p, 1080p) MUST use profitable margin tier
  const promo480_15s = estimateGenerationCredits({
    mode: "video",
    provider: HAPPY_WAN_PROVIDER,
    duration: "15s",
    resolution: "480p",
    pricingTime: PROMO_TIME
  });
  assert.equal(promo480_15s, seedModelCreditsFromCostUsd(0.375));
  assert.ok(promo480_15s > creditsFromFalUsd(0.375, 1, 1));

  const promo480_30s = estimateGenerationCredits({
    mode: "video",
    provider: HAPPY_WAN_PROVIDER,
    duration: "30s",
    resolution: "480p",
    pricingTime: PROMO_TIME
  });
  assert.equal(promo480_30s, seedModelCreditsFromCostUsd(0.75));

  const promo720_4s = estimateGenerationCredits({
    mode: "video",
    provider: HAPPY_WAN_PROVIDER,
    duration: "4s",
    resolution: "720p",
    pricingTime: PROMO_TIME
  });
  assert.equal(promo720_4s, seedModelCreditsFromCostUsd(0.20));

  // Reference video quotes output + 45s ceiling at profitable margin tier
  const promoRefVideo = estimateGenerationCredits({
    mode: "video",
    provider: HAPPY_WAN_PROVIDER,
    videoWorkflow: "reference-to-video",
    referenceVideoCount: 1,
    duration: "4s",
    resolution: "480p",
    pricingTime: PROMO_TIME
  });
  assert.equal(promoRefVideo, seedModelCreditsFromCostUsd(49 * 0.025));

  // After Jan 14, 2027 UTC promo ends: prices double automatically to list rates
  assert.equal(
    happyWanCostUsd({ resolution: "480p", duration: "4s", pricingTime: POST_PROMO_TIME }),
    0.20
  );
  assert.equal(
    estimateGenerationCostUsd({
      mode: "video",
      provider: HAPPY_WAN_PROVIDER,
      duration: "5s",
      resolution: "1080p",
      pricingTime: POST_PROMO_TIME
    }),
    1.0
  );
  const post480_4s = estimateGenerationCredits({
    mode: "video",
    provider: HAPPY_WAN_PROVIDER,
    duration: "4s",
    resolution: "480p",
    pricingTime: POST_PROMO_TIME
  });
  assert.equal(post480_4s, 30);
});

test("Happy Wan payload shapes and validation across all 3 endpoints", () => {
  // T2V
  const t2v = buildHappyWanInput(
    { mode: "video", videoWorkflow: "text-to-video", duration: "4s", ratio: "16:9", resolution: "480p", generateAudio: true },
    "A golden retriever playing on a sunny beach"
  );
  assert.deepEqual(t2v, {
    prompt: "A golden retriever playing on a sunny beach",
    resolution: "480p",
    aspect_ratio: "16:9",
    duration: 4,
    audio: true,
    enable_safety_checker: true
  });

  // I2V with start + end frame uses start_image_url & end_image_url (NOT image_url)
  const i2v = buildHappyWanInput(
    {
      mode: "video",
      videoWorkflow: "image-to-video",
      duration: "6s",
      ratio: "source",
      resolution: "720p",
      imageUrls: [IMG_1, IMG_2],
      generateAudio: false
    },
    "Smooth camera pan from start to end"
  );
  assert.equal(i2v.start_image_url, IMG_1);
  assert.equal(i2v.end_image_url, IMG_2);
  assert.equal("image_url" in i2v, false);
  assert.equal(i2v.aspect_ratio, "adaptive");
  assert.equal(i2v.audio, false);
  assert.equal(i2v.duration, 6);

  // R2V converts @Image1/@Video1/@Audio1 into Image 1/Video 1/Audio 1
  const prepared = prepareHappyWanReferencePrompt(
    "@Image1 walks through @Video1 while @Audio1 plays",
    [IMG_1],
    [VID_1],
    [AUD_1]
  );
  assert.equal(prepared.missing, false);
  assert.equal(prepared.prompt, "Image 1 walks through Video 1 while Audio 1 plays");

  const r2v = buildHappyWanInput(
    {
      mode: "video",
      videoWorkflow: "reference-to-video",
      duration: "10s",
      ratio: "9:16",
      resolution: "1080p",
      imageUrls: [IMG_1],
      videoUrls: [VID_1],
      audioUrls: [AUD_1]
    },
    "@Image1 walks through @Video1 while @Audio1 plays"
  );
  assert.equal(r2v.prompt, "Image 1 walks through Video 1 while Audio 1 plays");
  assert.deepEqual(r2v.reference_image_urls, [IMG_1]);
  assert.deepEqual(r2v.reference_video_urls, [VID_1]);
  assert.deepEqual(r2v.reference_audio_urls, [AUD_1]);

  // Validation guards
  assert.equal(happyWanError({ mode: "video", videoWorkflow: "text-to-video", prompt: "Hi", duration: "4s", ratio: "16:9", resolution: "480p" }), null);
  assert.ok(happyWanError({ mode: "video", videoWorkflow: "text-to-video", prompt: "", duration: "4s", ratio: "16:9" }));
  assert.ok(happyWanError({ mode: "video", videoWorkflow: "image-to-video", prompt: "Go", duration: "4s", ratio: "adaptive", imageUrls: [] }));
  assert.ok(happyWanError({ mode: "video", videoWorkflow: "image-to-video", prompt: "Go", duration: "4s", ratio: "adaptive", imageUrls: [IMG_1, IMG_2, IMG_1] }));
  assert.ok(happyWanError({ mode: "video", videoWorkflow: "text-to-video", prompt: "Go", duration: "46s", ratio: "16:9" }));
  assert.ok(happyWanError({ mode: "video", videoWorkflow: "text-to-video", prompt: "Go", duration: "1s", ratio: "16:9" }));
  assert.ok(happyWanError({ mode: "video", videoWorkflow: "reference-to-video", prompt: "@Image2 missing", duration: "4s", ratio: "adaptive", imageUrls: [IMG_1] }));
  assert.ok(happyWanError({ mode: "video", videoWorkflow: "reference-to-video", prompt: "Go", duration: "4s", ratio: "adaptive", videoUrls: ["http://127.0.0.1/private.mp4"] }));
});
