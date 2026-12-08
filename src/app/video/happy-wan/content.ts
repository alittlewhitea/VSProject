import {
  HAPPY_WAN_GUIDE_PATH,
  HAPPY_WAN_PROVIDER,
  HAPPY_WAN_PROMOTION_END,
  happyWanEndpoint,
  isHappyWanPromotion
} from "../../../lib/happy-wan";
import { estimateGenerationCredits } from "../../../lib/model-pricing";

export const PAGE_PATH = HAPPY_WAN_GUIDE_PATH;
export const RELEASED_AT = "2026-12-08";
export const UPDATED_AT = "2026-12-08";
export const PROMO_END_ISO = new Date(HAPPY_WAN_PROMOTION_END).toISOString();

export const OFFICIAL_DOC_URL = "https://alidocs.dingtalk.com/i/nodes/Gl6Pm2Db8DMGQKRatyO5jnrBWxLq0Ee4";
export const FAL_T2V_URL = `https://fal.ai/models/${happyWanEndpoint("text-to-video")}`;
export const FAL_I2V_URL = `https://fal.ai/models/${happyWanEndpoint("image-to-video")}`;
export const FAL_R2V_URL = `https://fal.ai/models/${happyWanEndpoint("reference-to-video")}`;
export const SOCIAL_IMAGE_URL = "https://dreamface.io/og-image.png";

export const SUGGESTED_PROMPT =
  "A warm sunlit Parisian bakery at dawn. A young baker dusts flour over a rustic sourdough loaf on a wooden counter, then lifts it toward the camera with a proud smile as warm steam rises in golden morning rays. Smooth 35mm handheld dolly-in, realistic skin and bread crust textures, gentle bakery ambience, crackling crust sound, and cheerful soft French accordion background music.";

export function getHappyWanCreditExamples(pricingTime = Date.now()) {
  const promoActive = isHappyWanPromotion(pricingTime);
  const rows = [
    { resolution: "480p", duration: "4s", tier: "entry" as const },
    { resolution: "480p", duration: "5s", tier: "entry" as const },
    { resolution: "480p", duration: "12s", tier: "pro" as const },
    { resolution: "480p", duration: "15s", tier: "pro" as const },
    { resolution: "720p", duration: "4s", tier: "pro" as const },
    { resolution: "1080p", duration: "5s", tier: "pro" as const }
  ].map((item) => ({
    ...item,
    credits: estimateGenerationCredits({
      mode: "video",
      provider: HAPPY_WAN_PROVIDER,
      duration: item.duration,
      resolution: item.resolution,
      pricingTime
    })
  }));
  return { promoActive, rows };
}

export const HAPPY_WAN_MODEL_IDS = [
  happyWanEndpoint("text-to-video"),
  happyWanEndpoint("image-to-video"),
  happyWanEndpoint("reference-to-video")
] as const;
