import {
  KLING_45_DRAFT_TO_VIDEO_ENDPOINT,
  KLING_45_GUIDE_PATH,
  KLING_45_PROVIDER,
  kling45CostUsd,
  kling45Endpoint
} from "../../../lib/kling-45";
import { estimateGenerationCredits } from "../../../lib/model-pricing";

export const PAGE_PATH = KLING_45_GUIDE_PATH;
export const RELEASED_AT = "2027-01-02";
export const UPDATED_AT = "2027-01-02";

export const KLING_OFFICIAL_URL = "https://kling.ai/feature/kling-4-5-preview";
export const FAL_T2V_URL = `https://fal.ai/models/${kling45Endpoint("text-to-video")}`;
export const FAL_I2V_URL = `https://fal.ai/models/${kling45Endpoint("image-to-video")}`;
export const FAL_R2V_URL = `https://fal.ai/models/${kling45Endpoint("reference-to-video")}`;
export const FAL_DRAFT_TO_VIDEO_URL = `https://fal.ai/models/${KLING_45_DRAFT_TO_VIDEO_ENDPOINT}`;

export const DEMO_CDN = "https://media.dreamface.io/kling-4-5";
export const SOCIAL_IMAGE_URL = `${DEMO_CDN}/hero-long-scene.webp?v=2`;

export type Kling45DemoVideo = {
  id: string;
  group: "hero" | "core" | "director";
  workflow: "text-to-video" | "image-to-video" | "reference-to-video";
  tagEn: string;
  tagZh: string;
  titleEn: string;
  titleZh: string;
  captionEn: string;
  captionZh: string;
  videoUrl: string;
  posterUrl: string;
  prompt: string;
  duration: string;
  resolution: "480p" | "1080p";
  ratio?: string;
};

function demo(config: Omit<Kling45DemoVideo, "videoUrl" | "posterUrl">): Kling45DemoVideo {
  return {
    ...config,
    videoUrl: `${DEMO_CDN}/${config.id}.mp4`,
    posterUrl: `${DEMO_CDN}/${config.id}.webp?v=2`
  };
}

export const HERO_DEMO_VIDEO: Kling45DemoVideo = demo({
  id: "hero-long-scene",
  group: "hero",
  workflow: "text-to-video",
  tagEn: "Up to 45s Single Pass · Stereo Music & Multi-Shot",
  tagZh: "单次最长 45 秒 · 立体声音乐与多镜头叙事",
  titleEn: "Extended Multi-Shot Musical Narrative (Up to 45s)",
  titleZh: "长达 45 秒一镜多景叙事与立体声配乐",
  captionEn:
    "Establish a setting, move across multiple camera angles, and sync stereo vocals, instrumentation, and character reactions in one continuous generation.",
  captionZh:
    "单次生成即可完成场景铺陈、多机位切镜、情绪铺垫与双声道立体声配乐及环境音同步。",
  prompt:
    "Shot 1 (0–4s): Wide crane shot over a neon-lit rain-washed avenue at twilight as a street violinist lifts her bow beneath glowing shop awnings. Shot 2 (4–8s): Smooth Steadicam push-in to a medium close-up; warm golden light catches rain droplets on her violin as she begins an expressive melody. Shot 3 (8–12s): Reverse angle showing passersby slowing down and smiling under clear umbrellas. Two-channel stereo audio with crisp violin lead, gentle rain patter, and distant city ambience.",
  duration: "10s",
  resolution: "480p",
  ratio: "16:9"
});

export const CORE_DEMO_VIDEOS: readonly Kling45DemoVideo[] = [
  demo({
    id: "cause-effect-domino",
    group: "core",
    workflow: "text-to-video",
    tagEn: "Physical Continuity · Cause & Effect",
    tagZh: "真实物理因果 · 链式反应",
    titleEn: "Physical Chain Reaction & Domino Continuity",
    titleZh: "多米诺骨牌链式物理因果",
    captionEn:
      "Tracks starting conditions and every intermediate physical step accurately—ideal for product demos, Rube Goldberg sequences, and keyframe transitions.",
    captionZh:
      "精准追踪起始状态与每一个中间物理动作，让因果链条自然连贯，适合产品演示与首尾帧转场。",
    prompt:
      "Macro tracking shot along a sunlit wooden studio table lined with matte-black and brass dominoes arranged in a curving spiral. A single fingertip gently taps the first domino; the chain reaction ripples smoothly forward, knocking over a glass marble that rolls down a wooden track and rings a small brass bell. Crisp foley clicks accelerating in rhythm, shallow depth of field, natural morning window light.",
    duration: "5s",
    resolution: "480p",
    ratio: "16:9"
  }),
  demo({
    id: "stereo-music-sound",
    group: "core",
    workflow: "text-to-video",
    tagEn: "Native 2-Channel Stereo · Music & Foley",
    tagZh: "双声道立体声 · 音乐与拟音同步",
    titleEn: "Stereo Music, Rhythm & Action-Synced Foley",
    titleZh: "双声道立体声配乐、节奏与动作拟音",
    captionEn:
      "Generates melodies, accompaniment, vocals, room ambience, and pinpoint SFX (footsteps, impacts) placed cleanly across a two-channel stereo field.",
    captionZh:
      "原生生成贴合情绪的旋律、伴奏、人声与双声道立体声混音，脚步声、碰撞声与画面动作严丝合缝。",
    prompt:
      "Low-angle cinematic shot inside a moody rehearsal loft bathed in warm amber tungsten light. A jazz drummer kicks off a syncopated groove on a vintage kit while a bassist leans into the rhythm on the left and a saxophone enters on the right. Rich two-channel stereo mix with tight snare hits, warm upright bass, brass reverb, and subtle wooden floor creaks.",
    duration: "5s",
    resolution: "480p",
    ratio: "16:9"
  }),
  demo({
    id: "multilingual-dialogue",
    group: "core",
    workflow: "text-to-video",
    tagEn: "26+ Languages · Accents & Lip-Sync",
    tagZh: "26+ 语言对白 · 方言口音与口型同步",
    titleEn: "Multilingual Dialogue & Code-Switching",
    titleZh: "多语种自然对话、口音控制与精准口型",
    captionEn:
      "Direct dialogue in 26+ languages and regional accents—even mid-scene language switches—with context-aware reactions and lip movements matched to speech.",
    captionZh:
      "支持 26+ 语种与多地口音方言，角色在同一段镜头里切换语言也能承接上下文并保持自然口型同步。",
    prompt:
      "Medium two-shot in a cozy sunlit café in Kyoto. A young Japanese barista smiles across the wooden counter and says warmly in natural Kanto Japanese: \"いらっしゃいませ、本日のハンドドリップはいかがですか？\" The traveler replies in friendly American English: \"Sounds amazing—I'll take a pour-over, thank you!\" Soft café chatter, porcelain cup clink, natural eye contact and accurate lip-sync.",
    duration: "5s",
    resolution: "480p",
    ratio: "16:9"
  })
];

export const DIRECTOR_DEMO_VIDEOS: readonly Kling45DemoVideo[] = [
  demo({
    id: "fast-action-camera",
    group: "director",
    workflow: "text-to-video",
    tagEn: "High-Speed Motion · Orbit & Fly-Through",
    tagZh: "高速动作 · 环绕与穿梭运镜",
    titleEn: "Fast Action & Steady Complex Camera Moves",
    titleZh: "高速动作追踪与复杂稳定运镜",
    captionEn:
      "Keeps fights, chases, parkour, dance, and sports legible through rapid direction changes while tracking, orbiting, or flying through large environments.",
    captionZh:
      "格斗、追逐、舞蹈与极限运动中保持主体动作清晰流畅，支持高速贴地跟随、环绕与大场景穿梭运镜。",
    prompt:
      "Dynamic low-angle FPV tracking camera weaving beside a freerunning athlete sprinting across rain-slicked city rooftops at golden hour. He vaults cleanly over a ventilation duct, lands in a controlled roll, and leaps toward the next ledge as the camera orbits smoothly through mist and lens flare. Energetic footsteps on wet concrete, rushing wind, driving percussive pulse.",
    duration: "5s",
    resolution: "480p",
    ratio: "16:9"
  }),
  demo({
    id: "artwork-animation",
    group: "director",
    workflow: "image-to-video",
    tagEn: "Image to Video · Illustration & 3D Stills",
    tagZh: "图生视频 · 插画原画与 3D 静帧活化",
    titleEn: "Animate Sketches, Paintings & Stylized Artwork",
    titleZh: "保持画风与笔触的插画与角色动效",
    captionEn:
      "Bring character sketches, hand-painted illustrations, or stylized 3D stills into motion while locking linework, brush texture, and color palette across cuts.",
    captionZh:
      "上传手绘原画、涂鸦插画或风格化 3D 静帧，在高速动态与特写切镜中牢牢保留原有线条、笔触与配色。",
    prompt:
      "Animate @image_1 while strictly preserving its hand-painted gouache brushwork, ink linework, and warm pastel palette. A gentle evening breeze ripples the character's cloak and hair; she glances toward the glowing lantern in the foreground, smiles softly, and steps forward as tiny luminous fireflies drift across the frame. Soft acoustic harp and night breeze.",
    duration: "3s",
    resolution: "480p"
  }),
  demo({
    id: "camera-cuts-product",
    group: "director",
    workflow: "text-to-video",
    tagEn: "Camera Placement · Commercial Cut Timing",
    tagZh: "机位调度 · 商业广告切镜节奏",
    titleEn: "Commercial Camera Placement & Multi-Angle Cuts",
    titleZh: "广角建置到特写聚焦的广告运镜控制",
    captionEn:
      "Specify wide establishing shots, deliberate close-up cuts, or unbroken camera moves to direct product spots and brand stories on your exact beat.",
    captionZh:
      "自由决定何时用广角交代环境、何时切入特写放大细节，或以一镜到底紧随主体移动，把控商业成片节奏。",
    prompt:
      "Commercial luxury fragrance spot. Shot 1 (0–2.5s): Wide architectural shot of a minimalist travertine studio bathed in crisp morning sunlight, a sculpted glass bottle centered on a wet stone plinth. Shot 2 (2.5–5s): Cut to an ultra-close macro dolly-in as a single water droplet slides down the faceted glass and golden light refracts into prism flares. Clean crystalline shimmer SFX and subtle airy pad.",
    duration: "5s",
    resolution: "480p",
    ratio: "16:9"
  }),
  demo({
    id: "expressive-performance",
    group: "director",
    workflow: "text-to-video",
    tagEn: "Character Acting · Gaze, Pauses & Reactions",
    tagZh: "细腻表演 · 眼神停顿与多角色反应",
    titleEn: "Expressive Multi-Character Performances",
    titleZh: "情绪递进与多角色互动微表情",
    captionEn:
      "Convey subtle emotional shifts through gaze, vocal tone, pauses, and listening reactions—giving dramatic scenes and social skits believable human timing.",
    captionZh:
      "通过眼神流转、语气变化、停顿留白以及倾听者的即时反应，塑造真实可信的剧情对戏与情绪张力。",
    prompt:
      "Intimate 35mm cinema close-up inside a quiet train compartment at dusk. A woman in a wool coat looks out at passing station lights, pauses for a thoughtful breath, then turns to her friend across the table with a restrained, genuine smile and says softly: \"You were right—we really did need this trip.\" Her friend listens warmly and laughs quietly. Gentle rail rhythm and soft cabin ambience.",
    duration: "5s",
    resolution: "480p",
    ratio: "16:9"
  }),
  demo({
    id: "storyboard-16k-tokens",
    group: "director",
    workflow: "text-to-video",
    tagEn: "Up to 16,000-Token Storyboard Prompts",
    tagZh: "最高 16,000 Token 分镜脚本直出",
    titleEn: "Shot-by-Shot Storyboard Execution",
    titleZh: "按分镜脚本逐镜执行的连贯长片",
    captionEn:
      "Feed detailed multi-shot scripts up to 16,000 tokens specifying shot order, pacing, props, and dialogue—Kling 4.5 follows your blueprint cleanly from start to finish.",
    captionZh:
      "支持长达 16,000 Token 的完整分镜提示词，在同一条提示词里写清镜头顺序、动作细节、对白与节奏，模型逐镜还原。",
    prompt:
      "Shot 1 (0–3s): Establishing view of a misty coastal lighthouse perched on dark basalt cliffs at dusk, waves crashing below. Shot 2 (3–6s): Interior spiral iron staircase; an elderly keeper climbs steadily with a warm brass lantern casting swinging shadows across stone walls. Shot 3 (6–10s): Top glass room; he switches the Fresnel lens on, sending a sweeping golden beam across the stormy ocean. Deep foghorn, crashing surf, and footsteps on iron stairs.",
    duration: "10s",
    resolution: "480p",
    ratio: "16:9"
  }),
  demo({
    id: "visual-style-texture",
    group: "director",
    workflow: "reference-to-video",
    tagEn: "Style Consistency · Up to 9 Reference Images",
    tagZh: "风格与质感统一 · 支持最多 9 图参考",
    titleEn: "Visual Style & Painterly Texture in Motion",
    titleZh: "多镜头一致的绘画质感与 9 图参考融合",
    captionEn:
      "Maintain painterly strokes, bold 2D silhouettes, or stylized 3D materials across cuts—and on DreamFace, pair up to 9 reference images (@Image1–@Image9) in Reference-to-Video.",
    captionZh:
      "无论是油画笔触、强剪影 2D 动画还是风格化 3D 材质，都能跨镜头保持统一；在 DreamFace 更可直接传入 1–9 张参考图锁定角色、道具与场景。",
    prompt:
      "The skater from @Image1 carves on @Image2 through the stylized subway tunnel in @Image3 beside a rushing neon train, pops a crisp ollie over a steel rail, and holds up @Image4 mid-glide. Bold hand-drawn anime linework, tactile paper grain, glowing wheel trails, dynamic low-angle tracking camera, rolling polyurethane wheels and energetic electronic beat.",
    duration: "5s",
    resolution: "480p",
    ratio: "auto"
  })
];

export const ALL_KLING_45_DEMOS: readonly Kling45DemoVideo[] = [
  HERO_DEMO_VIDEO,
  ...CORE_DEMO_VIDEOS,
  ...DIRECTOR_DEMO_VIDEOS
];

export const SUGGESTED_PROMPT =
  "Shot 1 (0–3s): Wide twilight shot of a rain-slicked Tokyo side street as a chef slides open a warm cedar ramen shop door, steam drifting into neon reflections. Shot 2 (3–5s): Close-up as he places a steaming bowl on the counter and says warmly in Japanese: \"お待たせしました！\" Two-channel stereo rain patter, simmering broth, and cozy indoor chatter.";

export function getKling45CreditExamples() {
  const rows = [
    { resolution: "480p" as const, duration: "3s", tier: "hook" as const },
    { resolution: "480p" as const, duration: "4s", tier: "entry" as const },
    { resolution: "480p" as const, duration: "5s", tier: "entry" as const },
    { resolution: "480p" as const, duration: "10s", tier: "standard" as const },
    { resolution: "1080p" as const, duration: "3s", tier: "hd" as const },
    { resolution: "1080p" as const, duration: "5s", tier: "hd" as const },
    { resolution: "1080p" as const, duration: "10s", tier: "hd" as const }
  ].map((item) => ({
    ...item,
    falUsd: kling45CostUsd({ duration: item.duration, resolution: item.resolution }),
    credits: estimateGenerationCredits({
      mode: "video",
      provider: KLING_45_PROVIDER,
      duration: item.duration,
      resolution: item.resolution
    })
  }));
  return { rows };
}

export const KLING_45_MODEL_IDS = [
  kling45Endpoint("text-to-video"),
  kling45Endpoint("image-to-video"),
  kling45Endpoint("reference-to-video"),
  KLING_45_DRAFT_TO_VIDEO_ENDPOINT
] as const;
