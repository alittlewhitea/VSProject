import assert from "node:assert/strict";
import { test } from "node:test";
import {
  MUSE_VIDEO_2_PROVIDER,
  MUSE_VIDEO_2_PROMOTION_END,
  buildMuseVideo2Input,
  isMuseVideo2EntryTier,
  isMuseVideo2Promotion,
  museVideo2CostUsd,
  museVideo2Endpoint,
  museVideo2Error,
  prepareMuseVideo2ReferencePrompt
} from "../src/lib/muse-video";
import { creditsFromFalUsd, estimateGenerationCostUsd, estimateGenerationCredits } from "../src/lib/model-pricing";
import { seedModelCreditsFromCostUsd } from "../src/lib/seed-model-pricing";
import { normalizeBillableRequest } from "../src/lib/generation-billing-normalize";
import { videoSupportsEndFrame } from "../src/lib/video-keyframes";
import { HAPPY_WAN_PROVIDER, isHappyWanPromotion } from "../src/lib/happy-wan";
import { WORKFLOW_META, lastModelStorageKey, providerForWorkflow, recommendedProviderForWorkflow } from "../src/features/studio/studio-workspace-config";
import {
  VIDEO_MODEL_CONFIGS,
  VIDEO_PROVIDERS_BY_WORKFLOW,
  videoModelDefaultDuration,
  videoModelDefaultGenerateAudio,
  videoModelDefaultResolution
} from "../src/features/studio/video-models";

const PROMO_TIME = Date.parse("2026-12-23T12:00:00Z");
const POST_PROMO_TIME = Date.parse("2027-01-02T00:00:00Z");

const IMG_1 = "https://example.invalid/character.png";
const IMG_2 = "https://example.invalid/cafe.png";
const AUD_1 = "https://example.invalid/voice.mp3";
const VID_1 = "https://example.invalid/clip.mp4";

test("Muse Video 2 endpoints, defaults, and workflow availability", () => {
  assert.equal(museVideo2Endpoint("text-to-video"), "meta/muse-video-2/text-to-video");
  assert.equal(museVideo2Endpoint("image-to-video"), "meta/muse-video-2/image-to-video");
  assert.equal(museVideo2Endpoint("reference-to-video"), "meta/muse-video-2/reference-to-video");

  assert.ok(VIDEO_MODEL_CONFIGS[MUSE_VIDEO_2_PROVIDER]);
  assert.equal(videoModelDefaultResolution(MUSE_VIDEO_2_PROVIDER), "720p");
  assert.equal(videoModelDefaultDuration(MUSE_VIDEO_2_PROVIDER), "4s");
  assert.equal(videoModelDefaultGenerateAudio(MUSE_VIDEO_2_PROVIDER), true);
  assert.equal(videoSupportsEndFrame(MUSE_VIDEO_2_PROVIDER), false);
  assert.equal(VIDEO_MODEL_CONFIGS[MUSE_VIDEO_2_PROVIDER].durations.length, 27);
  assert.equal(VIDEO_MODEL_CONFIGS[MUSE_VIDEO_2_PROVIDER].durations[0], "4s");
  assert.equal(VIDEO_MODEL_CONFIGS[MUSE_VIDEO_2_PROVIDER].durations.at(-1), "30s");

  for (const workflow of ["text-to-video", "image-to-video", "reference-to-video"] as const) {
    assert.ok(VIDEO_PROVIDERS_BY_WORKFLOW[workflow].includes(MUSE_VIDEO_2_PROVIDER));
    assert.equal(VIDEO_PROVIDERS_BY_WORKFLOW[workflow][0], MUSE_VIDEO_2_PROVIDER);
    assert.equal(WORKFLOW_META[workflow].recommendedProvider, MUSE_VIDEO_2_PROVIDER);
    assert.equal(recommendedProviderForWorkflow(workflow, PROMO_TIME), MUSE_VIDEO_2_PROVIDER);
    assert.equal(providerForWorkflow(workflow, null, PROMO_TIME), MUSE_VIDEO_2_PROVIDER);
  }

  // Once Muse Video 2's 50% promo ends (Jan 2, 2027 00:00 UTC), default video
  // workflows automatically switch to Grok (T2V/I2V) and Happy Wan (Ref2V)
  // while Happy Wan's 50% promo banner remains active through Jan 14.
  assert.equal(recommendedProviderForWorkflow("text-to-video", POST_PROMO_TIME), "grok-video");
  assert.equal(recommendedProviderForWorkflow("image-to-video", POST_PROMO_TIME), "grok-video");
  assert.equal(providerForWorkflow("text-to-video", null, POST_PROMO_TIME), "grok-video");
  assert.equal(providerForWorkflow("image-to-video", null, POST_PROMO_TIME), "grok-video");
  assert.equal(recommendedProviderForWorkflow("reference-to-video", POST_PROMO_TIME), HAPPY_WAN_PROVIDER);
  assert.equal(providerForWorkflow("reference-to-video", null, POST_PROMO_TIME), HAPPY_WAN_PROVIDER);
  assert.equal(lastModelStorageKey("text-to-video", POST_PROMO_TIME).endsWith(":v3"), true);
  assert.equal(isHappyWanPromotion(POST_PROMO_TIME), true);
});

test("Muse Video 2 pricing: 50% OFF through Jan 1, break-even at 720p 4s, and standard margin for 5s-30s", () => {
  assert.equal(isMuseVideo2Promotion(PROMO_TIME), true);
  assert.equal(isMuseVideo2Promotion(MUSE_VIDEO_2_PROMOTION_END - 1), true);
  assert.equal(isMuseVideo2Promotion(POST_PROMO_TIME), false);

  assert.equal(isMuseVideo2EntryTier({ resolution: "720p", duration: "4s" }), true);
  assert.equal(isMuseVideo2EntryTier({ resolution: "720p", duration: "5s" }), false);
  assert.equal(isMuseVideo2EntryTier({ resolution: "720p", duration: "10s" }), false);

  // During 50% OFF promo ($0.04/s): 4s = $0.16 -> 24 credits break-even
  assert.equal(museVideo2CostUsd({ duration: "4s", pricingTime: PROMO_TIME }), 0.16);
  assert.equal(museVideo2CostUsd({ duration: "5s", pricingTime: PROMO_TIME }), 0.20);
  assert.equal(museVideo2CostUsd({ duration: "10s", pricingTime: PROMO_TIME }), 0.40);
  assert.equal(museVideo2CostUsd({ duration: "30s", pricingTime: PROMO_TIME }), 1.20);

  const promoCredits4s = estimateGenerationCredits({
    mode: "video",
    provider: MUSE_VIDEO_2_PROVIDER,
    duration: "4s",
    resolution: "720p",
    pricingTime: PROMO_TIME
  });
  assert.equal(promoCredits4s, creditsFromFalUsd(0.16, 1, 1));
  assert.equal(promoCredits4s, 24);

  for (const [duration, cost] of [
    ["5s", 0.20],
    ["10s", 0.40],
    ["30s", 1.20]
  ] as const) {
    assert.equal(
      estimateGenerationCostUsd({ mode: "video", provider: MUSE_VIDEO_2_PROVIDER, duration, resolution: "720p", pricingTime: PROMO_TIME }),
      cost
    );
    const credits = estimateGenerationCredits({
      mode: "video",
      provider: MUSE_VIDEO_2_PROVIDER,
      duration,
      resolution: "720p",
      pricingTime: PROMO_TIME
    });
    assert.equal(credits, seedModelCreditsFromCostUsd(cost));
    assert.ok(credits > creditsFromFalUsd(cost, 1, 1));
  }

  // After Jan 1, 2027 UTC ($0.08/s list): 4s = $0.32 -> 48 credits break-even
  assert.equal(museVideo2CostUsd({ duration: "4s", pricingTime: POST_PROMO_TIME }), 0.32);
  assert.equal(museVideo2CostUsd({ duration: "5s", pricingTime: POST_PROMO_TIME }), 0.40);
  assert.equal(museVideo2CostUsd({ duration: "10s", pricingTime: POST_PROMO_TIME }), 0.80);
  assert.equal(museVideo2CostUsd({ duration: "30s", pricingTime: POST_PROMO_TIME }), 2.40);

  const listCredits4s = estimateGenerationCredits({
    mode: "video",
    provider: MUSE_VIDEO_2_PROVIDER,
    duration: "4s",
    resolution: "720p",
    pricingTime: POST_PROMO_TIME
  });
  assert.equal(listCredits4s, creditsFromFalUsd(0.32, 1, 1));
  assert.equal(listCredits4s, 48);

  for (const [duration, cost] of [
    ["5s", 0.40],
    ["10s", 0.80],
    ["30s", 2.40]
  ] as const) {
    assert.equal(
      estimateGenerationCostUsd({ mode: "video", provider: MUSE_VIDEO_2_PROVIDER, duration, resolution: "720p", pricingTime: POST_PROMO_TIME }),
      cost
    );
    const credits = estimateGenerationCredits({
      mode: "video",
      provider: MUSE_VIDEO_2_PROVIDER,
      duration,
      resolution: "720p",
      pricingTime: POST_PROMO_TIME
    });
    assert.equal(credits, seedModelCreditsFromCostUsd(cost));
    assert.ok(credits > creditsFromFalUsd(cost, 1, 1));
  }

  // Billing normalization clamps invalid durations/resolutions safely
  const norm = normalizeBillableRequest({
    mode: "video",
    provider: MUSE_VIDEO_2_PROVIDER,
    duration: "99s",
    ratio: "16:9",
    resolution: "1080p"
  });
  assert.equal(norm.duration, "4s");
  assert.equal(norm.resolution, "720p");
});

test("Muse Video 2 payload shapes and validation across all 3 endpoints", () => {
  // T2V
  const t2v = buildMuseVideo2Input(
    { mode: "video", videoWorkflow: "text-to-video", duration: "4s", ratio: "16:9", resolution: "720p" },
    "A red apple rolls slowly across a sunlit wooden table"
  );
  assert.deepEqual(t2v, {
    prompt: "A red apple rolls slowly across a sunlit wooden table",
    duration: 4,
    resolution: "720p",
    aspect_ratio: "16:9"
  });

  // I2V with source ratio omits aspect_ratio
  const i2vSource = buildMuseVideo2Input(
    { mode: "video", videoWorkflow: "image-to-video", duration: "5s", ratio: "source", resolution: "720p", imageUrls: [IMG_1] },
    "The person in the painting turns their head and smiles"
  );
  assert.deepEqual(i2vSource, {
    prompt: "The person in the painting turns their head and smiles",
    image_url: IMG_1,
    duration: 5,
    resolution: "720p"
  });

  // I2V with explicit ratio includes aspect_ratio
  const i2vRatio = buildMuseVideo2Input(
    { mode: "video", videoWorkflow: "image-to-video", duration: "8s", ratio: "9:16", resolution: "720p", imageUrls: [IMG_1] },
    "Slow zoom in"
  );
  assert.equal(i2vRatio.aspect_ratio, "9:16");

  // R2V keeps @Image1/@Audio1 tags
  const prepared = prepareMuseVideo2ReferencePrompt(
    "The man from @Image1 walks into the café from @Image2 while @Audio1 plays",
    [IMG_1, IMG_2],
    [AUD_1]
  );
  assert.equal(prepared.missing, false);
  assert.equal(prepared.prompt, "The man from @Image1 walks into the café from @Image2 while @Audio1 plays");

  const r2v = buildMuseVideo2Input(
    {
      mode: "video",
      videoWorkflow: "reference-to-video",
      duration: "10s",
      ratio: "21:9",
      resolution: "720p",
      imageUrls: [IMG_1, IMG_2],
      audioUrls: [AUD_1]
    },
    "The man from @Image1 walks into the café from @Image2 while @Audio1 plays"
  );
  assert.deepEqual(r2v, {
    prompt: "The man from @Image1 walks into the café from @Image2 while @Audio1 plays",
    duration: 10,
    resolution: "720p",
    aspect_ratio: "21:9",
    reference_image_urls: [IMG_1, IMG_2],
    reference_audio_urls: [AUD_1]
  });

  // Validation guards
  assert.equal(
    museVideo2Error({ mode: "video", videoWorkflow: "text-to-video", prompt: "Hi", duration: "4s", ratio: "16:9", resolution: "720p" }),
    null
  );
  assert.ok(museVideo2Error({ mode: "video", videoWorkflow: "text-to-video", prompt: "", duration: "4s", ratio: "16:9" }));
  assert.ok(museVideo2Error({ mode: "video", videoWorkflow: "text-to-video", prompt: "Hi", duration: "3s", ratio: "16:9" }));
  assert.ok(museVideo2Error({ mode: "video", videoWorkflow: "text-to-video", prompt: "Hi", duration: "31s", ratio: "16:9" }));
  assert.ok(museVideo2Error({ mode: "video", videoWorkflow: "text-to-video", prompt: "Hi", duration: "4s", ratio: "16:9", resolution: "1080p" }));
  assert.ok(museVideo2Error({ mode: "video", videoWorkflow: "image-to-video", prompt: "Go", duration: "4s", ratio: "source", imageUrls: [] }));
  assert.ok(museVideo2Error({ mode: "video", videoWorkflow: "image-to-video", prompt: "Go", duration: "4s", ratio: "source", imageUrls: [IMG_1, IMG_2] }));
  assert.ok(museVideo2Error({ mode: "video", videoWorkflow: "reference-to-video", prompt: "Go", duration: "4s", ratio: "16:9", videoUrls: [VID_1] }));
  assert.ok(museVideo2Error({ mode: "video", videoWorkflow: "reference-to-video", prompt: "@Image3 missing", duration: "4s", ratio: "16:9", imageUrls: [IMG_1, IMG_2] }));
  assert.ok(
    museVideo2Error({
      mode: "video",
      videoWorkflow: "reference-to-video",
      prompt: "Too many",
      duration: "4s",
      ratio: "16:9",
      imageUrls: Array.from({ length: 21 }, () => IMG_1)
    })
  );
  assert.ok(
    museVideo2Error({
      mode: "video",
      videoWorkflow: "reference-to-video",
      prompt: "Too many audios",
      duration: "4s",
      ratio: "16:9",
      audioUrls: Array.from({ length: 6 }, () => AUD_1)
    })
  );
});
