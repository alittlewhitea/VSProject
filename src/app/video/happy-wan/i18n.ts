import { defaultLocale, isLocale, type Locale } from "../../../i18n/routing";

export type HappyWanPageCopy = {
  pageTitle: string;
  pageDescription: string;
  breadcrumbHome: string;
  breadcrumbVideo: string;
  eyebrow: string;
  heroTitlePrefix: string;
  heroTitleAccent: string;
  heroLead: string;
  heroDescription: string;
  ctaText: string;
  ctaImage: string;
  ctaReference: string;
  promoBanner: string;
  availability: string;
  jumpToFaq: string;
  visualHeader: string;
  visualBadge: string;
  flowSteps: readonly { title: string; subtitle: string; tag: string }[];
  visualPills: readonly string[];
  stats: readonly { value: string; label: string }[];
  nav: {
    examples: string;
    overview: string;
    capabilities: string;
    specifications: string;
    pricing: string;
    promptGuide: string;
    faq: string;
  };
  examplesEyebrow: string;
  examplesTitle: string;
  examplesDesc: string;
  examplesGalleryTitle: string;
  examplesSourceNote: string;
  heroDemoNote: string;
  viewPrompt: string;
  copyPrompt: string;
  copiedPrompt: string;
  tryPromptInStudio: string;
  overviewEyebrow: string;
  overviewTitle: string;
  overviewP1: string;
  overviewP2: string;
  features: readonly { number: string; title: string; body: string }[];
  capabilitiesEyebrow: string;
  capabilitiesTitle: string;
  capabilitiesDesc: string;
  useCases: readonly { title: string; body: string }[];
  specsEyebrow: string;
  specsTitle: string;
  specsDesc: string;
  specCol1: string;
  specCol2: string;
  specs: readonly [string, string][];
  pricingEyebrow: string;
  pricingTitle: string;
  pricingP1: string;
  pricingP2: string;
  pricingCta: string;
  pricingCardTitle: string;
  pricingCardPromoTag: string;
  pricingCardSub: string;
  creditsUnit: string;
  promptEyebrow: string;
  promptTitle: string;
  promptDesc: string;
  steps: readonly { title: string; body: string }[];
  promptCardLabel: string;
  promptCardTitle: string;
  promptCta: string;
  faqEyebrow: string;
  faqTitle: string;
  faqDesc: string;
  sourcesEyebrow: string;
  sourcesTitle: string;
  sourcesBody: string;
  sourceDocLabel: string;
  sourceOfficialWeb: string;
  sourceOfficialApi: string;
  sourceFalT2v: string;
  sourceFalI2v: string;
  sourceFalR2v: string;
  relatedTitle: string;
  relatedDesc: string;
  relatedT2v: string;
  relatedI2v: string;
  relatedR2v: string;
  relatedSeedance: string;
  relatedExamples: string;
};

const EN: HappyWanPageCopy = {
  pageTitle: "HappyWan AI Video Model: 45s Generation, 70 References, Pricing & FAQ | DreamFace",
  pageDescription:
    "Create videos with Alibaba ATH Lab’s HappyWan on DreamFace: up to 45s single-pass video, 70 multimodal references, first/last frame control, 30+ languages, and 50% off through Dec 14, 2026.",
  breadcrumbHome: "Home",
  breadcrumbVideo: "AI Video",
  eyebrow: "Alibaba ATH Lab · Released Dec 8, 2026",
  heroTitlePrefix: "HappyWan ",
  heroTitleAccent: "45s Video.",
  heroLead: "Infinite imagination, joyful creation — up to 45 seconds in a single pass.",
  heroDescription:
    "Built by Alibaba’s ATH Multimodal Generation Lab uniting the Wan and HappyHorse teams. Direct complete multi-shot scenes from text, start/end frames, or up to 70 image, video, and audio references with synchronized native audio.",
  ctaText: "Text to Video",
  ctaImage: "First & Last Frame I2V",
  ctaReference: "70-Asset Reference Video",
  promoBanner: "Launch 50% OFF through Dec 14, 2026 UTC · 480p 4s from 15 credits",
  availability: "Live now in DreamFace Studio via fal.ai · No subscription required.",
  jumpToFaq: "Read all 18 FAQs",
  visualHeader: "ALIBABA/HAPPY-WAN · 3 STUDIO WORKFLOWS",
  visualBadge: "50% OFF LAUNCH",
  flowSteps: [
    { title: "Text to Video", subtitle: "2–45s continuous story with native dialogue, SFX & music", tag: "480p–1080p" },
    { title: "Image to Video (Start & End Frames)", subtitle: "Anchor opening and closing keyframes cleanly", tag: "Start + End" },
    { title: "Reference to Video (Up to 70 Assets)", subtitle: "Lock character, scene, motion & voice with 50 imgs + 10 vids + 10 audios", tag: "70 Refs" }
  ],
  visualPills: ["45s Single Pass", "50 Images", "10 Videos", "10 Audios", "30+ Languages", "Native Audio"],
  stats: [
    { value: "45s", label: "single-pass video length" },
    { value: "70", label: "max multimodal references" },
    { value: "1080p", label: "plus 720p & 480p output" },
    { value: "30+", label: "languages & regional dialects" }
  ],
  nav: {
    examples: "Video Examples",
    overview: "Overview",
    capabilities: "Use Cases",
    specifications: "Specifications",
    pricing: "Pricing",
    promptGuide: "Prompt Guide",
    faq: "FAQ (18)"
  },
  examplesEyebrow: "Official Video Showcase",
  examplesTitle: "Watch 19 real HappyWan generations",
  examplesDesc: "Turn sound on — dialogue, music, SFX, and multi-shot camera work are generated together in one pass.",
  examplesGalleryTitle: "45-Second Full-Length Showcase",
  examplesSourceNote: "Official demonstrations & prompts published on fal.ai/happy-wan (not DreamFace user generations).",
  heroDemoNote: "Official HappyWan showcase · Tap play with sound",
  viewPrompt: "View Prompt",
  copyPrompt: "Copy Prompt",
  copiedPrompt: "Copied ✓",
  tryPromptInStudio: "Try in Studio",
  overviewEyebrow: "Official release overview",
  overviewTitle: "What makes HappyWan a leap beyond short clips?",
  overviewP1:
    "Unveiled by Alibaba’s ATH Multimodal Generation Lab on December 8, 2026 under the slogan “Infinite imagination, joyful creation,” HappyWan merges the Wan (Tongyi Wanxiang) and HappyHorse video research teams into one unified flagship model.",
  overviewP2:
    "Instead of stitching fragile 5-second shots together, HappyWan renders up to 45 seconds of cohesive, multi-shot video with synchronized dialogue, music, sound effects, and legible on-screen text in a single pass — while supporting up to 70 multimodal references including character sheets, multi-grid layouts, rough sketches, and 3D white-box previz.",
  features: [
    {
      number: "01",
      title: "45-second one-pass storytelling",
      body: "Generate complete commercials, short-drama scenes, and product stories up to 45 seconds without losing identity or lighting continuity across cuts."
    },
    {
      number: "02",
      title: "70-asset multimodal control",
      body: "Combine up to 50 images, 10 video clips, and 10 audio tracks — including sketches, blocking diagrams, and 3D clay/white-box previz — to lock every visual and vocal detail."
    },
    {
      number: "03",
      title: "Lifelike realism & 30+ languages",
      body: "Captures subtle skin texture, fabric reflections, micro-expressions, and physical motion alongside native speech, music, and on-screen text across 30+ global languages and dialects."
    }
  ],
  capabilitiesEyebrow: "Production workflows",
  capabilitiesTitle: "Built for commercials, short dramas & creator studios.",
  capabilitiesDesc: "Four real-world ways creators use HappyWan inside DreamFace Studio today.",
  useCases: [
    {
      title: "Short dramas & narrative reels",
      body: "Keep recurring characters, costumes, and voices steady across multi-shot 15–45s sequences using image and audio references."
    },
    {
      title: "E-commerce & brand commercials",
      body: "Pair product angles, brand layouts, and keyframe transitions to ship polished 9:16 or 16:9 ads with synchronized voiceover and music."
    },
    {
      title: "AI presenters & UGC creators",
      body: "Combine multi-angle portraits with spoken scripts and reference voices for consistent lifestyle, explainer, and multilingual creator videos."
    },
    {
      title: "Previz, clay renders & storyboards",
      body: "Feed rough sketches, multi-grid boards, or 3D white-box blocking clips into Reference mode to guide exact camera movement and staging."
    }
  ],
  specsEyebrow: "Technical specifications",
  specsTitle: "HappyWan specs & DreamFace Studio controls",
  specsDesc: "Verified capabilities wired directly to fal.ai’s official alibaba/happy-wan endpoints.",
  specCol1: "Specification",
  specCol2: "Capability & DreamFace setting",
  specs: [
    ["Developer", "Alibaba ATH Multimodal Generation Lab (uniting the Wan & HappyHorse teams)"],
    ["Release date", "December 7–8, 2026 (live now in DreamFace Studio via fal.ai)"],
    ["Official fal.ai model IDs", "alibaba/happy-wan/text-to-video · alibaba/happy-wan/image-to-video · alibaba/happy-wan/reference-to-video"],
    ["Single-pass duration", "2 to 45 seconds (DreamFace default: 4s for fast iteration; selectable up to 45s)"],
    ["Resolutions & aspect ratios", "480p (default), 720p, and 1080p · adaptive, 16:9, 9:16, 1:1, 4:3, 3:4, and 21:9"],
    ["First & last frame control", "Supported in Image-to-Video via start_image_url and optional end_image_url"],
    ["Multimodal reference limits", "Up to 70 total assets: 50 images, 10 video clips (≤45s total), and 10 audio files (≤45s total)"],
    ["Native audio & text", "Synchronized dialogue, background music, SFX, and on-screen text across 30+ languages & dialects"],
    ["Safety policy", "Mandatory server-side safety checker enabled on official API & DreamFace Studio"]
  ],
  pricingEyebrow: "Pay-as-you-go pricing",
  pricingTitle: "Start at 480p 4s with 50% launch savings.",
  pricingP1:
    "DreamFace passes fal.ai’s 50% launch discount directly through until December 14, 2026 (00:00 UTC). Short 480p clips (4s–5s) are priced at our entry tier so you can iterate fast without a subscription, while longer 6s–45s clips and 720p/1080p HD renders use transparent pay-as-you-go credit pricing.",
  pricingP2:
    "Reference images and reference audio tracks add zero extra surcharge. When reference video clips are included in Reference-to-Video, fal.ai bills reference video seconds alongside output duration, so DreamFace quotes conservatively before you click Generate.",
  pricingCta: "Try HappyWan in Studio",
  pricingCardTitle: "480p · 4-second video (default)",
  pricingCardPromoTag: "50% OFF until Dec 14, 2026 UTC",
  pricingCardSub: "No subscription · Non-expiring credits · Auto-refund on failure",
  creditsUnit: "credits",
  promptEyebrow: "Director prompt workflow",
  promptTitle: "How to get cinema-grade results in 3 steps",
  promptDesc: "Structure shots cleanly so HappyWan’s 45-second window and 70-asset conditioning work together.",
  steps: [
    {
      title: "Pick the right mode",
      body: "Use Text to Video for new scenes, Image to Video for exact start/end frame transitions, or Reference Video when locking characters, props, and voices."
    },
    {
      title: "Reference assets clearly with @",
      body: "In Reference mode, type @Image1, @Video1, or @Audio1 to assign each asset’s role — DreamFace formats them cleanly for HappyWan automatically."
    },
    {
      title: "Draft at 480p 4s, then scale up",
      body: "Test pacing and camera movement at 480p 4s first, then scale to 12s–45s or 720p/1080p once the direction feels right."
    }
  ],
  promptCardLabel: "Ready-to-run DreamFace prompt",
  promptCardTitle: "Golden-hour Parisian bakery shot",
  promptCta: "Open this prompt in Studio",
  faqEyebrow: "Complete Q&A",
  faqTitle: "HappyWan Frequently Asked Questions",
  faqDesc: "Everything creators and developers ask about HappyWan — release, spelling, model IDs, Seedance 2.5 & Wan 3 comparisons, HappyHorse lineage, API, and no-code usage.",
  sourcesEyebrow: "Official sources & availability",
  sourcesTitle: "Grounded in Alibaba’s release doc & live fal.ai endpoints.",
  sourcesBody:
    "Prepared by DreamFace on December 8, 2026 based on Alibaba ATH Lab’s official HappyWan launch document and fal.ai’s live endpoint schemas. All three workflows (Text to Video, Image to Video, and Reference to Video) are active right now in DreamFace Studio.",
  sourceDocLabel: "Alibaba ATH Lab official HappyWan release document ↗",
  sourceOfficialWeb: "HappyWan official experience portal (happywan.cn) ↗",
  sourceOfficialApi: "Alibaba Cloud Qianwen HappyWan API portal ↗",
  sourceFalT2v: "fal.ai — alibaba/happy-wan/text-to-video ↗",
  sourceFalI2v: "fal.ai — alibaba/happy-wan/image-to-video ↗",
  sourceFalR2v: "fal.ai — alibaba/happy-wan/reference-to-video ↗",
  relatedTitle: "Launch HappyWan in DreamFace",
  relatedDesc: "Open any workflow directly with HappyWan pre-selected.",
  relatedT2v: "HappyWan Text to Video",
  relatedI2v: "HappyWan First & Last Frame I2V",
  relatedR2v: "HappyWan 70-Asset Reference Video",
  relatedSeedance: "Compare with Seedance 2.5 Flash",
  relatedExamples: "Explore AI Video Examples"
};

const ZH_CN: HappyWanPageCopy = {
  pageTitle: "HappyWan 视频大模型：45 秒直出、70 组全模态参考、定价与 18 问全解析 | DreamFace",
  pageDescription:
    "在 DreamFace 立即体验阿里巴巴 ATH 实验室发布的 HappyWan：单次直出最长 45 秒视频、最多 70 组图/视频/音频全模态参考、首尾帧控制、30+ 语种与方言原生音频，12 月 14 日前限时 5 折。",
  breadcrumbHome: "首页",
  breadcrumbVideo: "AI 视频",
  eyebrow: "阿里巴巴 ATH 实验室 · 2026 年 12 月 8 日正式发布",
  heroTitlePrefix: "HappyWan ",
  heroTitleAccent: "45 秒直出。",
  heroLead: "万千想象，快乐发生——单次原生生成最长 45 秒连贯视频。",
  heroDescription:
    "由阿里巴巴 ATH 多模态生成实验室（合并通义万相 Wan 与 HappyHorse 团队）全新打造。支持文生视频、首尾帧图生视频及最多 70 组图/视频/音频全模态参考，一步直出音画同步的完整成片。",
  ctaText: "文生视频",
  ctaImage: "首尾帧图生视频",
  ctaReference: "70 组全模态参考",
  promoBanner: "2026 年 12 月 14 日 UTC 前限时 5 折 · 480p 4 秒仅需 15 积分",
  availability: "现已通过 fal.ai 全量上线 DreamFace 工作台 · 免订阅按次计费。",
  jumpToFaq: "查看 18 个常见问题",
  visualHeader: "ALIBABA/HAPPY-WAN · 三大工作流已上线",
  visualBadge: "限时 5 折",
  flowSteps: [
    { title: "文生视频（Text to Video）", subtitle: "2–45 秒完整叙事直出，原生同步对白、音效与配乐", tag: "480p–1080p" },
    { title: "首尾帧图生视频（Image to Video）", subtitle: "同时锁定首帧与可选尾帧，精准控制转场与运镜", tag: "首帧 + 尾帧" },
    { title: "全模态参考生视频（最多 70 组素材）", subtitle: "最多 50 图 + 10 视频 + 10 音频，跨镜头锁定角色、场景与音色", tag: "70 组参考" }
  ],
  visualPills: ["45 秒直出", "50 张参考图", "10 段参考视频", "10 条参考音频", "30+ 语种与方言", "音画同步"],
  stats: [
    { value: "45s", label: "单次原生直出时长" },
    { value: "70", label: "单次最多全模态参考" },
    { value: "1080p", label: "支持 480p / 720p / 1080p" },
    { value: "30+", label: "全球语言与方言直出" }
  ],
  nav: {
    examples: "官方视频示例",
    overview: "核心亮点",
    capabilities: "应用场景",
    specifications: "技术规格",
    pricing: "积分定价",
    promptGuide: "提示词指南",
    faq: "常见问题（18）"
  },
  examplesEyebrow: "官方样片直看",
  examplesTitle: "19 条 HappyWan 官方实测视频示例",
  examplesDesc: "建议开启声音播放——对白、配乐、环境音效与多镜头调度均为单次原生直出。",
  examplesGalleryTitle: "45 秒长片直出画廊",
  examplesSourceNote: "以上视频与提示词为 fal.ai/happy-wan 发布的官方模型展示样片，点击即可播放并展开原版 Prompt。",
  heroDemoNote: "HappyWan 官方样片 · 建议开声播放",
  viewPrompt: "查看原版 Prompt",
  copyPrompt: "复制 Prompt",
  copiedPrompt: "已复制 ✓",
  tryPromptInStudio: "带入 Studio 生成",
  overviewEyebrow: "官方发布解读",
  overviewTitle: "HappyWan 为什么让 AI 视频从“片段”迈向“成片”？",
  overviewP1:
    "2026 年 12 月 8 日，阿里巴巴 ATH 多模态生成实验室以“万千想象，快乐发生”为口号正式发布 HappyWan。它汇聚了通义万相（Wan）与 HappyHorse 两支核心视频团队的技术积累，是面向短剧、广告与社媒创作的新一代旗舰视频大模型。",
  overviewP2:
    "告别繁琐的 5 秒短片拼接，HappyWan 全球首次支持单次原生直出最长 45 秒高质量连贯视频，并开放最多 70 组全模态参考输入（兼容角色三视图、多宫格分镜、简笔草图、3D 白模预演、视频与音频），原生同步生成对白、配乐、音效与清晰屏幕文字。",
  features: [
    {
      number: "01",
      title: "45 秒长时直出，一次成片",
      body: "支持 2–45 秒自由设定，完整承载多镜头叙事、广告起承转合或剧情高潮，跨镜头保持角色、服装与光影稳定不漂移。"
    },
    {
      number: "02",
      title: "70 组全模态参考，精准可控",
      body: "单次可组合最多 50 张图片、10 段视频与 10 条音频，支持白模、站位图与多宫格参考，精细把控构图、走位、镜头运动与音色。"
    },
    {
      number: "03",
      title: "真实物理质感与 30+ 语种方言",
      body: "深度还原皮肤纹理、材质反光、微表情与真实肢体物理动态，同步输出 30 余种语言与方言的对白、背景音乐及画面文字。"
    }
  ],
  capabilitiesEyebrow: "高频生产场景",
  capabilitiesTitle: "专为短剧、品牌广告、电商与社媒创作者打造。",
  capabilitiesDesc: "在 DreamFace 工作台内即可直接落地的四大高频工作流。",
  useCases: [
    {
      title: "AI 短剧与多镜头叙事",
      body: "用多角度角色图与音色音频锁定主演形象，单次生成 15–45 秒完整剧情段落，告别频繁切镜导致的“换脸”问题。"
    },
    {
      title: "品牌 TCV 与电商产品广告",
      body: "上传商品多角度参考图并配合首尾帧控制，一键输出 9:16 竖屏或 16:9 横屏带配音配乐的商业宣传片。"
    },
    {
      title: "AI 虚拟达人与多语种口播",
      body: "结合人物参考照与指定语种脚本，稳定生成口型自然、画音同步的种草测评、知识科普与海外带货短视频。"
    },
    {
      title: "白模预演与分镜转正片",
      body: "导入草图、多宫格分镜或 3D 白模走位视频作为参考，直接转化为电影级实拍或风格化动画成片。"
    }
  ],
  specsEyebrow: "核心技术参数",
  specsTitle: "HappyWan 完整规格与 DreamFace 控制项",
  specsDesc: "与 fal.ai 官方 alibaba/happy-wan 接口完全对齐的实测能力参数。",
  specCol1: "规格项",
  specCol2: "能力与 DreamFace 工作台配置",
  specs: [
    ["研发团队", "阿里巴巴 ATH 多模态生成实验室（合并通义万相 Wan 与 HappyHorse 团队）"],
    ["发布时间", "2026 年 12 月 7–8 日（现已全量上线 DreamFace Studio）"],
    ["官方 fal.ai 模型 ID", "alibaba/happy-wan/text-to-video · alibaba/happy-wan/image-to-video · alibaba/happy-wan/reference-to-video"],
    ["单次生成时长", "2–45 秒（DreamFace 默认 4 秒方便低成本试稿，最高可选 45 秒）"],
    ["分辨率与画幅", "480p（默认）、720p、1080p · adaptive、16:9、9:16、1:1、4:3、3:4、21:9"],
    ["首尾帧控制", "图生视频支持 start_image_url 首帧与可选 end_image_url 尾帧"],
    ["全模态参考上限", "单次最多 70 组：50 张图片 + 10 段视频（合计 ≤45 秒）+ 10 条音频（合计 ≤45 秒）"],
    ["原生音画与文字", "原生直出角色对白、背景音乐、环境音效与屏幕文字，覆盖 30+ 语种与方言"],
    ["内容安全机制", "官方 API 与 DreamFace 服务端强制开启安全审核，保障合规创作"]
  ],
  pricingEyebrow: "透明按次积分计费",
  pricingTitle: "默认 480p 4 秒起步，限时 5 折直降给用户。",
  pricingP1:
    "2026 年 12 月 14 日 00:00 UTC 前，DreamFace 将 fal.ai 官方首发 5 折优惠直接让利给创作者。基础 480p 4–5 秒采用入门低价档方便快速试错，6–45 秒长视频及 720p/1080p 高清渲染按透明积分阶梯计费，全程免订阅。",
  pricingP2:
    "参考图片（最多 50 张）与参考音频（最多 10 条）均不额外加收费用；若在参考生视频中传入参考视频，fal.ai 会将参考视频时长与输出时长合并计费，提交前界面会精确展示所需积分。",
  pricingCta: "前往工作台立即体验",
  pricingCardTitle: "480p · 4 秒默认规格",
  pricingCardPromoTag: "2026 年 12 月 14 日 UTC 前限时 5 折",
  pricingCardSub: "免订阅 · 积分永久有效 · 生成失败自动全额退回",
  creditsUnit: "积分",
  promptEyebrow: "导演级创作技巧",
  promptTitle: "3 步拍出电影级 HappyWan 视频",
  promptDesc: "善用多模态参考与低成本试稿策略，省积分又稳出大片。",
  steps: [
    {
      title: "选对工作流模式",
      body: "从零创意选“文生视频”；要锁定开头和结尾画面选“首尾帧图生视频”；多角色、商品或白模控制选“参考生视频”。"
    },
    {
      title: "用 @ 精准指代素材",
      body: "在参考生视频输入框中键入 @Image1、@Video1 或 @Audio1 指定每个素材的用途，DreamFace 会自动转换为官方格式。"
    },
    {
      title: "先用 480p 4 秒试镜，再升高清长片",
      body: "先用 15 积分的 480p 4 秒快速验证运镜与节奏，满意后再切到 12–45 秒或 720p/1080p 出最终成片。"
    }
  ],
  promptCardLabel: "可直接运行的示例提示词",
  promptCardTitle: "晨光巴黎面包房质感短片",
  promptCta: "带入此提示词去生成",
  faqEyebrow: "18 问全解答",
  faqTitle: "HappyWan 常见问题解答",
  faqDesc: "覆盖创作者与开发者最关心的 18 个核心问题：发布时间、拼写与模型 ID、对比 Seedance 2.5 / Wan 3 / HappyHorse、是否开源免费、API 接入与免代码使用方式。",
  sourcesEyebrow: "官方资料与接入说明",
  sourcesTitle: "依据阿里官方发布文档与 fal.ai 线上接口编写。",
  sourcesBody:
    "本文由 DreamFace 于 2026 年 12 月 8 日依据阿里巴巴 ATH 实验室 HappyWan 官方发布文档与 fal.ai 线上模型 Schema 整理，文生视频、图生视频与参考生视频三大接口现已全部开放。",
  sourceDocLabel: "阿里巴巴 ATH 实验室 HappyWan 官方发布文档 ↗",
  sourceOfficialWeb: "HappyWan 官网体验入口（happywan.cn）↗",
  sourceOfficialApi: "千问 HappyWan 官方 API 申请入口 ↗",
  sourceFalT2v: "fal.ai — alibaba/happy-wan/text-to-video ↗",
  sourceFalI2v: "fal.ai — alibaba/happy-wan/image-to-video ↗",
  sourceFalR2v: "fal.ai — alibaba/happy-wan/reference-to-video ↗",
  relatedTitle: "在 DreamFace 启动 HappyWan",
  relatedDesc: "点击下方任一入口，自动选中 HappyWan 模型打开工作台。",
  relatedT2v: "HappyWan 文生视频",
  relatedI2v: "HappyWan 首尾帧图生视频",
  relatedR2v: "HappyWan 70 组全模态参考生视频",
  relatedSeedance: "对比 Seedance 2.5 Flash",
  relatedExamples: "浏览更多 AI 视频示例"
};

const ZH_TW: HappyWanPageCopy = {
  ...ZH_CN,
  pageTitle: "HappyWan 影片大模型：45 秒直出、70 組全模態參考、定價與 18 問全解析 | DreamFace",
  pageDescription:
    "在 DreamFace 立即體驗阿里巴巴 ATH 實驗室發布的 HappyWan：單次直出最長 45 秒影片、最多 70 組圖/影片/音訊全模態參考、首尾幀控制、30+ 語種與方言原生音訊，12 月 14 日前限時 5 折。",
  breadcrumbHome: "首頁",
  breadcrumbVideo: "AI 影片",
  eyebrow: "阿里巴巴 ATH 實驗室 · 2026 年 12 月 8 日正式發布",
  heroTitleAccent: "45 秒直出。",
  heroLead: "萬千想像，快樂發生——單次原生生成最長 45 秒連貫影片。",
  heroDescription:
    "由阿里巴巴 ATH 多模態生成實驗室（整合通義萬相 Wan 與 HappyHorse 團隊）打造。支援文生影片、首尾幀圖生影片與最多 70 組圖/影片/音訊全模態參考，一步直出影音同步成片。",
  ctaText: "文生影片",
  ctaImage: "首尾幀圖生影片",
  ctaReference: "70 組全模態參考",
  promoBanner: "2026 年 12 月 14 日 UTC 前限時 5 折 · 480p 4 秒只要 15 點數",
  availability: "現已透過 fal.ai 全面上線 DreamFace 工作台 · 免訂閱按次計費。",
  jumpToFaq: "查看 18 個常見問題",
  visualHeader: "ALIBABA/HAPPY-WAN · 三大工作流已上線",
  visualBadge: "限時 5 折",
  flowSteps: [
    { title: "文生影片（Text to Video）", subtitle: "2–45 秒完整敘事直出，原生同步對白、音效與配樂", tag: "480p–1080p" },
    { title: "首尾幀圖生影片（Image to Video）", subtitle: "同時鎖定首幀與選用尾幀，精準控制轉場與運鏡", tag: "首幀 + 尾幀" },
    { title: "全模態參考生影片（最多 70 組素材）", subtitle: "最多 50 圖 + 10 影片 + 10 音訊，跨鏡頭鎖定角色、場景與音色", tag: "70 組參考" }
  ],
  visualPills: ["45 秒直出", "50 張參考圖", "10 段參考影片", "10 條參考音訊", "30+ 語種與方言", "影音同步"],
  stats: [
    { value: "45s", label: "單次原生直出時長" },
    { value: "70", label: "單次最多全模態參考" },
    { value: "1080p", label: "支援 480p / 720p / 1080p" },
    { value: "30+", label: "全球語言與方言直出" }
  ],
  nav: {
    examples: "官方影片範例",
    overview: "核心亮點",
    capabilities: "應用場景",
    specifications: "技術規格",
    pricing: "點數定價",
    promptGuide: "提示詞指南",
    faq: "常見問題（18）"
  },
  examplesEyebrow: "官方樣片直看",
  examplesTitle: "19 支 HappyWan 官方實測影片範例",
  examplesDesc: "建議開啟聲音播放——對白、配樂、環境音效與多鏡頭調度均為單次原生直出。",
  examplesGalleryTitle: "45 秒長片直出畫廊",
  examplesSourceNote: "以上影片與提示詞為 fal.ai/happy-wan 發布的官方展示樣片，點擊即可播放並展開原版 Prompt。",
  heroDemoNote: "HappyWan 官方樣片 · 建議開聲播放",
  viewPrompt: "查看原版 Prompt",
  copyPrompt: "複製 Prompt",
  copiedPrompt: "已複製 ✓",
  tryPromptInStudio: "帶入 Studio 生成",
  overviewEyebrow: "官方發布解讀",
  overviewTitle: "HappyWan 為何讓 AI 影片從「片段」邁向「成片」？",
  pricingEyebrow: "透明按次點數計費",
  pricingTitle: "預設 480p 4 秒起步，限時 5 折直接回饋創作者。",
  pricingCta: "前往工作台立即體驗",
  pricingCardTitle: "480p · 4 秒預設規格",
  pricingCardPromoTag: "2026 年 12 月 14 日 UTC 前限時 5 折",
  pricingCardSub: "免訂閱 · 點數永久有效 · 生成失敗自動全額退還",
  creditsUnit: "點數",
  faqEyebrow: "18 問全解答",
  faqTitle: "HappyWan 常見問題解答",
  relatedTitle: "在 DreamFace 啟動 HappyWan",
  relatedT2v: "HappyWan 文生影片",
  relatedI2v: "HappyWan 首尾幀圖生影片",
  relatedR2v: "HappyWan 70 組全模態參考生影片",
  relatedSeedance: "對比 Seedance 2.5 Flash",
  relatedExamples: "瀏覽更多 AI 影片範例"
};

type LocaleOverride = Partial<Omit<HappyWanPageCopy, "nav">> & {
  nav?: Partial<HappyWanPageCopy["nav"]>;
};

const LOCALE_OVERRIDES: Partial<Record<Locale, LocaleOverride>> = {
  ja: {
    pageTitle: "HappyWan AI動画モデル：最大45秒直出力・70素材参照・料金＆FAQ | DreamFace",
    pageDescription:
      "Alibaba ATHラボの最新動画モデルHappyWanをDreamFaceで体験。最大45秒の単発生成、最大70件の画像・動画・音声参照、開始/終了フレーム制御、30以上の言語に対応。2026年12月14日まで50% OFF。",
    breadcrumbHome: "ホーム",
    breadcrumbVideo: "AI動画",
    eyebrow: "Alibaba ATH ラボ · 2026年12月8日リリース",
    heroTitleAccent: "45秒動画生成。",
    heroLead: "無限の想像を、楽しくカタチに — 最大45秒を一発生成。",
    heroDescription:
      "AlibabaのWanチームとHappyHorseチームが統合したATHマルチモーダル生成ラボによる最新モデル。テキスト、開始・終了フレーム、最大70件の画像・動画・音声リファレンスから音声同期動画を生成できます。",
    ctaText: "テキストから動画",
    ctaImage: "開始・終了フレーム I2V",
    ctaReference: "70素材リファレンス動画",
    promoBanner: "2026年12月14日 UTCまで発売記念 50% OFF · 480p 4秒 15クレジット〜",
    availability: "fal.ai経由でDreamFace Studioにて利用可能 · サブスク不要。",
    jumpToFaq: "全18件のFAQを読む",
    nav: { overview: "概要", capabilities: "活用シーン", specifications: "仕様", pricing: "料金", promptGuide: "プロンプト", faq: "FAQ (18)" },
    overviewEyebrow: "公式リリース概要",
    overviewTitle: "HappyWanが短いクリップを超えた理由",
    specsEyebrow: "技術仕様",
    specsTitle: "HappyWanの仕様とDreamFaceコントロール",
    pricingEyebrow: "従量課金クレジット",
    pricingTitle: "480p 4秒から手軽に開始、発売記念50% OFF。",
    pricingCta: "StudioでHappyWanを試す",
    creditsUnit: "クレジット",
    faqEyebrow: "全18問のQ&A",
    faqTitle: "HappyWan よくある質問",
    relatedTitle: "DreamFaceでHappyWanを開く"
  },
  ko: {
    pageTitle: "HappyWan AI 영상 모델: 최대 45초 생성, 70개 레퍼런스, 가격 및 FAQ | DreamFace",
    pageDescription:
      "Alibaba ATH Lab의 HappyWan을 DreamFace에서 바로 사용하세요. 단일 패스 최대 45초, 최대 70개 멀티모달 레퍼런스, 시작/종료 프레임, 30+ 언어 네이티브 오디오 지원. 2026년 12월 14일까지 50% 할인.",
    breadcrumbHome: "홈",
    breadcrumbVideo: "AI 영상",
    eyebrow: "Alibaba ATH Lab · 2026년 12월 8일 출시",
    heroTitleAccent: "45초 영상 생성.",
    heroLead: "무한한 상상, 즐거운 창작 — 한 번에 최대 45초 연속 영상 생성.",
    heroDescription:
      "Alibaba의 Wan 팀과 HappyHorse 팀이 합쳐진 ATH 멀티모달 생성 연구소의 플래그십 모델입니다. 텍스트, 시작/종료 프레임, 최대 70개의 이미지·영상·오디오 레퍼런스로 네이티브 오디오 영상을 제작합니다.",
    ctaText: "텍스트 → 영상",
    ctaImage: "시작/종료 프레임 I2V",
    ctaReference: "70개 레퍼런스 영상",
    promoBanner: "2026년 12월 14일 UTC까지 출시 기념 50% 할인 · 480p 4초 15크레딧부터",
    availability: "fal.ai 연동으로 DreamFace Studio에서 바로 사용 가능 · 구독 불필요.",
    jumpToFaq: "18개 FAQ 모두 보기",
    nav: { overview: "개요", capabilities: "활용 사례", specifications: "사양", pricing: "가격", promptGuide: "프롬프트", faq: "FAQ (18)" },
    overviewEyebrow: "공식 출시 개요",
    overviewTitle: "HappyWan이 짧은 클립의 한계를 넘는 이유",
    specsEyebrow: "기술 사양",
    specsTitle: "HappyWan 스펙 및 DreamFace 설정",
    pricingEyebrow: "종량제 크레딧 요금",
    pricingTitle: "480p 4초부터 50% 출시 할인으로 시작하세요.",
    pricingCta: "Studio에서 HappyWan 사용하기",
    creditsUnit: "크레딧",
    faqEyebrow: "18개 핵심 Q&A",
    faqTitle: "HappyWan 자주 묻는 질문",
    relatedTitle: "DreamFace에서 HappyWan 시작하기"
  },
  es: {
    pageTitle: "Modelo de Video IA HappyWan: 45s en una pasada, 70 referencias y FAQ | DreamFace",
    pageDescription:
      "Crea videos con HappyWan de Alibaba ATH Lab en DreamFace: hasta 45s continuos, 70 referencias multimodales, primer/último fotograma, audio nativo en 30+ idiomas y 50% de descuento hasta el 14 de dic de 2026.",
    breadcrumbHome: "Inicio",
    breadcrumbVideo: "Video IA",
    eyebrow: "Alibaba ATH Lab · Lanzado el 8 de dic de 2026",
    heroTitleAccent: "Video 45s.",
    heroLead: "Imaginación infinita, creación alegre — hasta 45 segundos en una sola pasada.",
    heroDescription:
      "Desarrollado por el Laboratorio Multimodal ATH de Alibaba uniendo los equipos Wan y HappyHorse. Genera escenas completas desde texto, fotogramas inicial/final o hasta 70 referencias de imagen, video y audio.",
    ctaText: "Texto a Video",
    ctaImage: "Imagen a Video (Inicio/Fin)",
    ctaReference: "Video con 70 Referencias",
    promoBanner: "50% OFF de lanzamiento hasta el 14 dic 2026 UTC · 480p 4s desde 15 créditos",
    availability: "Disponible en DreamFace Studio vía fal.ai · Sin suscripción.",
    jumpToFaq: "Ver las 18 preguntas frecuentes",
    nav: { overview: "Resumen", capabilities: "Casos de uso", specifications: "Especificaciones", pricing: "Precios", promptGuide: "Prompts", faq: "FAQ (18)" },
    overviewEyebrow: "Resumen del lanzamiento",
    overviewTitle: "¿Por qué HappyWan supera los clips cortos?",
    specsEyebrow: "Especificaciones técnicas",
    specsTitle: "Especificaciones de HappyWan en DreamFace",
    pricingEyebrow: "Precios por uso",
    pricingTitle: "Empieza en 480p 4s con 50% de descuento.",
    pricingCta: "Probar HappyWan en Studio",
    creditsUnit: "créditos",
    faqEyebrow: "Preguntas y respuestas",
    faqTitle: "Preguntas frecuentes sobre HappyWan",
    relatedTitle: "Abrir HappyWan en DreamFace"
  },
  fr: {
    pageTitle: "Modèle Vidéo IA HappyWan : 45s en une passe, 70 références & FAQ | DreamFace",
    pageDescription:
      "Créez des vidéos avec HappyWan d’Alibaba ATH Lab dans DreamFace : jusqu’à 45s en une passe, 70 références multimodales, première/dernière image, audio natif en 30+ langues et -50% jusqu’au 14 déc 2026.",
    breadcrumbHome: "Accueil",
    breadcrumbVideo: "Vidéo IA",
    eyebrow: "Alibaba ATH Lab · Lancé le 8 déc 2026",
    heroTitleAccent: "Vidéo 45s.",
    heroLead: "Imagination infinie, création joyeuse — jusqu’à 45 secondes d’un seul tenant.",
    heroDescription:
      "Conçu par le laboratoire multimodal ATH d’Alibaba réunissant les équipes Wan et HappyHorse. Créez des séquences complètes depuis du texte, une image début/fin ou jusqu’à 70 références image, vidéo et audio.",
    ctaText: "Texte en Vidéo",
    ctaImage: "Image en Vidéo (Début/Fin)",
    ctaReference: "Vidéo 70 Références",
    promoBanner: "-50% lancement jusqu’au 14 déc 2026 UTC · 480p 4s dès 15 crédits",
    availability: "Disponible dans DreamFace Studio via fal.ai · Sans abonnement.",
    jumpToFaq: "Lire les 18 questions FAQ",
    nav: { overview: "Aperçu", capabilities: "Cas d’usage", specifications: "Spécifications", pricing: "Tarifs", promptGuide: "Prompts", faq: "FAQ (18)" },
    overviewEyebrow: "Présentation officielle",
    overviewTitle: "Pourquoi HappyWan dépasse les clips courts ?",
    specsEyebrow: "Fiche technique",
    specsTitle: "Spécifications HappyWan dans DreamFace",
    pricingEyebrow: "Tarification à l’usage",
    pricingTitle: "Démarrez en 480p 4s avec -50% au lancement.",
    pricingCta: "Essayer HappyWan dans Studio",
    creditsUnit: "crédits",
    faqEyebrow: "Questions fréquentes",
    faqTitle: "FAQ HappyWan (18 questions)",
    relatedTitle: "Lancer HappyWan sur DreamFace"
  },
  de: {
    pageTitle: "HappyWan KI-Videomodell: 45s Generierung, 70 Referenzen, Preise & FAQ | DreamFace",
    pageDescription:
      "Erstelle Videos mit Alibaba ATH Labs HappyWan in DreamFace: bis zu 45s am Stück, 70 multimodale Referenzen, Start-/Endframe-Steuerung, 30+ Sprachen und 50% Rabatt bis 14. Dez 2026.",
    breadcrumbHome: "Startseite",
    breadcrumbVideo: "KI-Video",
    eyebrow: "Alibaba ATH Lab · Veröffentlicht am 8. Dez 2026",
    heroTitleAccent: "45s Video.",
    heroLead: "Grenzenlose Fantasie, mühelose Videos — bis zu 45 Sekunden in einem Durchgang.",
    heroDescription:
      "Entwickelt vom Alibaba ATH Multimodal Lab aus den vereinten Teams von Wan und HappyHorse. Erzeuge zusammenhängende Szenen aus Text, Start-/Endbildern oder bis zu 70 Bild-, Video- und Audioreferenzen.",
    ctaText: "Text zu Video",
    ctaImage: "Start- & Endframe I2V",
    ctaReference: "70-Asset Referenz-Video",
    promoBanner: "50% Launch-Rabatt bis 14. Dez 2026 UTC · 480p 4s ab 15 Credits",
    availability: "Jetzt live im DreamFace Studio über fal.ai · Kein Abo erforderlich.",
    jumpToFaq: "Alle 18 FAQs lesen",
    nav: { overview: "Überblick", capabilities: "Anwendungen", specifications: "Spezifikationen", pricing: "Preise", promptGuide: "Prompt-Guide", faq: "FAQ (18)" },
    overviewEyebrow: "Release-Überblick",
    overviewTitle: "Warum HappyWan über kurze Clips hinausgeht",
    specsEyebrow: "Technische Daten",
    specsTitle: "HappyWan Spezifikationen & Studio-Optionen",
    pricingEyebrow: "Pay-as-you-go Credits",
    pricingTitle: "Starte in 480p 4s mit 50% Launch-Rabatt.",
    pricingCta: "HappyWan im Studio testen",
    creditsUnit: "Credits",
    faqEyebrow: "Häufige Fragen",
    faqTitle: "HappyWan FAQ (18 Fragen)",
    relatedTitle: "HappyWan in DreamFace öffnen"
  },
  "pt-BR": {
    pageTitle: "Modelo de Vídeo IA HappyWan: 45s contínuos, 70 referências e FAQ | DreamFace",
    pageDescription:
      "Crie vídeos com o HappyWan da Alibaba ATH Lab no DreamFace: até 45s em uma passagem, 70 referências multimodais, quadro inicial/final, áudio nativo em 30+ idiomas e 50% OFF até 14 dez 2026.",
    breadcrumbHome: "Início",
    breadcrumbVideo: "Vídeo IA",
    eyebrow: "Alibaba ATH Lab · Lançado em 8 de dez de 2026",
    heroTitleAccent: "Vídeo 45s.",
    heroLead: "Imaginação infinita, criação divertida — até 45 segundos em uma única geração.",
    heroDescription:
      "Criado pelo Alibaba ATH Multimodal Lab unindo as equipes Wan e HappyHorse. Produza cenas completas a partir de texto, quadros inicial/final ou até 70 referências de imagem, vídeo e áudio.",
    ctaText: "Texto para Vídeo",
    ctaImage: "Quadro Inicial/Final I2V",
    ctaReference: "Vídeo com 70 Referências",
    promoBanner: "50% OFF de lançamento até 14 dez 2026 UTC · 480p 4s a partir de 15 créditos",
    availability: "Disponível no DreamFace Studio via fal.ai · Sem assinatura.",
    jumpToFaq: "Ler todas as 18 FAQs",
    nav: { overview: "Visão geral", capabilities: "Casos de uso", specifications: "Especificações", pricing: "Preços", promptGuide: "Prompts", faq: "FAQ (18)" },
    overviewEyebrow: "Resumo do lançamento",
    overviewTitle: "Por que o HappyWan vai além de clipes curtos?",
    specsEyebrow: "Ficha técnica",
    specsTitle: "Especificações do HappyWan no DreamFace",
    pricingEyebrow: "Créditos sob demanda",
    pricingTitle: "Comece em 480p 4s com 50% de desconto.",
    pricingCta: "Testar HappyWan no Studio",
    creditsUnit: "créditos",
    faqEyebrow: "Perguntas e respostas",
    faqTitle: "Perguntas Frequentes sobre HappyWan",
    relatedTitle: "Abrir HappyWan no DreamFace"
  },
  ru: {
    pageTitle: "Видеомодель HappyWan ИИ: до 45 сек, 70 референсов, цены и FAQ | DreamFace",
    pageDescription:
      "Создавайте видео с HappyWan от Alibaba ATH Lab в DreamFace: до 45 секунд за один проход, 70 мультимодальных референсов, начальный и конечный кадры, 30+ языков и скидка 50% до 14 дек 2026.",
    breadcrumbHome: "Главная",
    breadcrumbVideo: "ИИ-видео",
    eyebrow: "Alibaba ATH Lab · Релиз 8 дек 2026",
    heroTitleAccent: "Видео 45с.",
    heroLead: "Безграничное воображение — до 45 секунд связного видео за один проход.",
    heroDescription:
      "Разработано лабораторией Alibaba ATH Multimodal Lab (объединение команд Wan и HappyHorse). Генерация из текста, первого/последнего кадра или до 70 референсов (изображения, видео, аудио) с синхронным звуком.",
    ctaText: "Текст в видео",
    ctaImage: "Начальный/конечный кадр",
    ctaReference: "Видео по 70 референсам",
    promoBanner: "Скидка 50% до 14 дек 2026 UTC · 480p 4с от 15 кредитов",
    availability: "Доступно в DreamFace Studio через fal.ai · Без подписки.",
    jumpToFaq: "Читать все 18 вопросов FAQ",
    nav: { overview: "Обзор", capabilities: "Сценарии", specifications: "Характеристики", pricing: "Цены", promptGuide: "Промпты", faq: "FAQ (18)" },
    overviewEyebrow: "Официальный релиз",
    overviewTitle: "Почему HappyWan превосходит короткие клипы?",
    specsEyebrow: "Технические характеристики",
    specsTitle: "Параметры HappyWan в DreamFace",
    pricingEyebrow: "Оплата по факту",
    pricingTitle: "Начните с 480p 4с со скидкой 50%.",
    pricingCta: "Попробовать HappyWan в Studio",
    creditsUnit: "кредитов",
    faqEyebrow: "Ответы на вопросы",
    faqTitle: "Частые вопросы о HappyWan",
    relatedTitle: "Открыть HappyWan в DreamFace"
  },
  vi: {
    pageTitle: "Mô hình Video AI HappyWan: Tạo 45 giây, 70 tệp tham chiếu & FAQ | DreamFace",
    pageDescription:
      "Tạo video bằng HappyWan của Alibaba ATH Lab trên DreamFace: tối đa 45 giây một lần, 70 tham chiếu đa phương thức, khung hình đầu/cuối, âm thanh gốc 30+ ngôn ngữ và giảm 50% đến 14/12/2026.",
    breadcrumbHome: "Trang chủ",
    breadcrumbVideo: "Video AI",
    eyebrow: "Alibaba ATH Lab · Ra mắt 8/12/2026",
    heroTitleAccent: "Video 45s.",
    heroLead: "Trí tưởng tượng vô hạn — tạo video liền mạch dài tới 45 giây trong một lần.",
    heroDescription:
      "Được phát triển bởi phòng thí nghiệm đa phương thức Alibaba ATH (hợp nhất đội ngũ Wan và HappyHorse). Hỗ trợ văn bản, khung hình đầu/cuối và tối đa 70 ảnh, video, âm thanh tham chiếu.",
    ctaText: "Văn bản thành Video",
    ctaImage: "Ảnh đầu & cuối I2V",
    ctaReference: "Video 70 tham chiếu",
    promoBanner: "Giảm 50% ra mắt đến 14/12/2026 UTC · 480p 4s từ 15 tín dụng",
    availability: "Đã có trên DreamFace Studio qua fal.ai · Không cần đăng ký gói tháng.",
    jumpToFaq: "Xem đủ 18 câu hỏi FAQ",
    nav: { overview: "Tổng quan", capabilities: "Ứng dụng", specifications: "Thông số", pricing: "Bảng giá", promptGuide: "Prompt", faq: "FAQ (18)" },
    overviewEyebrow: "Tổng quan ra mắt",
    overviewTitle: "Vì sao HappyWan vượt xa các clip ngắn?",
    specsEyebrow: "Thông số kỹ thuật",
    specsTitle: "Thông số HappyWan trên DreamFace",
    pricingEyebrow: "Tính phí theo lượt",
    pricingTitle: "Bắt đầu ở 480p 4s với ưu đãi giảm 50%.",
    pricingCta: "Dùng thử HappyWan trong Studio",
    creditsUnit: "tín dụng",
    faqEyebrow: "Hỏi & Đáp",
    faqTitle: "Câu hỏi thường gặp về HappyWan",
    relatedTitle: "Mở HappyWan trên DreamFace"
  },
  th: {
    pageTitle: "โมเดลวิดีโอ AI HappyWan: สร้างยาว 45 วินาที 70 สื่ออ้างอิง และ FAQ | DreamFace",
    pageDescription:
      "สร้างวิดีโอด้วย HappyWan จาก Alibaba ATH Lab บน DreamFace: สร้างรวดเดียวสูงสุด 45 วินาที รองรับสื่ออ้างอิง 70 รายการ เฟรมต้น/ท้าย เสียงในตัวกว่า 30 ภาษา ลด 50% ถึง 14 ธ.ค. 2026",
    breadcrumbHome: "หน้าแรก",
    breadcrumbVideo: "วิดีโอ AI",
    eyebrow: "Alibaba ATH Lab · เปิดตัว 8 ธ.ค. 2026",
    heroTitleAccent: "วิดีโอ 45 วิ",
    heroLead: "จินตนาการไร้ขีดจำกัด — สร้างวิดีโอต่อเนื่องสูงสุด 45 วินาทีในครั้งเดียว",
    heroDescription:
      "พัฒนาโดย Alibaba ATH Multimodal Lab ที่ผสานทีม Wan และ HappyHorse รองรับข้อความ เฟรมต้น-ท้าย และสื่ออ้างอิงสูงสุด 70 รายการ (ภาพ วิดีโอ เสียง) พร้อมเสียงซิงค์ในตัว",
    ctaText: "ข้อความเป็นวิดีโอ",
    ctaImage: "ภาพต้น-ท้าย I2V",
    ctaReference: "วิดีโออ้างอิง 70 สื่อ",
    promoBanner: "ลด 50% ช่วงเปิดตัวถึง 14 ธ.ค. 2026 UTC · 480p 4 วิ เริ่มต้น 15 เครดิต",
    availability: "ใช้งานได้แล้วใน DreamFace Studio ผ่าน fal.ai · ไม่ต้องสมัครรายเดือน",
    jumpToFaq: "อ่านคำถามที่พบบ่อยทั้ง 18 ข้อ",
    nav: { overview: "ภาพรวม", capabilities: "การใช้งาน", specifications: "สเปก", pricing: "ราคา", promptGuide: "พรอมต์", faq: "FAQ (18)" },
    overviewEyebrow: "ภาพรวมการเปิดตัว",
    overviewTitle: "ทำไม HappyWan ถึงก้าวข้ามคลิปสั้นแบบเดิม?",
    specsEyebrow: "สเปกทางเทคนิค",
    specsTitle: "สเปก HappyWan และการตั้งค่าใน DreamFace",
    pricingEyebrow: "จ่ายตามจริง",
    pricingTitle: "เริ่มที่ 480p 4 วินาที พร้อมส่วนลดเปิดตัว 50%",
    pricingCta: "ลองใช้ HappyWan ใน Studio",
    creditsUnit: "เครดิต",
    faqEyebrow: "คำถามที่พบบ่อย",
    faqTitle: "คำถามที่พบบ่อยเกี่ยวกับ HappyWan",
    relatedTitle: "เปิด HappyWan ใน DreamFace"
  },
  nl: {
    pageTitle: "HappyWan AI-videomodel: 45s generatie, 70 referenties, prijzen & FAQ | DreamFace",
    pageDescription:
      "Maak video’s met HappyWan van Alibaba ATH Lab in DreamFace: tot 45s in één keer, 70 multimodale referenties, begin-/eindframe, 30+ talen en 50% korting tot 14 dec 2026.",
    breadcrumbHome: "Home",
    breadcrumbVideo: "AI-video",
    eyebrow: "Alibaba ATH Lab · Uitgebracht op 8 dec 2026",
    heroTitleAccent: "45s Video.",
    heroLead: "Eindeloze verbeelding — tot 45 seconden aaneengesloten video in één keer.",
    heroDescription:
      "Ontwikkeld door Alibaba’s ATH Multimodal Lab uit de verenigde Wan- en HappyHorse-teams. Genereer complete scènes uit tekst, start-/eindframes of tot 70 beeld-, video- en audioreferenties.",
    ctaText: "Tekst naar Video",
    ctaImage: "Begin- & Eindframe I2V",
    ctaReference: "70-Asset Referentievideo",
    promoBanner: "50% lanceringskorting tot 14 dec 2026 UTC · 480p 4s vanaf 15 credits",
    availability: "Nu live in DreamFace Studio via fal.ai · Geen abonnement nodig.",
    jumpToFaq: "Bekijk alle 18 veelgestelde vragen",
    nav: { overview: "Overzicht", capabilities: "Toepassingen", specifications: "Specificaties", pricing: "Prijzen", promptGuide: "Prompts", faq: "FAQ (18)" },
    overviewEyebrow: "Release-overzicht",
    overviewTitle: "Waarom HappyWan verder gaat dan korte clips",
    specsEyebrow: "Technische specificaties",
    specsTitle: "HappyWan specificaties in DreamFace",
    pricingEyebrow: "Pay-as-you-go credits",
    pricingTitle: "Start op 480p 4s met 50% lanceringskorting.",
    pricingCta: "Probeer HappyWan in Studio",
    creditsUnit: "credits",
    faqEyebrow: "Veelgestelde vragen",
    faqTitle: "HappyWan FAQ (18 vragen)",
    relatedTitle: "Start HappyWan in DreamFace"
  },
  it: {
    pageTitle: "Modello Video IA HappyWan: 45s in un passaggio, 70 riferimenti e FAQ | DreamFace",
    pageDescription:
      "Crea video con HappyWan di Alibaba ATH Lab su DreamFace: fino a 45s continui, 70 riferimenti multimodali, primo/ultimo fotogramma, audio nativo in 30+ lingue e 50% di sconto fino al 14 dic 2026.",
    breadcrumbHome: "Home",
    breadcrumbVideo: "Video IA",
    eyebrow: "Alibaba ATH Lab · Rilasciato l’8 dic 2026",
    heroTitleAccent: "Video 45s.",
    heroLead: "Immaginazione infinita — fino a 45 secondi di video continuo in un solo passaggio.",
    heroDescription:
      "Sviluppato da Alibaba ATH Multimodal Lab unendo i team Wan e HappyHorse. Dirigi scene complete da testo, fotogrammi iniziale/finale o fino a 70 riferimenti tra immagini, video e audio.",
    ctaText: "Testo in Video",
    ctaImage: "Primo & Ultimo Frame I2V",
    ctaReference: "Video con 70 Riferimenti",
    promoBanner: "50% OFF di lancio fino al 14 dic 2026 UTC · 480p 4s da 15 crediti",
    availability: "Disponibile su DreamFace Studio tramite fal.ai · Senza abbonamento.",
    jumpToFaq: "Leggi tutte le 18 FAQ",
    nav: { overview: "Panoramica", capabilities: "Casi d’uso", specifications: "Specifiche", pricing: "Prezzi", promptGuide: "Prompt", faq: "FAQ (18)" },
    overviewEyebrow: "Panoramica del rilascio",
    overviewTitle: "Perché HappyWan supera le clip brevi?",
    specsEyebrow: "Specifiche tecniche",
    specsTitle: "Specifiche di HappyWan su DreamFace",
    pricingEyebrow: "Crediti a consumo",
    pricingTitle: "Inizia in 480p 4s con il 50% di sconto.",
    pricingCta: "Prova HappyWan in Studio",
    creditsUnit: "crediti",
    faqEyebrow: "Domande frequenti",
    faqTitle: "FAQ HappyWan (18 domande)",
    relatedTitle: "Apri HappyWan su DreamFace"
  },
  ar: {
    pageTitle: "نموذج فيديو HappyWan بالذكاء الاصطناعي: 45 ثانية و70 مرجعاً والأسئلة الشائعة | DreamFace",
    pageDescription:
      "أنشئ فيديوهات باستخدام HappyWan من مختبر Alibaba ATH على DreamFace: حتى 45 ثانية دفعة واحدة، 70 مرجعاً متعدد الوسائط، إطار البداية والنهاية، صوت أصلي بأكثر من 30 لغة وخصم 50% حتى 14 ديسمبر 2026.",
    breadcrumbHome: "الرئيسية",
    breadcrumbVideo: "فيديو الذكاء الاصطناعي",
    eyebrow: "مختبر Alibaba ATH · أُطلق في 8 ديسمبر 2026",
    heroTitleAccent: "فيديو 45 ثانية.",
    heroLead: "خيال لا محدود وإبداع ممتع — حتى 45 ثانية متصلة في تمريرة واحدة.",
    heroDescription:
      "طُوّر في مختبر Alibaba ATH للوسائط المتعددة بدمج فريقي Wan وHappyHorse. أنشئ مشاهد كاملة من النص أو إطاري البداية والنهاية أو حتى 70 مرجعاً من الصور والفيديو والصوت مع صوت متزامن أصلي.",
    ctaText: "نص إلى فيديو",
    ctaImage: "صورة إلى فيديو (بداية/نهاية)",
    ctaReference: "فيديو بـ 70 مرجعاً",
    promoBanner: "خصم 50% للإطلاق حتى 14 ديسمبر 2026 UTC · دقة 480p لمدة 4 ثوانٍ من 15 رصيداً",
    availability: "متاح الآن في DreamFace Studio عبر fal.ai · بدون اشتراك.",
    jumpToFaq: "اقرأ جميع الأسئلة الـ 18",
    nav: { overview: "نظرة عامة", capabilities: "حالات الاستخدام", specifications: "المواصفات", pricing: "الأسعار", promptGuide: "دليل الأوامر", faq: "الأسئلة (18)" },
    overviewEyebrow: "نظرة عامة على الإصدار",
    overviewTitle: "لماذا يتفوق HappyWan على المقاطع القصيرة؟",
    specsEyebrow: "المواصفات التقنية",
    specsTitle: "مواصفات HappyWan وإعدادات DreamFace",
    pricingEyebrow: "الدفع حسب الاستخدام",
    pricingTitle: "ابدأ بدقة 480p لمدة 4 ثوانٍ مع خصم 50%.",
    pricingCta: "جرّب HappyWan في الاستوديو",
    creditsUnit: "رصيد",
    faqEyebrow: "الأسئلة والأجوبة",
    faqTitle: "الأسئلة الشائعة حول HappyWan",
    relatedTitle: "افتح HappyWan في DreamFace"
  },
  he: {
    pageTitle: "מודל הווידאו HappyWan AI: עד 45 שניות, 70 רפרנסים, מחירים ושאלות נפוצות | DreamFace",
    pageDescription:
      "צרו סרטונים עם HappyWan של Alibaba ATH Lab ב-DreamFace: עד 45 שניות במעבר אחד, 70 קובצי ייחוס מולטימודאליים, פריים התחלה וסיום, שמע מובנה ב-30+ שפות ו-50% הנחה עד 14 בדצמבר 2026.",
    breadcrumbHome: "בית",
    breadcrumbVideo: "וידאו AI",
    eyebrow: "Alibaba ATH Lab · הושק ב-8 בדצמבר 2026",
    heroTitleAccent: "וידאו 45 שניות.",
    heroLead: "דמיון אינסופי, יצירה מהנה — עד 45 שניות רציפות בהפקה אחת.",
    heroDescription:
      "פותח במעבדת Alibaba ATH Multimodal תוך איחוד צוותי Wan ו-HappyHorse. הפיקו סצנות שלמות מטקסט, פריים פתיחה וסיום או עד 70 קובצי ייחוס של תמונות, וידאו ושמע עם סנכרון אודיו מובנה.",
    ctaText: "טקסט לווידאו",
    ctaImage: "פריים פתיחה וסיום I2V",
    ctaReference: "וידאו עם 70 רפרנסים",
    promoBanner: "50% הנחת השקה עד 14 בדצמבר 2026 UTC · 480p ל-4 שניות החל מ-15 קרדיטים",
    availability: "זמין כעת ב-DreamFace Studio דרך fal.ai · ללא מנוי.",
    jumpToFaq: "קראו את כל 18 השאלות",
    nav: { overview: "סקירה", capabilities: "שימושים", specifications: "מפרט", pricing: "מחירים", promptGuide: "פרומפטים", faq: "שאלות (18)" },
    overviewEyebrow: "סקירת ההשקה",
    overviewTitle: "למה HappyWan קופץ מעבר לקליפים קצרים?",
    specsEyebrow: "מפרט טכני",
    specsTitle: "מפרט HappyWan והגדרות DreamFace",
    pricingEyebrow: "תשלום לפי שימוש",
    pricingTitle: "התחילו ב-480p ל-4 שניות עם 50% הנחה.",
    pricingCta: "נסו את HappyWan בסטודיו",
    creditsUnit: "קרדיטים",
    faqEyebrow: "שאלות ותשובות",
    faqTitle: "שאלות נפוצות על HappyWan",
    relatedTitle: "פתחו את HappyWan ב-DreamFace"
  }
};

export function getHappyWanPageCopy(rawLocale?: string | null): { locale: Locale; copy: HappyWanPageCopy } {
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  if (locale === "zh-CN") return { locale, copy: ZH_CN };
  if (locale === "zh-TW") return { locale, copy: ZH_TW };
  const override = LOCALE_OVERRIDES[locale];
  if (!override) return { locale, copy: EN };
  return {
    locale,
    copy: {
      ...EN,
      ...override,
      nav: { ...EN.nav, ...(override.nav || {}) }
    }
  };
}
