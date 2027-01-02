import assert from "node:assert/strict";
import { test } from "node:test";
import {
  KLING_45_DRAFT_TO_VIDEO_ENDPOINT,
  KLING_45_HOOK_CREDITS_480P,
  KLING_45_IMAGE_LIMIT,
  KLING_45_PROVIDER,
  buildKling45Input,
  extractKling45DraftMetadata,
  isKling45DraftConvertible,
  isKling45EntryTier,
  isKling45HookTier,
  isKling45PromptWithinBudget,
  kling45CostUsd,
  kling45Endpoint,
  kling45Error,
  prepareKling45ImageToVideoPrompt
} from "../src/lib/kling-45";
import { creditsFromFalUsd, estimateGenerationCostUsd, estimateGenerationCredits } from "../src/lib/model-pricing";
import { seedModelCreditsFromCostUsd } from "../src/lib/seed-model-pricing";
import { normalizeBillableRequest } from "../src/lib/generation-billing-normalize";
import { modelLogoForProvider } from "../src/lib/model-logos";
import { videoSupportsEndFrame } from "../src/lib/video-keyframes";
import {
  WORKFLOW_META,
  lastModelStorageKey,
  providerForWorkflow,
  recommendedProviderForWorkflow
} from "../src/features/studio/studio-workspace-config";
import {
  VIDEO_MODEL_CONFIGS,
  VIDEO_PROVIDERS_BY_WORKFLOW,
  videoModelDefaultDuration,
  videoModelDefaultResolution
} from "../src/features/studio/video-models";
import { ALL_KLING_45_DEMOS, DEMO_CDN } from "../src/app/video/kling-4-5/content";
import { getKling45PageCopy } from "../src/app/video/kling-4-5/i18n";
import { getKling45Faqs } from "../src/app/video/kling-4-5/faq-i18n";
import { locales } from "../src/i18n/routing";

const IMG_1 = "https://example.invalid/start.png";
const IMG_2 = "https://example.invalid/end.png";
const VID_1 = "https://example.invalid/clip.mp4";
const AUD_1 = "https://example.invalid/audio.mp3";

test("Kling 4.5 Preview endpoints, defaults, and Studio default model takeover", () => {
  assert.equal(kling45Endpoint("text-to-video"), "kling/v4.5-preview/text-to-video");
  assert.equal(kling45Endpoint("image-to-video"), "kling/v4.5-preview/image-to-video");
  assert.equal(kling45Endpoint("reference-to-video"), "kling/v4.5-preview/reference-to-video");
  assert.equal(KLING_45_DRAFT_TO_VIDEO_ENDPOINT, "kling/v4.5-preview/draft-to-video");

  assert.ok(VIDEO_MODEL_CONFIGS[KLING_45_PROVIDER]);
  assert.equal(modelLogoForProvider(KLING_45_PROVIDER), "/model-logos/kling.webp");
  assert.equal(videoModelDefaultResolution(KLING_45_PROVIDER), "480p");
  assert.equal(videoModelDefaultDuration(KLING_45_PROVIDER), "3s");
  assert.equal(videoSupportsEndFrame(KLING_45_PROVIDER), true);
  assert.equal(VIDEO_MODEL_CONFIGS[KLING_45_PROVIDER].durations.length, 43);
  assert.equal(VIDEO_MODEL_CONFIGS[KLING_45_PROVIDER].durations[0], "3s");
  assert.equal(VIDEO_MODEL_CONFIGS[KLING_45_PROVIDER].durations.at(-1), "45s");

  for (const workflow of ["text-to-video", "image-to-video", "reference-to-video"] as const) {
    assert.equal(VIDEO_PROVIDERS_BY_WORKFLOW[workflow][0], KLING_45_PROVIDER);
    assert.equal(WORKFLOW_META[workflow].recommendedProvider, KLING_45_PROVIDER);
    assert.equal(recommendedProviderForWorkflow(workflow), KLING_45_PROVIDER);
    assert.equal(providerForWorkflow(workflow, null), KLING_45_PROVIDER);
    assert.equal(lastModelStorageKey(workflow).endsWith(":v4"), true);
  }
});

test("Kling 4.5 Preview pricing: 20-credit 3s 480p hook, at-cost 4-5s 480p, 20% margin on 6-45s 480p & all 1080p", () => {
  assert.equal(isKling45HookTier({ resolution: "480p", duration: "3s" }), true);
  assert.equal(isKling45HookTier({ resolution: "480p", duration: "4s" }), false);
  assert.equal(isKling45HookTier({ resolution: "1080p", duration: "3s" }), false);

  assert.equal(isKling45EntryTier({ resolution: "480p", duration: "4s" }), true);
  assert.equal(isKling45EntryTier({ resolution: "480p", duration: "5s" }), true);
  assert.equal(isKling45EntryTier({ resolution: "480p", duration: "6s" }), false);
  assert.equal(isKling45EntryTier({ resolution: "1080p", duration: "5s" }), false);

  // 3s 480p acquisition hook = 20 credits
  assert.equal(kling45CostUsd({ duration: "3s", resolution: "480p" }), 0.198);
  assert.equal(
    estimateGenerationCredits({ mode: "video", provider: KLING_45_PROVIDER, duration: "3s", resolution: "480p" }),
    KLING_45_HOOK_CREDITS_480P
  );
  assert.equal(KLING_45_HOOK_CREDITS_480P, 20);

  // 4s & 5s 480p at cost (150 cr/$)
  assert.equal(
    estimateGenerationCredits({ mode: "video", provider: KLING_45_PROVIDER, duration: "4s", resolution: "480p" }),
    creditsFromFalUsd(0.264, 1, 1)
  );
  assert.equal(
    estimateGenerationCredits({ mode: "video", provider: KLING_45_PROVIDER, duration: "4s", resolution: "480p" }),
    40
  );
  assert.equal(
    estimateGenerationCredits({ mode: "video", provider: KLING_45_PROVIDER, duration: "5s", resolution: "480p" }),
    50
  );

  // 6s-45s 480p & all 1080p (direct and draft-to-video) use 20% net margin formula
  for (const [resolution, duration, expectedCost] of [
    ["480p", "6s", 0.396],
    ["480p", "10s", 0.66],
    ["1080p", "3s", 0.738],
    ["1080p", "5s", 1.23],
    ["1080p", "10s", 2.46]
  ] as const) {
    assert.equal(
      estimateGenerationCostUsd({ mode: "video", provider: KLING_45_PROVIDER, duration, resolution }),
      expectedCost
    );
    const credits = estimateGenerationCredits({ mode: "video", provider: KLING_45_PROVIDER, duration, resolution });
    assert.equal(credits, seedModelCreditsFromCostUsd(expectedCost));
    assert.ok(credits > creditsFromFalUsd(expectedCost, 1, 1));
  }

  // Billing normalization clamps invalid durations & resolutions cleanly
  const norm = normalizeBillableRequest({
    mode: "video",
    provider: KLING_45_PROVIDER,
    duration: "99s",
    ratio: "16:9",
    resolution: "4k"
  });
  assert.equal(norm.duration, "3s");
  assert.equal(norm.resolution, "480p");
});

test("Kling 4.5 Preview payload building, prompt budget, validation & Draft metadata", () => {
  // T2V
  const t2v = buildKling45Input(
    { mode: "video", videoWorkflow: "text-to-video", duration: "10s", ratio: "16:9", resolution: "480p" },
    "A lighthouse keeper climbs a spiral staircase at dusk"
  );
  assert.deepEqual(t2v, {
    prompt: "A lighthouse keeper climbs a spiral staircase at dusk",
    duration: 10,
    resolution: "480p",
    aspect_ratio: "16:9",
    enable_safety_checker: true
  });

  // I2V single frame without prompt is valid
  assert.equal(
    kling45Error({ mode: "video", videoWorkflow: "image-to-video", prompt: "", duration: "3s", ratio: "source", resolution: "480p", imageUrls: [IMG_1] }),
    null
  );
  const i2vSingle = buildKling45Input(
    { mode: "video", videoWorkflow: "image-to-video", duration: "3s", ratio: "source", resolution: "480p", imageUrls: [IMG_1] },
    ""
  );
  assert.deepEqual(i2vSingle, {
    start_image_url: IMG_1,
    duration: 3,
    resolution: "480p",
    enable_safety_checker: true
  });

  // I2V with start + end frame requires prompt and normalizes @Image1/@Image2 -> @image_1/@image_2
  assert.ok(
    kling45Error({ mode: "video", videoWorkflow: "image-to-video", prompt: "", duration: "5s", ratio: "source", imageUrls: [IMG_1, IMG_2] })
  );
  assert.equal(
    prepareKling45ImageToVideoPrompt("Smooth transition from @Image1 to @Image2", 2),
    "Smooth transition from @image_1 to @image_2"
  );
  const i2vPair = buildKling45Input(
    { mode: "video", videoWorkflow: "image-to-video", duration: "5s", ratio: "source", resolution: "1080p", imageUrls: [IMG_1, IMG_2] },
    "Transition from @Image1 to @Image2"
  );
  assert.deepEqual(i2vPair, {
    prompt: "Transition from @image_1 to @image_2",
    start_image_url: IMG_1,
    end_image_url: IMG_2,
    duration: 5,
    resolution: "1080p",
    enable_safety_checker: true
  });

  // R2V (1–9 images, no video/audio refs)
  const r2v = buildKling45Input(
    { mode: "video", videoWorkflow: "reference-to-video", duration: "6s", ratio: "auto", resolution: "480p", imageUrls: [IMG_1, IMG_2] },
    "The character in @Image1 enters @Image2"
  );
  assert.deepEqual(r2v, {
    prompt: "The character in @Image1 enters @Image2",
    image_urls: [IMG_1, IMG_2],
    duration: 6,
    resolution: "480p",
    aspect_ratio: "auto",
    enable_safety_checker: true
  });

  // Validation guards
  assert.ok(kling45Error({ mode: "video", videoWorkflow: "text-to-video", prompt: "Hi", duration: "2s", ratio: "16:9" }));
  assert.ok(kling45Error({ mode: "video", videoWorkflow: "text-to-video", prompt: "Hi", duration: "46s", ratio: "16:9" }));
  assert.ok(kling45Error({ mode: "video", videoWorkflow: "text-to-video", prompt: "Hi", duration: "5s", ratio: "16:9", resolution: "720p" }));
  assert.ok(kling45Error({ mode: "video", videoWorkflow: "reference-to-video", prompt: "Hi", duration: "5s", ratio: "auto", imageUrls: [] }));
  assert.ok(kling45Error({ mode: "video", videoWorkflow: "reference-to-video", prompt: "Hi", duration: "5s", ratio: "auto", imageUrls: [IMG_1], videoUrls: [VID_1] }));
  assert.ok(kling45Error({ mode: "video", videoWorkflow: "reference-to-video", prompt: "Hi", duration: "5s", ratio: "auto", imageUrls: [IMG_1], audioUrls: [AUD_1] }));
  assert.ok(
    kling45Error({
      mode: "video",
      videoWorkflow: "reference-to-video",
      prompt: "Too many",
      duration: "5s",
      ratio: "auto",
      imageUrls: Array.from({ length: KLING_45_IMAGE_LIMIT + 1 }, () => IMG_1)
    })
  );
  assert.equal(isKling45PromptWithinBudget("a".repeat(52000)), true);
  assert.equal(isKling45PromptWithinBudget("a".repeat(52001)), false);
  assert.equal(isKling45PromptWithinBudget("中".repeat(22000)), true);
  assert.equal(isKling45PromptWithinBudget("中".repeat(22001)), false);

  // Draft metadata extraction & expiry
  const futureMs = Date.now() + 14 * 24 * 60 * 60 * 1000;
  const meta = extractKling45DraftMetadata(
    { video: { url: "https://example.invalid/out.mp4" }, draft_id: "draft_abc_123", draft_expires_at: futureMs },
    { duration: "5s" }
  );
  assert.deepEqual(meta, { draftId: "draft_abc_123", draftExpiresAt: futureMs, durationSeconds: 5 });
  assert.equal(isKling45DraftConvertible(meta), true);
  assert.equal(isKling45DraftConvertible({ draftExpiresAt: Date.now() - 1000 }), false);
  assert.equal(extractKling45DraftMetadata({ video: { url: "https://example.invalid/out.mp4" } }), null);
});

test("Kling 4.5 Preview landing page i18n and R2 demos cover all 16 locales", () => {
  assert.equal(ALL_KLING_45_DEMOS.length, 10);
  for (const item of ALL_KLING_45_DEMOS) {
    assert.ok(item.videoUrl.startsWith(`${DEMO_CDN}/`));
    assert.ok(item.posterUrl.startsWith(`${DEMO_CDN}/`));
    assert.ok(item.prompt.length > 40);
  }
  for (const locale of locales) {
    const { locale: resolved, copy } = getKling45PageCopy(locale);
    assert.equal(resolved, locale);
    assert.ok(copy.pageTitle.includes("Kling 4.5"));
    assert.ok(copy.pageDescription.length > 30);
    const faqs = getKling45Faqs(locale, 20, 217);
    assert.equal(faqs.length, 12);
  }
});
