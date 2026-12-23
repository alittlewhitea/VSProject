import {
  MUSE_VIDEO_2_GUIDE_PATH,
  MUSE_VIDEO_2_PROVIDER,
  isMuseVideo2Promotion,
  museVideo2CostUsd,
  museVideo2Endpoint,
  type MuseVideoWorkflow
} from "../../../lib/muse-video";
import { estimateGenerationCredits } from "../../../lib/model-pricing";

export const PAGE_PATH = MUSE_VIDEO_2_GUIDE_PATH;
export const RELEASED_AT = "2026-12-16";
export const UPDATED_AT = "2026-12-23";

export const META_RESEARCH_BLOG_URL = "https://research.meta.ai/blog/muse-video2-and-image2";
export const FAL_T2V_URL = `https://fal.ai/models/${museVideo2Endpoint("text-to-video")}`;
export const FAL_I2V_URL = `https://fal.ai/models/${museVideo2Endpoint("image-to-video")}`;
export const FAL_R2V_URL = `https://fal.ai/models/${museVideo2Endpoint("reference-to-video")}`;

export const DEMO_CDN = "https://media.dreamface.io/muse-video-2";

export const SOCIAL_IMAGE_URL = `${DEMO_CDN}/hero-bridal-refs.jpg`;

export type MuseVideo2DemoVideo = {
  id: string;
  group: "hero" | "workflow" | "research";
  workflow?: MuseVideoWorkflow;
  tagEn: string;
  tagZh: string;
  titleEn: string;
  titleZh: string;
  captionEn: string;
  captionZh: string;
  videoUrl: string;
  posterUrl: string;
  prompt?: string;
};

function demo(config: {
  id: string;
  group: MuseVideo2DemoVideo["group"];
  workflow?: MuseVideoWorkflow;
  tagEn: string;
  tagZh: string;
  titleEn: string;
  titleZh: string;
  captionEn: string;
  captionZh: string;
  prompt?: string;
}): MuseVideo2DemoVideo {
  return {
    ...config,
    videoUrl: `${DEMO_CDN}/${config.id}.mp4`,
    posterUrl: `${DEMO_CDN}/${config.id}.jpg`
  };
}

export const HERO_DEMO_VIDEO: MuseVideo2DemoVideo = demo({
  id: "hero-bridal-refs",
  group: "hero",
  workflow: "reference-to-video",
  tagEn: "Meta AI Research · Multi-Reference Audio",
  tagZh: "Meta AI 官方示例 · 多参考原生音画",
  titleEn: "Bridal Boutique Multi-Reference Scene",
  titleZh: "多参考角色与同步对白示例",
  captionEn: "Consistent character & wardrobe continuity with synchronized dialogue rendered in a single pass.",
  captionZh: "单次直出角色形象、服装细节与同步对白，保持多镜头高度一致。"
});

export const WORKFLOW_DEMO_VIDEOS: readonly MuseVideo2DemoVideo[] = [
  demo({
    id: "fal-t2v-apple",
    group: "workflow",
    workflow: "text-to-video",
    tagEn: "Text to Video · 720p + Audio",
    tagZh: "文生视频 · 720p 原生音频",
    titleEn: "Late-Night Diner Coffee (Text to Video)",
    titleZh: "深夜美式餐厅咖啡（文生视频）",
    captionEn: "Cinematic neon-lit diner mood, natural skin and hand motion, and synchronized spoon-clinking foley from text alone.",
    captionZh: "纯文字生成深夜霓虹餐厅氛围、细腻神态手部动作与同步咖啡杯勺声。",
    prompt:
      "Cinematic close-up inside a quiet late-night American diner with glowing neon signs blurred in the background. A weary man in a dark plaid flannel shirt sits in a red leather booth, looking down pensively as he slowly stirs a ceramic mug of black coffee. Warm tungsten lighting, shallow 35mm depth of field, subtle spoon clinking against porcelain and low diner ambience."
  }),
  demo({
    id: "fal-i2v-painting",
    group: "workflow",
    workflow: "image-to-video",
    tagEn: "Image to Video · First Frame",
    tagZh: "图生视频 · 首帧驱动",
    titleEn: "Coastal Cliffside Editorial (Image to Video)",
    titleZh: "海岸悬崖黄裙旅拍（图生视频）",
    captionEn: "Animates a single fashion photograph with gentle sea breeze fabric motion, natural posture shift, and coastal ambience.",
    captionZh: "单张时尚首帧即可驱动自然海风裙摆动态、优雅姿态与海岸环境音轨。",
    prompt:
      "The woman in the flowing saffron-yellow pleated silk dress stands along the red coastal promenade railing overlooking the white chalk cliffs and sea, gently turning as ocean wind ripples her dress and hair. Soft overcast cinematic light, natural camera drift, distant waves and sea breeze."
  }),
  demo({
    id: "fal-r2v-cafe",
    group: "workflow",
    workflow: "reference-to-video",
    tagEn: "Reference to Video · @Image1 + @Image2",
    tagZh: "参考生视频 · 多参考角色/场景",
    titleEn: "Twilight Glasshouse Walk (Reference to Video)",
    titleZh: "暮色温室植物园漫步（参考生视频）",
    captionEn: "Locks character identity, tailored wardrobe, and glowing botanical conservatory setting across motion with @Image1 and @Image2.",
    captionZh: "通过 @Image1 与 @Image2 锁定短发人物、白色西装穿搭与暮色玻璃温室场景一致性。",
    prompt:
      "The woman from @Image1 in an ivory tailored suit and terracotta silk blouse walks gracefully down the brick pathway of the twilight botanical glasshouse from @Image2, surrounded by lush tropical foliage and warm glowing globe lamps. Smooth Steadicam tracking shot, soft evening ambience and gentle footsteps on brick."
  })
];

export const RESEARCH_DEMO_VIDEOS: readonly MuseVideo2DemoVideo[] = [
  demo({
    id: "demo-paris-16mm",
    group: "research",
    workflow: "text-to-video",
    tagEn: "Meta Blog · 16mm Film Emulation",
    tagZh: "Meta 官方 · 16mm 复古胶片",
    titleEn: "Parisian Florist 16mm Film Emulation",
    titleZh: "巴黎花店 16mm 复古胶片街拍",
    captionEn: "Authentic 16mm grain, vintage handheld lens movement, and Parisian street ambience outside a corner fleuriste.",
    captionZh: "还原真实 16mm 胶片颗粒、复古手持运镜与巴黎花店街角环境声。",
    prompt:
      "Authentic 16mm vintage film footage shot handheld on a Parisian street outside a corner Fleuriste flower shop. A young woman in a burgundy coat and patterned silk scarf pauses by the shop window in soft natural daylight, gentle film grain, subtle lens halation, and warm Parisian street ambience."
  }),
  demo({
    id: "demo-clay-stopmotion",
    group: "research",
    workflow: "text-to-video",
    tagEn: "Meta Blog · Stylized Stop-Motion",
    tagZh: "Meta 官方 · 黏土定格动画",
    titleEn: "Midnight Kitchen Claymation Cat",
    titleZh: "深夜厨房黏土橘猫定格动画",
    captionEn: "Handcrafted claymation textures, warm stove firelight, crescent-moon window, and cozy stop-motion sound design.",
    captionZh: "手工黏土肌理、炉火微光与弯月窗景，同步生成治愈系定格动画音效。",
    prompt:
      "Handcrafted claymation stop-motion short inside a cozy miniature cottage kitchen at night. A sculpted orange tabby cat sleeps curled up on a knitted blue blanket inside a woven basket beside a glowing wood-burning stove, a crescent moon visible through the cottage window. Visible clay thumbprint textures, warm firelight, gentle crackling stove and soft purring."
  }),
  demo({
    id: "demo-badnews-dialogue",
    group: "research",
    workflow: "text-to-video",
    tagEn: "Meta Blog · Synchronized Dialogue",
    tagZh: "Meta 官方 · 同步表演与对白",
    titleEn: "Banquet Hall Emotional Dialogue",
    titleZh: "宴会厅情绪表演与同步对白",
    captionEn: "Joint audio-video rendering aligns facial micro-expressions, vocal emotion, and lip movement inside a crowded reception.",
    captionZh: "音画联合建模让面部微表情、呼吸情绪与嘴型对白在嘈杂宴会氛围中高度同步。",
    prompt:
      "Cinematic handheld close-up inside a warmly lit banquet reception hall with guests and chandeliers blurred behind. A man in a black tuxedo and bow tie takes an emotional breath, closes his eyes briefly, and speaks with heartfelt intensity. Shallow 35mm depth of field, natural skin texture, realistic voice acting and muted banquet hall ambience."
  }),
  demo({
    id: "demo-creator-film",
    group: "research",
    workflow: "text-to-video",
    tagEn: "Meta Blog · Stylized Creator Film (Up to 30s)",
    tagZh: "Meta 官方 · 风格化创作者长片",
    titleEn: "Painterly Raven & Ember Showcase Film",
    titleZh: "风格化黑鸦与星火创作者短片",
    captionEn: "Bold painterly animation, glowing ember particles, and dramatic cinematic scoring sustained across extended shots.",
    captionZh: "浓郁手绘艺术质感、飞舞炽热星火与戏剧性配乐在多镜头长片中一气呵成。",
    prompt:
      "Dramatic painterly animated short film: a dark silhouette raven with glowing pale eyes spreads its wings and soars upward through swirling crimson embers and brushstrokes of firelight, dynamic camera swooping through sparks, bold graphic art direction, rushing wingbeats and sweeping orchestral score."
  })
];

export const ALL_MUSE_VIDEO_2_DEMOS: readonly MuseVideo2DemoVideo[] = [
  HERO_DEMO_VIDEO,
  ...WORKFLOW_DEMO_VIDEOS,
  ...RESEARCH_DEMO_VIDEOS
];

export const SUGGESTED_PROMPT =
  "A warm golden-hour commercial shot inside a minimalist Tokyo coffee bar. The barista pours a glossy latte art heart into a ceramic cup, looks up with a friendly smile, and says: \"Fresh roast, just for you.\" Shot on 35mm cinema lens, shallow depth of field, steaming crema, soft espresso machine hiss, clinking porcelain, and gentle lo-fi jazz ambience.";

export function getMuseVideo2CreditExamples(pricingTime = Date.now()) {
  const promoActive = isMuseVideo2Promotion(pricingTime);
  const rows = [
    { resolution: "720p", duration: "4s", tier: "entry" as const },
    { resolution: "720p", duration: "5s", tier: "standard" as const },
    { resolution: "720p", duration: "8s", tier: "standard" as const },
    { resolution: "720p", duration: "10s", tier: "standard" as const },
    { resolution: "720p", duration: "15s", tier: "standard" as const },
    { resolution: "720p", duration: "30s", tier: "standard" as const }
  ].map((item) => ({
    ...item,
    falUsd: museVideo2CostUsd({ duration: item.duration, pricingTime }),
    credits: estimateGenerationCredits({
      mode: "video",
      provider: MUSE_VIDEO_2_PROVIDER,
      duration: item.duration,
      resolution: item.resolution,
      pricingTime
    })
  }));
  return { promoActive, rows };
}

export const MUSE_VIDEO_2_MODEL_IDS = [
  museVideo2Endpoint("text-to-video"),
  museVideo2Endpoint("image-to-video"),
  museVideo2Endpoint("reference-to-video")
] as const;
