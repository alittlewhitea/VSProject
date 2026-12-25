import assert from "node:assert/strict";
import { test } from "node:test";
import {
  MUSE_IMAGE_2_GUIDE_PATH,
  MUSE_IMAGE_2_IMAGE_LIMIT,
  MUSE_IMAGE_2_MAX_NUM_IMAGES,
  MUSE_IMAGE_2_PROVIDER,
  MUSE_IMAGE_2_RATIOS,
  buildMuseImage2Input,
  museImage2CostUsd,
  museImage2Endpoint,
  museImage2Error,
  museImage2StudioHref
} from "../src/lib/muse-image";
import {
  MUSE_IMAGE_2_CDN,
  MUSE_IMAGE_2_GALLERY_ITEMS,
  MUSE_IMAGE_2_SHOWCASE_ITEMS
} from "../src/lib/muse-image-showcase";
import { estimateGenerationCostUsd, estimateGenerationCredits } from "../src/lib/model-pricing";
import { seedModelCreditsFromCostUsd } from "../src/lib/seed-model-pricing";
import { modelLogoForProvider } from "../src/lib/model-logos";
import {
  PROVIDER_META,
  WORKFLOW_META,
  defaultImageRatioForProvider,
  isProviderAllowedForMode
} from "../src/features/studio/studio-workspace-config";

const IMG_1 = "https://example.invalid/ref1.jpg";
const IMG_2 = "https://example.invalid/ref2.png";

test("Muse Image 2 endpoints, defaults, logos, and workflow availability", () => {
  assert.equal(museImage2Endpoint(false), "meta/muse-image-2");
  assert.equal(museImage2Endpoint(true), "meta/muse-image-2/edit");
  assert.equal(MUSE_IMAGE_2_GUIDE_PATH, "/image/muse-image-2");
  assert.equal(modelLogoForProvider(MUSE_IMAGE_2_PROVIDER), "/model-logos/meta.webp");
  assert.ok(PROVIDER_META[MUSE_IMAGE_2_PROVIDER]);
  assert.equal(isProviderAllowedForMode(MUSE_IMAGE_2_PROVIDER, "image"), true);
  assert.equal(isProviderAllowedForMode(MUSE_IMAGE_2_PROVIDER, "video"), false);
  assert.equal(defaultImageRatioForProvider(MUSE_IMAGE_2_PROVIDER, "default_4_3"), "auto");

  for (const workflow of ["text-to-image", "image-to-image"] as const) {
    assert.equal(WORKFLOW_META[workflow].recommendedProvider, MUSE_IMAGE_2_PROVIDER);
    assert.equal(WORKFLOW_META[workflow].providers[0], MUSE_IMAGE_2_PROVIDER);
  }

  assert.equal(
    museImage2StudioHref("text-to-image", { ratio: "3:2" }),
    "/studio?mode=image&workflow=text-to-image&provider=muse-image-2&ratio=3%3A2"
  );
});

test("Muse Image 2 pricing: $0.01/image -> 3 credits per image across T2I and Edit", () => {
  assert.equal(museImage2CostUsd(1), 0.01);
  assert.equal(museImage2CostUsd(4), 0.04);
  assert.equal(
    estimateGenerationCostUsd({ mode: "image", provider: MUSE_IMAGE_2_PROVIDER, numImages: 1 }),
    0.01
  );
  assert.equal(
    estimateGenerationCredits({ mode: "image", provider: MUSE_IMAGE_2_PROVIDER, numImages: 1 }),
    3
  );
  assert.equal(
    estimateGenerationCredits({ mode: "image", provider: MUSE_IMAGE_2_PROVIDER, numImages: 1 }),
    seedModelCreditsFromCostUsd(0.01)
  );
  assert.equal(
    estimateGenerationCredits({
      mode: "image",
      provider: MUSE_IMAGE_2_PROVIDER,
      numImages: 4,
      hasReferences: true,
      referenceCount: 5
    }),
    12
  );
});

test("Muse Image 2 payload shapes and validation guards", () => {
  assert.deepEqual(
    buildMuseImage2Input(
      { mode: "image", imageWorkflow: "text-to-image", ratio: "auto", outputFormat: "png", numImages: 1 },
      "A cinematic editorial portrait"
    ),
    {
      prompt: "A cinematic editorial portrait",
      num_images: 1,
      output_format: "png",
      sync_mode: false
    }
  );

  assert.deepEqual(
    buildMuseImage2Input(
      {
        mode: "image",
        imageWorkflow: "image-to-image",
        ratio: "16:9",
        outputFormat: "webp",
        numImages: 2,
        imageUrls: [IMG_1, IMG_2]
      },
      "Move the jacket from Image 1 onto the model in Image 2"
    ),
    {
      prompt: "Move the jacket from Image 1 onto the model in Image 2",
      image_urls: [IMG_1, IMG_2],
      aspect_ratio: "16:9",
      num_images: 2,
      output_format: "webp",
      sync_mode: false
    }
  );

  assert.equal(
    museImage2Error({ mode: "image", imageWorkflow: "text-to-image", prompt: "Hi", ratio: "3:2", outputFormat: "png", numImages: 1 }),
    null
  );
  assert.ok(museImage2Error({ mode: "image", imageWorkflow: "text-to-image", prompt: "  ", ratio: "auto" }));
  assert.ok(museImage2Error({ mode: "image", imageWorkflow: "text-to-image", prompt: "Hi", ratio: "99:1" }));
  assert.ok(museImage2Error({ mode: "image", imageWorkflow: "text-to-image", prompt: "Hi", numImages: MUSE_IMAGE_2_MAX_NUM_IMAGES + 1 }));
  assert.ok(museImage2Error({ mode: "image", imageWorkflow: "text-to-image", prompt: "Hi", outputFormat: "svg" }));
  assert.ok(museImage2Error({ mode: "image", imageWorkflow: "image-to-image", prompt: "Edit", imageUrls: [] }));
  assert.ok(
    museImage2Error({
      mode: "image",
      imageWorkflow: "image-to-image",
      prompt: "Too many",
      imageUrls: Array.from({ length: MUSE_IMAGE_2_IMAGE_LIMIT + 1 }, () => IMG_1)
    })
  );
  assert.ok(MUSE_IMAGE_2_RATIOS.includes("16:9"));
  assert.ok(MUSE_IMAGE_2_RATIOS.includes("21:9"));
});

test("Muse Image 2 official showcase assets are hosted on DreamFace R2 with complete prompts", () => {
  assert.equal(MUSE_IMAGE_2_SHOWCASE_ITEMS.length, 12);
  assert.equal(MUSE_IMAGE_2_GALLERY_ITEMS.length, 12);
  for (const item of MUSE_IMAGE_2_SHOWCASE_ITEMS) {
    assert.ok(item.imageUrl.startsWith(`${MUSE_IMAGE_2_CDN}/`));
    assert.ok(item.prompt.length > 200);
    assert.ok(item.width >= 1000 && item.height >= 700);
  }
  for (const item of MUSE_IMAGE_2_GALLERY_ITEMS) {
    assert.equal(item.model, "Meta Muse Image 2");
    assert.ok(item.imageUrl.startsWith(`${MUSE_IMAGE_2_CDN}/`));
  }
});
