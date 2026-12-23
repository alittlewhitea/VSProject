import { defaultLocale, isLocale, type Locale } from "../../../i18n/routing";

export type MuseVideo2PageCopy = {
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
  examplesWorkflowTitle: string;
  examplesResearchTitle: string;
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
  entryTierBadge: string;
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
  sourceBlogLabel: string;
  sourceFalT2v: string;
  sourceFalI2v: string;
  sourceFalR2v: string;
  relatedTitle: string;
  relatedDesc: string;
  relatedT2v: string;
  relatedI2v: string;
  relatedR2v: string;
  relatedHappyWan: string;
  relatedExamples: string;
};

const EN: MuseVideo2PageCopy = {
  pageTitle: "Meta Muse Video 2: Synchronized Audio, 20 Image Refs, 4–30s Pricing & FAQ | DreamFace",
  pageDescription:
    "Generate videos with Meta Muse Video 2 on DreamFace: 4–30s 720p clips with synchronized audio & dialogue, up to 20 reference images + 5 audio clips, 6 aspect ratios, and 50% OFF through Jan 1, 2027 (4s from 24 credits).",
  breadcrumbHome: "Home",
  breadcrumbVideo: "AI Video",
  eyebrow: "Meta AI Research · Released Dec 16, 2026",
  heroTitlePrefix: "Meta Muse ",
  heroTitleAccent: "Video 2.",
  heroLead: "Joint audio-video storytelling — 4 to 30 seconds with up to 20 visual references.",
  heroDescription:
    "Built by Meta for short-form video, ads, and storyboards. Direct scenes with synchronized dialogue, foley, and music from text prompts, a first frame, or up to 20 reference images and 5 voice/music clips in one unified pipeline.",
  ctaText: "Text to Video",
  ctaImage: "Image to Video",
  ctaReference: "20-Image Reference Video",
  promoBanner: "50% OFF through Jan 1, 2027 UTC · 720p 4s from 24 credits (at cost) · Native audio included",
  availability: "Live now in DreamFace Studio via fal.ai · No subscription required.",
  jumpToFaq: "Read all 10 FAQs",
  visualHeader: "META/MUSE-VIDEO-2 · 3 STUDIO WORKFLOWS",
  visualBadge: "50% OFF · JAN 1",
  flowSteps: [
    { title: "Text to Video", subtitle: "4–30s scenes with synchronized dialogue, foley & music", tag: "6 Ratios" },
    { title: "Image to Video", subtitle: "Animate any opening frame with camera & expression direction", tag: "First Frame" },
    { title: "Reference to Video", subtitle: "Cite @Image1..@Image20 and @Audio1..@Audio5 directly in prompt", tag: "20 Img + 5 Aud" }
  ],
  visualPills: ["4–30s Single Pass", "720p + Native Audio", "20 Reference Images", "5 Voice / Music Clips", "6 Aspect Ratios", "Break-Even 4s"],
  stats: [
    { value: "4–30s", label: "configurable clip duration" },
    { value: "20 + 5", label: "max image & audio references" },
    { value: "6", label: "aspect ratios (16:9 to 21:9)" },
    { value: "$0.04/s", label: "50% OFF thru Jan 1 (24 cr / 4s)" }
  ],
  nav: {
    examples: "Video Demos",
    overview: "Research Overview",
    capabilities: "Use Cases",
    specifications: "Specifications",
    pricing: "Pricing",
    promptGuide: "Prompt Guide",
    faq: "FAQ (10)"
  },
  examplesEyebrow: "Live Cloudflare R2 Showcase",
  examplesTitle: "Watch real Meta Muse Video 2 outputs with native audio",
  examplesDesc:
    "Unmute to hear synchronized dialogue, room acoustics, and musical scoring generated jointly alongside the frames — covering Text to Video, Image to Video, Reference to Video, and Meta Research showcases.",
  examplesWorkflowTitle: "3 Live Studio Workflows (Text, Image & Reference to Video)",
  examplesResearchTitle: "Meta AI Research Showcase — Film Emulation, Stop-Motion & Acting",
  examplesSourceNote:
    "Official demonstrations sourced from Meta AI Research (research.meta.ai/blog/muse-video2-and-image2) and fal.ai model schemas, hosted on DreamFace’s Cloudflare R2 CDN.",
  heroDemoNote: "Meta AI Research multi-reference showcase · Tap play with sound",
  viewPrompt: "View Prompt",
  copyPrompt: "Copy Prompt",
  copiedPrompt: "Copied ✓",
  tryPromptInStudio: "Try in Studio",
  overviewEyebrow: "Meta AI Research Architecture",
  overviewTitle: "Why Muse Video 2 changes short-form ads, dialogue & storyboards",
  overviewP1:
    "Released by Meta on December 16, 2026 alongside Muse Image 2, Muse Video 2 jointly models motion, camera physics, lighting, and synchronized audio — producing natural lip-synced dialogue, realistic foley, and cohesive soundtracks in one pass.",
  overviewP2:
    "Instead of losing character faces or product geometry between shots, Reference-to-Video accepts up to 20 reference images (characters, products, environments, and first frames) plus up to 5 voice or music references, letting directors cite @Image1..@Image20 and @Audio1..@Audio5 directly in natural language.",
  features: [
    {
      number: "01",
      title: "Native audio & lip-synced dialogue",
      body: "Wrap spoken lines in quotes with the speaker to render expressive vocal delivery, lip movement, ambient soundscapes, and film-grade foley automatically synced to the picture."
    },
    {
      number: "02",
      title: "Up to 20 images + 5 audio references",
      body: "Keep characters, outfits, products, and sets locked across shots with up to 20 reference images and guide voice timbre or soundtrack mood using up to 5 audio clips (first 30s each)."
    },
    {
      number: "03",
      title: "Cinema optics, 16mm & stop-motion range",
      body: "From handheld 16mm Paris street film and commercial tabletop lighting to tactile claymation stop-motion, Muse Video 2 preserves style fidelity across 4 to 30 seconds."
    }
  ],
  capabilitiesEyebrow: "Production workflows",
  capabilitiesTitle: "Purpose-built for ads, storyboards, social reels & brand films.",
  capabilitiesDesc: "Four high-leverage creative workflows you can run right now inside DreamFace Studio.",
  useCases: [
    {
      title: "Performance ads & product spots",
      body: "Lock product packaging, brand aesthetics, and spokesperson identity with @Image references to iterate 9:16, 1:1, or 16:9 ad hooks fast."
    },
    {
      title: "Dialogue-driven short-form video",
      body: "Direct expressive performances with quoted dialogue and voice references — ideal for skits, narrative hooks, and creator storytelling."
    },
    {
      title: "Multi-shot visual storyboards",
      body: "Feed up to 20 character, prop, and location boards to pre-visualize scenes up to 30 seconds with coherent lighting and pacing."
    },
    {
      title: "Living artwork & stylized animation",
      body: "Animate editorial illustrations, paintings, or claymation frames via Image-to-Video while preserving brushwork and material texture."
    }
  ],
  specsEyebrow: "Technical specifications",
  specsTitle: "Muse Video 2 specs & DreamFace Studio parameters",
  specsDesc: "Exact capabilities mapped 1:1 to fal.ai’s official meta/muse-video-2 endpoints.",
  specCol1: "Specification",
  specCol2: "Capability & DreamFace setting",
  specs: [
    ["Developer & release date", "Meta AI Research · Released December 16, 2026"],
    ["Official fal.ai model IDs", "meta/muse-video-2/text-to-video · meta/muse-video-2/image-to-video · meta/muse-video-2/reference-to-video"],
    ["Clip duration", "4 to 30 seconds (DreamFace default: 4s at cost for fast iteration)"],
    ["Resolution", "720p with synchronized native audio track"],
    ["Aspect ratios", "16:9, 9:16, 1:1, 4:3, 3:4, and 21:9 (Image-to-Video also supports matching input image ratio)"],
    ["Supported inputs & outputs", "Accepts text, images, video, and audio (Studio exposes T2V, I2V, and R2V with up to 20 images + 5 audio clips); returns MP4 video with audio"],
    ["Reference syntax", "Cite images as @Image1..@Image20 and voice/music clips as @Audio1..@Audio5 (first 30s of each audio clip used)"],
    ["API base pricing", "$0.08/second for Video Output (720p) and $0.08/second for Video Input"],
    ["Providers", "Developed by Meta (1 provider on OpenRouter: Meta); hosted on fal.ai & live in DreamFace Studio"]
  ],
  pricingEyebrow: "Transparent pay-as-you-go pricing",
  pricingTitle: "50% OFF through Jan 1 — lowest 720p 4s tier from 24 credits.",
  pricingP1:
    "Muse Video 2’s list API rate is $0.08/s for 720p video output, and fal.ai’s 50% OFF promotion brings it down to $0.04/s through January 1, 2027 UTC. DreamFace passes that full 50% discount directly through — pricing the default 720p 4-second clip at cost (24 credits during promo; 48 credits list).",
  pricingP2:
    "Need 5–30 second cuts? Longer durations scale transparently per second with non-expiring credits, zero subscription lock-in, and automatic full credit refunds if any job fails.",
  pricingCta: "Launch Muse Video 2 in Studio",
  pricingCardTitle: "720p · 4-second video (default)",
  pricingCardPromoTag: "50% OFF through Jan 1, 2027 UTC · At-cost 4s",
  pricingCardSub: "No subscription · Non-expiring credits · Auto-refund on failure",
  creditsUnit: "credits",
  entryTierBadge: "At-cost entry",
  promptEyebrow: "Prompting best practices",
  promptTitle: "Direct Muse Video 2 cleanly in 3 steps",
  promptDesc: "Follow Meta’s reference and dialogue conventions to get predictable shot quality on the first pass.",
  steps: [
    {
      title: "Start with 720p 4s to lock direction",
      body: "Use the at-cost 4-second default to validate framing, lighting, and voice tone before rendering 10–30 second master clips."
    },
    {
      title: "Tag assets with @Image1 and @Audio1",
      body: "In Reference-to-Video, upload characters, products, sets, or voice clips and reference them in order: “The man from @Image1 walks into @Image2…”"
    },
    {
      title: "Put dialogue in quotes with the speaker",
      body: "Write natural spoken lines in double quotes and describe camera motion, lens look (e.g., 16mm or 35mm), and ambient soundscape."
    }
  ],
  promptCardLabel: "Ready-to-run Muse Video 2 prompt",
  promptCardTitle: "Golden-hour Tokyo coffee bar commercial with dialogue",
  promptCta: "Open this prompt in Studio",
  faqEyebrow: "Official specs & Q&A",
  faqTitle: "Muse Video 2 Frequently Asked Questions",
  faqDesc: "Direct answers on what Muse Video 2 is, exact $0.08/s pricing, 720p / 4–30s / aspect ratios, inputs & outputs, providers, release date, and DreamFace Studio usage.",
  sourcesEyebrow: "Official sources & documentation",
  sourcesTitle: "Grounded in Meta AI Research & live fal.ai schemas.",
  sourcesBody:
    "Prepared by DreamFace based on Meta AI Research’s official Muse Video 2 & Image 2 release announcement (December 16, 2026) and fal.ai’s live endpoint specifications. All three workflows (Text to Video, Image to Video, and Reference to Video) are active now in DreamFace Studio.",
  sourceBlogLabel: "Meta AI Research — Muse Video 2 & Image 2 official blog ↗",
  sourceFalT2v: "fal.ai — meta/muse-video-2/text-to-video ↗",
  sourceFalI2v: "fal.ai — meta/muse-video-2/image-to-video ↗",
  sourceFalR2v: "fal.ai — meta/muse-video-2/reference-to-video ↗",
  relatedTitle: "Open Muse Video 2 in DreamFace",
  relatedDesc: "Jump straight into Studio with 720p · 4s pre-configured.",
  relatedT2v: "Muse Video 2 Text to Video",
  relatedI2v: "Muse Video 2 Image to Video",
  relatedR2v: "Muse Video 2 20-Image Reference Video",
  relatedHappyWan: "Compare with HappyWan (50% OFF through Jan 14)",
  relatedExamples: "Explore AI Video Examples"
};

const ZH_CN: MuseVideo2PageCopy = {
  pageTitle: "Meta Muse Video 2 视频大模型：音画同步、20 图参考、4–30 秒成本价试稿与 FAQ | DreamFace",
  pageDescription:
    "在 DreamFace 立即体验 Meta 官方发布的 Muse Video 2：720p 原生音画同步、4–30 秒自由时长、最多 20 张参考图 + 5 条参考音频、6 种画幅比例，限时 5 折至 1 月 1 日，默认 720p 4 秒成本价仅 24 积分。",
  breadcrumbHome: "首页",
  breadcrumbVideo: "AI 视频",
  eyebrow: "Meta AI Research · 2026 年 12 月 16 日正式发布",
  heroTitlePrefix: "Meta Muse ",
  heroTitleAccent: "Video 2.",
  heroLead: "原生音画联合生成——4 至 30 秒连贯视频，最高支持 20 张参考图与 5 条音频。",
  heroDescription:
    "由 Meta 专为短视频、商业广告与分镜预演打造。支持文生视频、首帧图生视频，以及最多 20 张角色/商品/场景参考图与 5 条人声/配乐音频的参考生视频，一步直出自然对白、环境音效与同步配乐。",
  ctaText: "文生视频",
  ctaImage: "图生视频",
  ctaReference: "20 图 + 5 音频参考生视频",
  promoBanner: "限时 5 折至 2027 年 1 月 1 日 UTC · 默认 720p 4 秒成本价仅 24 积分 · 原生音轨免加价",
  availability: "现已通过 fal.ai 全量上线 DreamFace 工作台 · 免订阅按次计费。",
  jumpToFaq: "查看 10 个核心 FAQ",
  visualHeader: "META/MUSE-VIDEO-2 · 三大工作流已上线",
  visualBadge: "限时 5 折 · 至 1/1",
  flowSteps: [
    { title: "文生视频（Text to Video）", subtitle: "4–30 秒场景直出，原生同步对白、环境音效与背景配乐", tag: "6 种画幅" },
    { title: "图生视频（Image to Video）", subtitle: "单张首帧驱动自然动作、眼神表情与镜头运动", tag: "首帧驱动" },
    { title: "参考生视频（Reference to Video）", subtitle: "提示词中直接写 @Image1..@Image20 与 @Audio1..@Audio5", tag: "20 图 + 5 音频" }
  ],
  visualPills: ["4–30 秒直出", "720p 原生音画", "最多 20 张参考图", "最多 5 条参考音频", "6 种画幅比例", "4 秒成本价"],
  stats: [
    { value: "4–30s", label: "单次自由配置时长" },
    { value: "20 + 5", label: "最多参考图与参考音频" },
    { value: "6", label: "画幅比例（16:9 至 21:9）" },
    { value: "$0.04/s", label: "5 折至 1/1（4 秒成本价 24 积分）" }
  ],
  nav: {
    examples: "实拍级视频演示",
    overview: "研究解读",
    capabilities: "应用场景",
    specifications: "技术规格",
    pricing: "积分定价",
    promptGuide: "提示词技巧",
    faq: "常见问题（10）"
  },
  examplesEyebrow: "Cloudflare R2 高速托管样片",
  examplesTitle: "直看 Meta Muse Video 2 真实音画同步样片",
  examplesDesc:
    "建议开启声音播放——对白口型、桌面音效、胶片环境声与配乐均与画面原生联合生成，涵盖文生视频、图生视频、参考生视频以及 Meta 官方研究博客样片。",
  examplesWorkflowTitle: "三大上线工作流实测（文生 / 图生 / 参考生视频）",
  examplesResearchTitle: "Meta AI 官方研究画廊——16mm 胶片、定格黏土与同步表演",
  examplesSourceNote:
    "以上样片来源于 Meta AI Research 官方博客（research.meta.ai/blog/muse-video2-and-image2）与 fal.ai 模型示例，已部署至 DreamFace Cloudflare R2 CDN 加速播放。",
  heroDemoNote: "Meta AI Research 多参考同步对白样片 · 建议开声播放",
  viewPrompt: "查看提示词",
  copyPrompt: "复制 Prompt",
  copiedPrompt: "已复制 ✓",
  tryPromptInStudio: "带入 Studio 生成",
  overviewEyebrow: "Meta AI 官方架构亮点",
  overviewTitle: "Muse Video 2 为什么特别适合广告、短片对白与多镜头分镜？",
  overviewP1:
    "2026 年 12 月 16 日，Meta 随 Muse Image 2 同步发布 Muse Video 2。该模型采用音画联合建模，在单次生成中同时渲染镜头物理动态、光影质感与高度同步的角色对白、拟音音效和背景音乐。",
  overviewP2:
    "面对广告与分镜最头疼的“跨镜头脸崩、商品走样”问题，Muse Video 2 的参考生视频模式支持一次上传最多 20 张参考图（角色、产品、场景、首帧）与 5 条人声/音乐音频，直接在自然语言中通过 @Image1..@Image20 和 @Audio1..@Audio5 精准调度每个元素。",
  features: [
    {
      number: "01",
      title: "原生音画同步与引号直出对白",
      body: "只需在提示词中用双引号写明角色台词，即可同时生成自然情绪语气、贴合口型、房间环境声与电影级拟音，无需后期再配音。"
    },
    {
      number: "02",
      title: "20 张参考图 + 5 条参考音频锁一致性",
      body: "支持最多 20 张人物/商品/场景参考图保持跨镜头稳定，同时可上传最多 5 条参考人声或音乐（每条取前 30 秒）统一声音风格。"
    },
    {
      number: "03",
      title: "16mm 胶片到定格黏土的高风格保真",
      body: "无论是巴黎街头 16mm 手持胶片、商业桌面光影还是手工指纹质感黏土定格动画，在 4–30 秒跨度内均能保持统一美学。"
    }
  ],
  capabilitiesEyebrow: "高频生产场景",
  capabilitiesTitle: "专为短视频广告、分镜预演与对白剧情创作而生。",
  capabilitiesDesc: "在 DreamFace 工作台即可直接落地的四大高频用法。",
  useCases: [
    {
      title: "品牌广告与商品展示片",
      body: "用 @Image 标签锁定商品外观、包装细节与代言人形象，快速产出 9:16、1:1 或 16:9 带口播配乐的投放素材。"
    },
    {
      title: "带对白表演的剧情短视频",
      body: "结合引号台词与人声参考，生成表情细腻、语气自然、口型贴合的角色互动片段与剧情开头。"
    },
    {
      title: "多镜头分镜与动态 Previz",
      body: "一次性导入多达 20 张角色、道具与场景设定图，直接预览长达 30 秒的连贯分镜节奏与镜头运动。"
    },
    {
      title: "画作活化与风格化动画",
      body: "通过图生视频让油画、插画或定格黏土首帧自然“活起来”，完整保留笔触与材质细节。"
    }
  ],
  specsEyebrow: "核心技术参数",
  specsTitle: "Muse Video 2 完整规格与 DreamFace 控制项",
  specsDesc: "与 Meta 官方发布及 fal.ai meta/muse-video-2 接口参数完全对齐。",
  specCol1: "规格项",
  specCol2: "能力与 DreamFace 工作台配置",
  specs: [
    ["研发方与发布日期", "Meta AI Research · 2026 年 12 月 16 日正式发布"],
    ["官方 fal.ai 模型 ID", "meta/muse-video-2/text-to-video · meta/muse-video-2/image-to-video · meta/muse-video-2/reference-to-video"],
    ["支持时长", "4 至 30 秒（DreamFace 默认 4 秒成本价试稿，最高可选 30 秒）"],
    ["输出分辨率", "720p，内置原生同步音轨"],
    ["画幅比例", "16:9、9:16、1:1、4:3、3:4、21:9（图生视频默认可匹配原图比例）"],
    ["输入与输出", "支持文本、图片、视频与音频输入并输出视频（工作台已开放文生/图生及最多 20 图 + 5 音频参考）"],
    ["参考引用语法", "图片使用 @Image1..@Image20，人声/音乐使用 @Audio1..@Audio5（每段音频取前 30 秒）"],
    ["官方 API 基准价", "视频输出（720p）$0.08/秒；视频输入 $0.08/秒"],
    ["提供方", "由 Meta 研发（OpenRouter 由 Meta 1 家提供）；托管于 fal.ai 并已接入 DreamFace Studio"]
  ],
  pricingEyebrow: "透明按次积分计费",
  pricingTitle: "限时 5 折至 1 月 1 日，默认 720p 4 秒低至 24 积分。",
  pricingP1:
    "Muse Video 2 官方基准价为 720p 视频输出 $0.08/秒；2027 年 1 月 1 日 UTC 前 fal.ai 提供限时 5 折（$0.04/秒），DreamFace 全额同步让利，默认 720p 4 秒按成本价仅需 24 积分（活动结束后恢复 48 积分成本价）。",
  pricingP2:
    "需要 5–30 秒更长成片时，按秒透明阶梯计费；全程免订阅、购买积分永久有效，任务失败系统自动全额退还积分。",
  pricingCta: "前往工作台使用 Muse Video 2",
  pricingCardTitle: "720p · 4 秒默认规格",
  pricingCardPromoTag: "2027 年 1 月 1 日 UTC 前限时 5 折 · 4 秒成本价",
  pricingCardSub: "免订阅 · 积分永久有效 · 生成失败自动全额退回",
  creditsUnit: "积分",
  entryTierBadge: "成本价试稿",
  promptEyebrow: "导演级提示词指南",
  promptTitle: "3 步稳定拍出高质量 Muse Video 2 成片",
  promptDesc: "善用 @Image / @Audio 标签与引号台词，首稿就能拿捏质感。",
  steps: [
    {
      title: "先用 720p 4 秒成本价试镜",
      body: "先用 24 积分的 4 秒 5 折默认档测试构图、光线、角色神态与音色，满意后再拉长到 10–30 秒出最终成片。"
    },
    {
      title: "用 @Image1 和 @Audio1 精准点名素材",
      body: "在参考生视频中按顺序上传角色、商品、场景图与音频，并在提示词中写成“@Image1 中的人物走进 @Image2 咖啡馆…”"
    },
    {
      title: "台词放双引号，写明镜头与环境声",
      body: "明确写出说话人与双引号对白，同时补充胶片规格（如 16mm / 35mm）和环境拟音，音画同步效果最惊艳。"
    }
  ],
  promptCardLabel: "可直接运行的示例提示词",
  promptCardTitle: "东京极简咖啡馆黄金时段商业对白镜头",
  promptCta: "带入此提示词去生成",
  faqEyebrow: "权威参数与问答",
  faqTitle: "Muse Video 2 常见问题解答",
  faqDesc: "围绕 Muse Video 2 是什么、$0.08/秒费用、720p / 4–30 秒 / 6 种画幅、输入输出、服务商与发布日期的完整解答。",
  sourcesEyebrow: "官方来源与接入说明",
  sourcesTitle: "依据 Meta AI Research 官方发布与 fal.ai 线上接口编写。",
  sourcesBody:
    "本文由 DreamFace 依据 Meta AI Research 2026 年 12 月 16 日发布的 Muse Video 2 & Image 2 官方技术博客与 fal.ai 线上接口文档整理。文生视频、图生视频与参考生视频三大接口现已全部上线 DreamFace 工作台。",
  sourceBlogLabel: "Meta AI Research — Muse Video 2 & Image 2 官方博客 ↗",
  sourceFalT2v: "fal.ai — meta/muse-video-2/text-to-video ↗",
  sourceFalI2v: "fal.ai — meta/muse-video-2/image-to-video ↗",
  sourceFalR2v: "fal.ai — meta/muse-video-2/reference-to-video ↗",
  relatedTitle: "在 DreamFace 启动 Muse Video 2",
  relatedDesc: "点击下方任一入口，自动预选 Muse Video 2（720p · 4s）打开工作台。",
  relatedT2v: "Muse Video 2 文生视频",
  relatedI2v: "Muse Video 2 图生视频",
  relatedR2v: "Muse Video 2 多参考生视频（20 图 + 5 音频）",
  relatedHappyWan: "对比 HappyWan（45 秒直出 · 5 折延续至 1 月 14 日）",
  relatedExamples: "浏览更多 AI 视频示例"
};

const ZH_TW: MuseVideo2PageCopy = {
  ...ZH_CN,
  pageTitle: "Meta Muse Video 2 影片大模型：影音同步、20 圖參考、4–30 秒成本價試稿與 FAQ | DreamFace",
  pageDescription:
    "在 DreamFace 體驗 Meta 官方 Muse Video 2：720p 原生影音同步、4–30 秒長度、最多 20 張參考圖 + 5 條音訊、6 種畫幅，限時 5 折至 1 月 1 日，預設 720p 4 秒成本價只要 24 點數。",
  breadcrumbHome: "首頁",
  breadcrumbVideo: "AI 影片",
  eyebrow: "Meta AI Research · 2026 年 12 月 16 日正式發布",
  heroLead: "原生影音聯合生成——4 至 30 秒連貫影片，最高支援 20 張參考圖與 5 條音訊。",
  heroDescription:
    "由 Meta 專為短影音、商業廣告與分鏡預演打造。支援文生影片、首幀圖生影片與最多 20 張參考圖 + 5 條音訊的參考生影片，一步直出對白與配樂。",
  ctaText: "文生影片",
  ctaImage: "圖生影片",
  ctaReference: "20 圖 + 5 音訊參考生影片",
  promoBanner: "限時 5 折至 2027 年 1 月 1 日 UTC · 預設 720p 4 秒成本價只要 24 點數 · 內建同步音軌",
  availability: "現已透過 fal.ai 全面上線 DreamFace 工作台 · 免訂閱按次計費。",
  jumpToFaq: "查看 10 個常見問題",
  visualHeader: "META/MUSE-VIDEO-2 · 三大工作流已上線",
  nav: {
    examples: "官方影片範例",
    overview: "研究亮點",
    capabilities: "應用場景",
    specifications: "技術規格",
    pricing: "點數定價",
    promptGuide: "提示詞技巧",
    faq: "常見問題（10）"
  },
  examplesTitle: "直看 Meta Muse Video 2 真實影音同步樣片",
  viewPrompt: "查看提示詞",
  copyPrompt: "複製 Prompt",
  copiedPrompt: "已複製 ✓",
  tryPromptInStudio: "帶入 Studio 生成",
  pricingCta: "前往工作台使用 Muse Video 2",
  pricingCardTitle: "720p · 4 秒預設規格",
  pricingCardPromoTag: "2027 年 1 月 1 日 UTC 前限時 5 折 · 4 秒成本價",
  pricingCardSub: "免訂閱 · 點數永久有效 · 生成失敗自動全額退還",
  creditsUnit: "點數",
  entryTierBadge: "成本價試稿",
  faqTitle: "Muse Video 2 常見問題解答",
  relatedTitle: "在 DreamFace 啟動 Muse Video 2",
  relatedT2v: "Muse Video 2 文生影片",
  relatedI2v: "Muse Video 2 圖生影片",
  relatedR2v: "Muse Video 2 多參考生影片（20 圖 + 5 音訊）",
  relatedHappyWan: "對比 HappyWan（45 秒直出 · 5 折延續至 1 月 14 日）",
  relatedExamples: "瀏覽更多 AI 影片範例"
};

type LocaleOverride = Partial<Omit<MuseVideo2PageCopy, "nav">> & {
  nav?: Partial<MuseVideo2PageCopy["nav"]>;
};

const LOCALE_OVERRIDES: Partial<Record<Locale, LocaleOverride>> = {
  ja: {
    pageTitle: "Meta Muse Video 2：音声同期・最大20枚画像参照・4〜30秒動画生成＆FAQ | DreamFace",
    pageDescription:
      "Meta の Muse Video 2 を DreamFace で体験。720p・4〜30秒の音声同期動画、最大20枚の参照画像＋5件の音声、6種類のアスペクト比に対応。2027年1月1日まで50% OFF（4秒 24クレジット）。",
    breadcrumbHome: "ホーム",
    breadcrumbVideo: "AI動画",
    eyebrow: "Meta AI Research · 2026年12月16日リリース",
    heroLead: "映像と音声を同時生成 — 4〜30秒、最大20枚の画像リファレンス対応。",
    ctaText: "テキストから動画",
    ctaImage: "画像から動画",
    ctaReference: "20画像リファレンス動画",
    promoBanner: "2027年1月1日 UTCまで50% OFF · 720p 4秒 24クレジット〜 · 音声同期",
    availability: "fal.ai経由でDreamFace Studioにて利用可能 · サブスク不要。",
    jumpToFaq: "全10件のFAQを読む",
    nav: { examples: "動画デモ", overview: "概要", capabilities: "活用シーン", specifications: "仕様", pricing: "料金", promptGuide: "プロンプト", faq: "FAQ (10)" },
    creditsUnit: "クレジット",
    pricingCta: "StudioでMuse Video 2を使う",
    faqTitle: "Muse Video 2 よくある質問",
    relatedTitle: "DreamFaceでMuse Video 2を開く"
  },
  ko: {
    pageTitle: "Meta Muse Video 2: 오디오 동기화, 최대 20개 이미지 레퍼런스, 4~30초 가격 및 FAQ | DreamFace",
    pageDescription:
      "Meta의 Muse Video 2를 DreamFace에서 바로 사용하세요. 720p 4~30초 오디오 동기화 영상, 최대 20장 이미지 + 5개 오디오 레퍼런스, 2027년 1월 1일까지 50% 할인(4초 24크레딧).",
    breadcrumbHome: "홈",
    breadcrumbVideo: "AI 영상",
    eyebrow: "Meta AI Research · 2026년 12월 16일 출시",
    heroLead: "오디오·비디오 동시 생성 — 최대 20장 레퍼런스로 4~30초 일관된 영상 제작.",
    ctaText: "텍스트 → 영상",
    ctaImage: "이미지 → 영상",
    ctaReference: "20개 이미지 레퍼런스 영상",
    promoBanner: "2027년 1월 1일 UTC까지 50% 할인 · 720p 4초 24크레딧 · 네이티브 오디오 포함",
    availability: "fal.ai 연동으로 DreamFace Studio에서 즉시 사용 · 구독 불필요.",
    jumpToFaq: "10개 FAQ 보기",
    nav: { examples: "영상 데모", overview: "개요", capabilities: "활용 사례", specifications: "사양", pricing: "가격", promptGuide: "프롬프트", faq: "FAQ (10)" },
    creditsUnit: "크레딧",
    pricingCta: "Studio에서 Muse Video 2 시작",
    faqTitle: "Muse Video 2 자주 묻는 질문",
    relatedTitle: "DreamFace에서 Muse Video 2 열기"
  },
  es: {
    pageTitle: "Meta Muse Video 2: Audio Sincronizado, 20 Imágenes de Referencia, Precios y FAQ | DreamFace",
    pageDescription:
      "Crea videos con Meta Muse Video 2 en DreamFace: clips 720p de 4–30s con audio sincronizado, hasta 20 imágenes + 5 audios de referencia y 50% OFF hasta el 1 ene 2027 (4s desde 24 créditos).",
    breadcrumbHome: "Inicio",
    breadcrumbVideo: "Video IA",
    eyebrow: "Meta AI Research · Lanzado el 16 de dic de 2026",
    heroLead: "Audio y video sincronizados de 4 a 30 segundos con hasta 20 referencias visuales.",
    ctaText: "Texto a Video",
    ctaImage: "Imagen a Video",
    ctaReference: "Video con 20 Imágenes",
    promoBanner: "50% OFF hasta el 1 ene 2027 UTC · 720p 4s desde 24 créditos · Audio nativo",
    availability: "Disponible en DreamFace Studio vía fal.ai · Sin suscripción.",
    jumpToFaq: "Leer las 10 FAQs",
    nav: { examples: "Demos", overview: "Resumen", capabilities: "Casos de uso", specifications: "Especificaciones", pricing: "Precios", promptGuide: "Prompts", faq: "FAQ (10)" },
    creditsUnit: "créditos",
    pricingCta: "Probar Muse Video 2 en Studio",
    faqTitle: "Preguntas frecuentes sobre Muse Video 2",
    relatedTitle: "Abrir Muse Video 2 en DreamFace"
  },
  fr: {
    pageTitle: "Meta Muse Video 2 : Audio Synchronisé, 20 Images de Référence, Tarifs & FAQ | DreamFace",
    pageDescription:
      "Créez des vidéos avec Meta Muse Video 2 sur DreamFace : clips 720p de 4 à 30s avec audio synchronisé, jusqu’à 20 images + 5 audios et -50% jusqu’au 1 janv 2027 (4s dès 24 crédits).",
    breadcrumbHome: "Accueil",
    breadcrumbVideo: "Vidéo IA",
    eyebrow: "Meta AI Research · Sorti le 16 déc 2026",
    heroLead: "Vidéo et audio synchronisés de 4 à 30 secondes avec jusqu’à 20 références visuelles.",
    ctaText: "Texte en Vidéo",
    ctaImage: "Image en Vidéo",
    ctaReference: "Vidéo 20 Références",
    promoBanner: "-50% jusqu’au 1 janv 2027 UTC · 720p 4s dès 24 crédits · Audio natif inclus",
    availability: "Disponible dans DreamFace Studio via fal.ai · Sans abonnement.",
    jumpToFaq: "Lire les 10 questions FAQ",
    nav: { examples: "Démos", overview: "Aperçu", capabilities: "Cas d’usage", specifications: "Spécifications", pricing: "Tarifs", promptGuide: "Prompts", faq: "FAQ (10)" },
    creditsUnit: "crédits",
    pricingCta: "Essayer Muse Video 2 dans Studio",
    faqTitle: "FAQ Muse Video 2",
    relatedTitle: "Lancer Muse Video 2 sur DreamFace"
  },
  de: {
    pageTitle: "Meta Muse Video 2: Synchrones Audio, 20 Referenzbilder, Preise & FAQ | DreamFace",
    pageDescription:
      "Erstelle Videos mit Meta Muse Video 2 in DreamFace: 4–30s 720p Clips mit synchronem Audio, bis zu 20 Referenzbildern + 5 Audios und 50% Rabatt bis 1. Jan 2027 (4s ab 24 Credits).",
    breadcrumbHome: "Startseite",
    breadcrumbVideo: "KI-Video",
    eyebrow: "Meta AI Research · Veröffentlicht am 16. Dez 2026",
    heroLead: "Synchrones Audio-Video-Storytelling — 4 bis 30 Sekunden mit bis zu 20 Bildreferenzen.",
    ctaText: "Text zu Video",
    ctaImage: "Bild zu Video",
    ctaReference: "20-Bilder Referenz-Video",
    promoBanner: "50% Rabatt bis 1. Jan 2027 UTC · 720p 4s ab 24 Credits · Inkl. Audio",
    availability: "Jetzt live im DreamFace Studio über fal.ai · Ohne Abo.",
    jumpToFaq: "Alle 10 FAQs lesen",
    nav: { examples: "Video-Demos", overview: "Überblick", capabilities: "Anwendungen", specifications: "Spezifikationen", pricing: "Preise", promptGuide: "Prompts", faq: "FAQ (10)" },
    creditsUnit: "Credits",
    pricingCta: "Muse Video 2 im Studio starten",
    faqTitle: "Muse Video 2 Häufige Fragen",
    relatedTitle: "Muse Video 2 in DreamFace öffnen"
  },
  "pt-BR": {
    pageTitle: "Meta Muse Video 2: Áudio Sincronizado, 20 Imagens de Referência, Preços e FAQ | DreamFace",
    pageDescription:
      "Crie vídeos com Meta Muse Video 2 no DreamFace: clipes 720p de 4–30s com áudio sincronizado, até 20 imagens + 5 áudios de referência e 50% OFF até 1 jan 2027 (4s por 24 créditos).",
    breadcrumbHome: "Início",
    breadcrumbVideo: "Vídeo IA",
    eyebrow: "Meta AI Research · Lançado em 16 dez 2026",
    heroLead: "Áudio e vídeo sincronizados de 4 a 30 segundos com até 20 referências visuais.",
    ctaText: "Texto para Vídeo",
    ctaImage: "Imagem para Vídeo",
    ctaReference: "Vídeo com 20 Imagens",
    promoBanner: "50% OFF até 1 jan 2027 UTC · 720p 4s por 24 créditos · Áudio nativo",
    availability: "Disponível no DreamFace Studio via fal.ai · Sem assinatura.",
    jumpToFaq: "Ler todas as 10 FAQs",
    nav: { examples: "Demos", overview: "Visão geral", capabilities: "Casos de uso", specifications: "Especificações", pricing: "Preços", promptGuide: "Prompts", faq: "FAQ (10)" },
    creditsUnit: "créditos",
    pricingCta: "Testar Muse Video 2 no Studio",
    faqTitle: "Perguntas Frequentes sobre Muse Video 2",
    relatedTitle: "Abrir Muse Video 2 no DreamFace"
  },
  ru: {
    pageTitle: "Meta Muse Video 2: Синхронный звук, 20 референсов, цены 4–30с и FAQ | DreamFace",
    pageDescription:
      "Создавайте видео с Meta Muse Video 2 в DreamFace: ролики 720p 4–30с с синхронным звуком, до 20 изображений + 5 аудио и скидка 50% до 1 янв 2027 (4с от 24 кредитов).",
    breadcrumbHome: "Главная",
    breadcrumbVideo: "ИИ-видео",
    eyebrow: "Meta AI Research · Релиз 16 дек 2026",
    heroLead: "Совместная генерация видео и звука — от 4 до 30 секунд и до 20 визуальных референсов.",
    ctaText: "Текст в видео",
    ctaImage: "Изображение в видео",
    ctaReference: "Видео по 20 фото",
    promoBanner: "Скидка 50% до 1 янв 2027 UTC · 720p 4с от 24 кредитов · Синхронный звук",
    availability: "Доступно в DreamFace Studio через fal.ai · Без подписки.",
    jumpToFaq: "Читать все 10 вопросов FAQ",
    nav: { examples: "Демо", overview: "Обзор", capabilities: "Сценарии", specifications: "Характеристики", pricing: "Цены", promptGuide: "Промпты", faq: "FAQ (10)" },
    creditsUnit: "кредитов",
    pricingCta: "Открыть Muse Video 2 в Studio",
    faqTitle: "Частые вопросы о Muse Video 2",
    relatedTitle: "Открыть Muse Video 2 в DreamFace"
  },
  vi: {
    pageTitle: "Meta Muse Video 2: Âm thanh đồng bộ, 20 ảnh tham chiếu, giá 4–30s & FAQ | DreamFace",
    pageDescription:
      "Tạo video bằng Meta Muse Video 2 trên DreamFace: clip 720p 4–30 giây có âm thanh đồng bộ, tối đa 20 ảnh + 5 âm thanh tham chiếu, giảm 50% đến 01/01/2027 (4s chỉ 24 tín dụng).",
    breadcrumbHome: "Trang chủ",
    breadcrumbVideo: "Video AI",
    eyebrow: "Meta AI Research · Ra mắt 16/12/2026",
    heroLead: "Tạo video và âm thanh đồng bộ dài 4–30 giây với tối đa 20 ảnh tham chiếu.",
    ctaText: "Văn bản thành Video",
    ctaImage: "Ảnh thành Video",
    ctaReference: "Video 20 ảnh tham chiếu",
    promoBanner: "Giảm 50% đến 01/01/2027 UTC · 720p 4s chỉ 24 tín dụng · Kèm âm thanh gốc",
    availability: "Đã có trên DreamFace Studio qua fal.ai · Không cần gói tháng.",
    jumpToFaq: "Xem đủ 10 câu FAQ",
    nav: { examples: "Video mẫu", overview: "Tổng quan", capabilities: "Ứng dụng", specifications: "Thông số", pricing: "Bảng giá", promptGuide: "Prompt", faq: "FAQ (10)" },
    creditsUnit: "tín dụng",
    pricingCta: "Dùng Muse Video 2 trong Studio",
    faqTitle: "Câu hỏi thường gặp về Muse Video 2",
    relatedTitle: "Mở Muse Video 2 trên DreamFace"
  },
  th: {
    pageTitle: "Meta Muse Video 2: เสียงซิงค์ในตัว อ้างอิง 20 ภาพ ราคา 4–30 วิ และ FAQ | DreamFace",
    pageDescription:
      "สร้างวิดีโอด้วย Meta Muse Video 2 บน DreamFace: 720p ยาว 4–30 วินาทีพร้อมเสียงซิงค์ ภาพอ้างอิงสูงสุด 20 ภาพ + เสียง 5 ไฟล์ ลด 50% ถึง 1 ม.ค. 2027 (4 วิ เพียง 24 เครดิต)",
    breadcrumbHome: "หน้าแรก",
    breadcrumbVideo: "วิดีโอ AI",
    eyebrow: "Meta AI Research · เปิดตัว 16 ธ.ค. 2026",
    heroLead: "สร้างวิดีโอพร้อมเสียงซิงค์ยาว 4–30 วินาที รองรับภาพอ้างอิงสูงสุด 20 ภาพ",
    ctaText: "ข้อความเป็นวิดีโอ",
    ctaImage: "ภาพเป็นวิดีโอ",
    ctaReference: "วิดีโออ้างอิง 20 ภาพ",
    promoBanner: "ลด 50% ถึง 1 ม.ค. 2027 UTC · 720p 4 วิ เพียง 24 เครดิต · รวมเสียงซิงค์",
    availability: "ใช้งานได้แล้วใน DreamFace Studio ผ่าน fal.ai · ไม่ต้องสมัครรายเดือน",
    jumpToFaq: "อ่านคำถามที่พบบ่อย 10 ข้อ",
    nav: { examples: "ตัวอย่างวิดีโอ", overview: "ภาพรวม", capabilities: "การใช้งาน", specifications: "สเปก", pricing: "ราคา", promptGuide: "พรอมต์", faq: "FAQ (10)" },
    creditsUnit: "เครดิต",
    pricingCta: "ใช้ Muse Video 2 ใน Studio",
    faqTitle: "คำถามที่พบบ่อยเกี่ยวกับ Muse Video 2",
    relatedTitle: "เปิด Muse Video 2 ใน DreamFace"
  },
  nl: {
    pageTitle: "Meta Muse Video 2: Gesynchroniseerde Audio, 20 Referentiebeelden, Prijzen & FAQ | DreamFace",
    pageDescription:
      "Maak video’s met Meta Muse Video 2 in DreamFace: 4–30s 720p clips met gesynchroniseerde audio, tot 20 referentiebeelden + 5 audio’s en 50% korting tot 1 jan 2027 (4s vanaf 24 credits).",
    breadcrumbHome: "Home",
    breadcrumbVideo: "AI-video",
    eyebrow: "Meta AI Research · Uitgebracht op 16 dec 2026",
    heroLead: "Gezamenlijke audio-videogeneratie — 4 tot 30 seconden met tot 20 beeldreferenties.",
    ctaText: "Tekst naar Video",
    ctaImage: "Beeld naar Video",
    ctaReference: "20-Beelden Referentievideo",
    promoBanner: "50% korting tot 1 jan 2027 UTC · 720p 4s vanaf 24 credits · Incl. audio",
    availability: "Nu live in DreamFace Studio via fal.ai · Geen abonnement nodig.",
    jumpToFaq: "Lees alle 10 FAQs",
    nav: { examples: "Demo’s", overview: "Overzicht", capabilities: "Toepassingen", specifications: "Specificaties", pricing: "Prijzen", promptGuide: "Prompts", faq: "FAQ (10)" },
    creditsUnit: "credits",
    pricingCta: "Probeer Muse Video 2 in Studio",
    faqTitle: "Muse Video 2 Veelgestelde Vragen",
    relatedTitle: "Open Muse Video 2 in DreamFace"
  },
  it: {
    pageTitle: "Meta Muse Video 2: Audio Sincronizzato, 20 Immagini di Riferimento, Prezzi e FAQ | DreamFace",
    pageDescription:
      "Crea video con Meta Muse Video 2 su DreamFace: clip 720p da 4–30s con audio sincronizzato, fino a 20 immagini + 5 audio e 50% OFF fino al 1 gen 2027 (4s da 24 crediti).",
    breadcrumbHome: "Home",
    breadcrumbVideo: "Video IA",
    eyebrow: "Meta AI Research · Rilasciato il 16 dic 2026",
    heroLead: "Storytelling audio-video sincronizzato — da 4 a 30 secondi con fino a 20 riferimenti visivi.",
    ctaText: "Testo in Video",
    ctaImage: "Immagine in Video",
    ctaReference: "Video 20 Riferimenti",
    promoBanner: "50% OFF fino al 1 gen 2027 UTC · 720p 4s da 24 crediti · Audio nativo",
    availability: "Disponibile su DreamFace Studio tramite fal.ai · Senza abbonamento.",
    jumpToFaq: "Leggi tutte le 10 FAQ",
    nav: { examples: "Demo", overview: "Panoramica", capabilities: "Casi d’uso", specifications: "Specifiche", pricing: "Prezzi", promptGuide: "Prompt", faq: "FAQ (10)" },
    creditsUnit: "crediti",
    pricingCta: "Prova Muse Video 2 in Studio",
    faqTitle: "Domande frequenti su Muse Video 2",
    relatedTitle: "Apri Muse Video 2 su DreamFace"
  },
  ar: {
    pageTitle: "Meta Muse Video 2: صوت متزامن و20 صورة مرجعية وأسعار 4–30 ثانية والأسئلة الشائعة | DreamFace",
    pageDescription:
      "أنشئ فيديوهات باستخدام Meta Muse Video 2 على DreamFace: مقاطع 720p لمدة 4–30 ثانية بصوت متزامن وحتى 20 صورة + 5 ملفات صوتية وخصم 50% حتى 1 يناير 2027 (4 ثوانٍ بـ 24 رصيداً).",
    breadcrumbHome: "الرئيسية",
    breadcrumbVideo: "فيديو الذكاء الاصطناعي",
    eyebrow: "Meta AI Research · أُطلق في 16 ديسمبر 2026",
    heroLead: "توليد فيديو وصوت متزامن من 4 إلى 30 ثانية مع حتى 20 صورة مرجعية.",
    ctaText: "نص إلى فيديو",
    ctaImage: "صورة إلى فيديو",
    ctaReference: "فيديو بـ 20 صورة مرجعية",
    promoBanner: "خصم 50% حتى 1 يناير 2027 UTC · 720p 4 ثوانٍ بـ 24 رصيداً · صوت متزامن",
    availability: "متاح الآن في DreamFace Studio عبر fal.ai · بدون اشتراك.",
    jumpToFaq: "اقرأ جميع الأسئلة الـ 10",
    nav: { examples: "العروض", overview: "نظرة عامة", capabilities: "حالات الاستخدام", specifications: "المواصفات", pricing: "الأسعار", promptGuide: "الأوامر", faq: "الأسئلة (10)" },
    creditsUnit: "رصيد",
    pricingCta: "جرّب Muse Video 2 في الاستوديو",
    faqTitle: "الأسئلة الشائعة حول Muse Video 2",
    relatedTitle: "افتح Muse Video 2 في DreamFace"
  },
  he: {
    pageTitle: "Meta Muse Video 2: אודיו מסונכרן, 20 תמונות ייחוס, מחירים ל-4–30 שניות ושאלות נפוצות | DreamFace",
    pageDescription:
      "צרו סרטונים עם Meta Muse Video 2 ב-DreamFace: קליפים ב-720p באורך 4–30 שניות עם אודיו מסונכרן, עד 20 תמונות + 5 קטעי שמע ו-50% הנחה עד 1 בינואר 2027 (4 שניות ב-24 קרדיטים).",
    breadcrumbHome: "בית",
    breadcrumbVideo: "וידאו AI",
    eyebrow: "Meta AI Research · הושק ב-16 בדצמבר 2026",
    heroLead: "וידאו ואודיו מסונכרנים של 4 עד 30 שניות עם עד 20 תמונות ייחוס.",
    ctaText: "טקסט לווידאו",
    ctaImage: "תמונה לווידאו",
    ctaReference: "וידאו עם 20 תמונות",
    promoBanner: "50% הנחה עד 1 בינואר 2027 UTC · 720p 4 שניות ב-24 קרדיטים · אודיו מסונכרן",
    availability: "זמין כעת ב-DreamFace Studio דרך fal.ai · ללא מנוי.",
    jumpToFaq: "קראו את כל 10 השאלות",
    nav: { examples: "הדגמות", overview: "סקירה", capabilities: "שימושים", specifications: "מפרט", pricing: "מחירים", promptGuide: "פרומפטים", faq: "שאלות (10)" },
    creditsUnit: "קרדיטים",
    pricingCta: "נסו את Muse Video 2 בסטודיו",
    faqTitle: "שאלות נפוצות על Muse Video 2",
    relatedTitle: "פתחו את Muse Video 2 ב-DreamFace"
  }
};

export function getMuseVideo2PageCopy(rawLocale?: string | null): { locale: Locale; copy: MuseVideo2PageCopy } {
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
