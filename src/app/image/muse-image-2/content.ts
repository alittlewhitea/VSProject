import {
  MUSE_IMAGE_2_GUIDE_PATH,
  MUSE_IMAGE_2_PROVIDER,
  museImage2CostUsd,
  museImage2Endpoint
} from "../../../lib/muse-image";
import {
  MUSE_IMAGE_2_CDN,
  MUSE_IMAGE_2_SHOWCASE_ITEMS,
  type MuseImage2ShowcaseItem
} from "../../../lib/muse-image-showcase";
import { estimateGenerationCredits } from "../../../lib/model-pricing";

export const PAGE_PATH = MUSE_IMAGE_2_GUIDE_PATH;
export const RELEASED_AT = "2026-12-16";
export const UPDATED_AT = "2026-12-25";

export const META_RESEARCH_BLOG_URL = "https://research.meta.ai/blog/muse-video2-and-image2";
export const META_DEV_MODEL_URL = "https://dev.meta.ai/models/muse-image";
export const FAL_T2I_URL = `https://fal.ai/models/${museImage2Endpoint(false)}`;
export const FAL_EDIT_URL = `https://fal.ai/models/${museImage2Endpoint(true)}`;

export const HERO_SHOWCASE: MuseImage2ShowcaseItem = MUSE_IMAGE_2_SHOWCASE_ITEMS[0];
export const SOCIAL_IMAGE_URL = `${MUSE_IMAGE_2_CDN}/${HERO_SHOWCASE.id}.jpg`;

export const FEATURED_SHOWCASE_ITEMS: readonly MuseImage2ShowcaseItem[] = MUSE_IMAGE_2_SHOWCASE_ITEMS.slice(0, 6);
export const GALLERY_SHOWCASE_ITEMS: readonly MuseImage2ShowcaseItem[] = MUSE_IMAGE_2_SHOWCASE_ITEMS.slice(6);
export const ALL_MUSE_IMAGE_2_SHOWCASE_ITEMS = MUSE_IMAGE_2_SHOWCASE_ITEMS;

export const SUGGESTED_PROMPT = HERO_SHOWCASE.prompt;

export type MuseImage2CreditRow = {
  count: number;
  workflow: "text-to-image" | "image-to-image";
  falUsd: number;
  credits: number;
};

export function getMuseImage2CreditExamples(): MuseImage2CreditRow[] {
  const tiers: readonly { count: number; workflow: "text-to-image" | "image-to-image" }[] = [
    { count: 1, workflow: "text-to-image" },
    { count: 1, workflow: "image-to-image" },
    { count: 2, workflow: "text-to-image" },
    { count: 4, workflow: "text-to-image" }
  ];
  return tiers.map(({ count, workflow }) => ({
    count,
    workflow,
    falUsd: museImage2CostUsd(count),
    credits: estimateGenerationCredits({
      mode: "image",
      provider: MUSE_IMAGE_2_PROVIDER,
      numImages: count,
      hasReferences: workflow === "image-to-image",
      referenceCount: workflow === "image-to-image" ? 2 : 0
    })
  }));
}
