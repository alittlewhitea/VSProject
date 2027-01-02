import { defaultLocale, isLocale, type Locale } from "../../../i18n/routing";

export type Kling45PageCopy = {
  pageTitle: string;
  pageDescription: string;
  breadcrumbHome: string;
  breadcrumbVideo: string;
  eyebrow: string;
  heroTitlePrefix: string;
  heroTitleAccent: string;
  heroLead: string;
  heroDescription: string;
  promoBanner: string;
  ctaText: string;
  ctaImage: string;
  ctaReference: string;
  availability: string;
  jumpToFaq: string;
  visualHeader: string;
  visualBadge: string;
  heroDemoNote: string;
  flowSteps: readonly { title: string; subtitle: string; tag: string }[];
  visualPills: readonly string[];
  stats: readonly { value: string; label: string }[];
  nav: {
    examples: string;
    draftMode: string;
    capabilities: string;
    specifications: string;
    pricing: string;
    promptGuide: string;
    faq: string;
  };
  examplesEyebrow: string;
  examplesTitle: string;
  examplesDesc: string;
  examplesCoreTitle: string;
  examplesDirectorTitle: string;
  examplesSourceNote: string;
  viewPrompt: string;
  copyPrompt: string;
  copiedPrompt: string;
  tryPromptInStudio: string;
  draftEyebrow: string;
  draftTitle: string;
  draftP1: string;
  draftP2: string;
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
  hookTierBadge: string;
  entryTierBadge: string;
  hdTierBadge: string;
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
  sourceOfficialLabel: string;
  sourceFalT2v: string;
  sourceFalI2v: string;
  sourceFalR2v: string;
  sourceFalDraft: string;
  relatedTitle: string;
  relatedDesc: string;
  relatedT2v: string;
  relatedI2v: string;
  relatedR2v: string;
  relatedMuse: string;
  relatedHappyWan: string;
};

const EN: Kling45PageCopy = {
  pageTitle: "Kling 4.5 Preview on DreamFace: 45s Stereo Video, 20-Credit 480p Draft, 1080p Without VIP & 9 Refs",
  pageDescription:
    "Watch 10 real Kling 4.5 Preview demos with two-channel stereo audio & 26+ languages. Start on DreamFace with a 3s 480p Draft for just 20 credits, download 480p directly, or upgrade winners to 1080p in 1 click within 14 days — no VIP subscription required.",
  breadcrumbHome: "Home",
  breadcrumbVideo: "AI Video",
  eyebrow: "Kling 4.5 Preview · 45s Stereo Video + No-VIP 1080p",
  heroTitlePrefix: "Direct 45s Stories in ",
  heroTitleAccent: "Kling 4.5 Preview.",
  heroLead: "Stereo music, 26+ language dialogue & 16K-token storyboards — test in 480p Draft from 20 credits, upgrade winners to 1080p without VIP.",
  heroDescription:
    "Control cause-and-effect physics, multi-shot camera cuts, character acting, and two-channel stereo sound in a single 3–45s pass. Unlike subscription-locked platforms, DreamFace unlocks all 4 official endpoints — Text, Start/End Frame, 9-Image Reference, and 14-day 1-click Draft-to-1080p — with pay-as-you-go credits.",
  promoBanner: "DREAMFACE EXCLUSIVE · 3s 480p Draft only 20 credits · Direct 480p download + 1080p unlocked with zero VIP subscription",
  ctaText: "Start 3s Draft (20 cr)",
  ctaImage: "First/Last Frame I2V",
  ctaReference: "9-Image Reference Video",
  availability: "All 4 official endpoints live now in DreamFace Studio · Non-expiring credits · Auto-refund on failure.",
  jumpToFaq: "Read all 12 FAQs",
  visualHeader: "KLING 4.5 PREVIEW · LIVE R2 SHOWCASE",
  visualBadge: "NEW · 3s DRAFT 20 CR",
  heroDemoNote: "Unmute to hear native 2-channel stereo music & scene audio · Hosted on DreamFace R2 CDN",
  flowSteps: [
    { title: "1. Draft in 480p (3s = 20 cr)", subtitle: "Test pacing, camera & stereo dialogue cheaply — downloadable MP4 immediately", tag: "Save ~73%" },
    { title: "2. Lock Your Best Take (14 Days)", subtitle: "Every completed 480p draft stays ready to upgrade in Recent Results & Projects", tag: "14-Day Lock" },
    { title: "3. 1-Click Upgrade to 1080p", subtitle: "No VIP plan needed — convert that exact shot into crisp 1080p HD on demand", tag: "No VIP Gate" }
  ],
  visualPills: ["3–45s Single Pass", "2-Channel Stereo Audio", "26+ Languages & Accents", "16K-Token Storyboards", "Up to 9 Reference Images", "20-Credit 3s Draft"],
  stats: [
    { value: "20 cr", label: "3s 480p Draft starter tier" },
    { value: "3–45s", label: "1-second increment length" },
    { value: "26+ langs", label: "native stereo dialogue & lip-sync" },
    { value: "9 refs", label: "reference images + no-VIP 1080p" }
  ],
  nav: {
    examples: "10 Video Demos",
    draftMode: "Why DreamFace",
    capabilities: "Director Controls",
    specifications: "Specifications",
    pricing: "Pricing",
    promptGuide: "Prompt Guide",
    faq: "FAQ (12)"
  },
  examplesEyebrow: "Cached on DreamFace Cloudflare R2",
  examplesTitle: "Watch 10 real Kling 4.5 Preview showcases — with ready-to-run Studio prompts",
  examplesDesc:
    "Unmute to hear two-channel stereo soundscapes, multilingual dialogue, and action-synced foley. Every demo below includes an original DreamFace Studio prompt you can inspect, copy, or launch at 20 credits in one click.",
  examplesCoreTitle: "Core Breakthroughs — Physical Continuity, 2-Channel Stereo & 26+ Languages",
  examplesDirectorTitle: "Director's Craft — Fast Action, Artwork Motion, Cuts, Acting, 16K Storyboards & 9-Ref Style",
  examplesSourceNote:
    "Showcase clips are mirrored from Kling 4.5 Preview official demonstrations to DreamFace’s Cloudflare R2 CDN for fast global playback; Studio prompts are original ready-to-run templates written for DreamFace creators.",
  viewPrompt: "View Studio Prompt",
  copyPrompt: "Copy Prompt",
  copiedPrompt: "Copied ✓",
  tryPromptInStudio: "Try in Studio (20 cr)",
  draftEyebrow: "Why Run Kling 4.5 Preview on DreamFace",
  draftTitle: "Draft cheap in 480p, unlock 1080p without a VIP subscription, plus 9-image Reference Video",
  draftP1:
    "On subscription-gated workspaces, 1080p finals require an ongoing VIP plan and multi-image reference workflows aren't exposed in web Keyframes mode. On DreamFace, you start every idea in 480p Draft Mode (3s = 20 credits) — downloading a full playable MP4 immediately — and upgrade only your winning takes to 1080p within 14 days using one-time credits.",
  draftP2:
    "Better yet, DreamFace wires all 4 official fal.ai Kling 4.5 Preview endpoints side by side with 25+ other flagship models (Meta Muse Video 2, HappyWan, Seedance, Nano Banana 3) under one non-expiring credit balance with automatic refunds if any job fails.",
  features: [
    {
      number: "01",
      title: "20-credit 480p Draft + 14-day 1-click 1080p",
      body: "480p Drafts are real downloadable MP4 clips nearly 4× cheaper than 1080p. When a shot hits the mark, click “Upgrade to 1080p” anytime within 14 days — zero VIP lock-in."
    },
    {
      number: "02",
      title: "Two-channel stereo sound & 26+ languages",
      body: "Direct melodies, vocals, room ambience, pinpoint foley, and multilingual dialogue with regional accents (US/UK/IN English, Kanto/Kansai Japanese, Cantonese, Sichuanese, Spanish & more) and synced lip movement."
    },
    {
      number: "03",
      title: "16K-token storyboards + 9-image Reference Video",
      body: "Write shot-by-shot scripts up to 16,000 tokens, pair start & end frames (@image_1 / @image_2), or combine up to 9 character, prop, and location images (@Image1–@Image9) in a single pass."
    }
  ],
  capabilitiesEyebrow: "Built for real production",
  capabilitiesTitle: "Four workflows where Kling 4.5 Preview outperforms short 5s clips.",
  capabilitiesDesc: "Combine long-form continuity, stereo audio, and Draft-first iteration inside DreamFace Studio.",
  useCases: [
    {
      title: "Performance ads & commercial product spots",
      body: "Test 5 ad hooks in 3s 480p Draft Mode (20 credits each) with wide-to-macro camera cuts, then upgrade only the winning creative to 1080p."
    },
    {
      title: "Localized multilingual brand & creator skits",
      body: "Direct natural code-switching and regional accents across 26+ languages with accurate lip-sync and expressive listening reactions."
    },
    {
      title: "9-asset character & product continuity",
      body: "Upload characters, outfits, products, and sets as @Image1–@Image9 in Reference-to-Video so every asset stays locked across 3–45s motion."
    },
    {
      title: "Illustration & storyboard pre-visualization",
      body: "Bring sketches, gouache paintings, or 3D concept art to life while preserving linework and color palette across multi-shot 16K-token scripts."
    }
  ],
  specsEyebrow: "Complete technical specifications",
  specsTitle: "Kling 4.5 Preview specs & DreamFace Studio parameters",
  specsDesc: "Verified capabilities across Kling 4.5 Preview and all 4 live fal.ai endpoints integrated in DreamFace.",
  specCol1: "Specification",
  specCol2: "Capability & DreamFace setting",
  specs: [
    ["Official fal.ai endpoints", "kling/v4.5-preview/text-to-video · image-to-video · reference-to-video · draft-to-video"],
    ["Video duration", "3 to 45 seconds in 1-second increments (DreamFace default: 3s 480p Draft = 20 credits)"],
    ["Resolutions & Draft workflow", "480p Draft (directly downloadable MP4) and 1080p Full HD (direct or 1-click Draft→1080p within 14 days, no VIP plan needed)"],
    ["Audio engine", "Native two-channel stereo: melodies, accompaniment, vocals, ambient sound, and action-synced foley SFX"],
    ["Languages & accents", "26+ languages (EN, ZH, JA, KO, ES, DE, PT, HI, FR, AR, ID, IT, TH, VI, RU, TR, etc.) + regional accents (US/UK/IN EN, Kanto/Kansai JA, LatAm/ES/AR ES, Cantonese, Sichuanese, Shanghainese & more)"],
    ["Prompt capacity", "Up to 16,000 tokens (fal.ai character budget: ASCII/52,000 + non-ASCII/22,000 ≤ 1) for multi-shot storyboards"],
    ["Aspect ratios", "T2V & R2V: auto, 21:9, 16:9, 4:3, 1:1, 3:4, 9:16 · I2V matches input image ratio (2:5 to 5:2)"],
    ["Image & reference inputs", "I2V: Start frame + optional End frame (≥300px/side, ≤30 MB, @image_1/@image_2) · R2V: 1 to 9 reference images (@Image1–@Image9)"],
    ["API base rates & billing", "$0.066/s (480p Draft) · $0.246/s (1080p / Draft→1080p) · One-time non-expiring credits + automatic failure refund"]
  ],
  pricingEyebrow: "Transparent pay-as-you-go pricing",
  pricingTitle: "Start at 20 credits for 3s 480p Draft — pay HD rates only on winners.",
  pricingP1:
    "DreamFace subsidizes the default 3-second 480p Draft to just 20 credits so you can test physics, framing, and stereo dialogue immediately. 4s (40 cr) and 5s (50 cr) 480p Drafts are priced at cost, while longer durations and 1080p renders scale transparently per second.",
  pricingP2:
    "Draft-to-1080p conversion is billed separately at the 1080p rate ($0.246/s) only when you decide a draft is worth finalizing — saving up to 73% on exploratory takes with zero VIP subscription.",
  pricingCta: "Launch Kling 4.5 Draft (20 cr)",
  pricingCardTitle: "480p Draft · 3-second starter (default)",
  pricingCardPromoTag: "20-credit starter · Direct 480p download + 14-day 1080p upgrade",
  pricingCardSub: "No VIP subscription · Non-expiring credits · Auto-refund on failure",
  creditsUnit: "credits",
  hookTierBadge: "Starter hook",
  entryTierBadge: "At-cost",
  hdTierBadge: "1080p / Draft→HD",
  promptEyebrow: "Director's workflow",
  promptTitle: "Direct Kling 4.5 Preview cleanly in 3 steps",
  promptDesc: "Combine shot-by-shot prompts, stereo audio cues, and Draft-first iteration to get finished 1080p clips for less.",
  steps: [
    {
      title: "Step 1 — Script shots, sound & language in 480p Draft",
      body: "Start at 20 credits (3s 480p) or 40–50 credits (4–5s). Write Shot 1 / Shot 2 cuts, put spoken dialogue in quotes with language or accent, and specify stereo ambience or foley."
    },
    {
      title: "Step 2 — Lock visuals with Keyframes or 9 Reference Images",
      body: "Upload a start frame (plus optional end frame with @image_1/@image_2) in Image-to-Video, or combine up to 9 character, prop, and location images (@Image1–@Image9) in Reference-to-Video."
    },
    {
      title: "Step 3 — Upgrade only the winning take to 1080p",
      body: "Review your downloadable 480p Draft with sound on. Love the motion and timing? Click “Upgrade to 1080p” in Recent Results or Projects within 14 days."
    }
  ],
  promptCardLabel: "Ready-to-run multi-shot + stereo dialogue prompt",
  promptCardTitle: "Rainy Tokyo ramen shop with Japanese dialogue & stereo ambience",
  promptCta: "Open this prompt in Studio (20 cr)",
  faqEyebrow: "Complete specs & Q&A",
  faqTitle: "Kling 4.5 Preview Frequently Asked Questions",
  faqDesc: "Direct answers on stereo sound, 26+ languages & accents, 16K-token storyboards, 480p Draft direct download, no-VIP 1080p upgrade, 9-image references, and DreamFace credits.",
  sourcesEyebrow: "Official references & live endpoints",
  sourcesTitle: "Grounded in official Kling 4.5 Preview specs & all 4 fal.ai endpoints.",
  sourcesBody:
    "All 10 showcase videos are cached on DreamFace’s Cloudflare R2 CDN (`media.dreamface.io`) for instant playback, while live generation connects directly to fal.ai’s official Kling 4.5 Preview queue APIs with full credit refund protection.",
  sourceOfficialLabel: "Kling AI — Official Kling 4.5 Preview feature overview ↗",
  sourceFalT2v: "fal.ai — kling/v4.5-preview/text-to-video ↗",
  sourceFalI2v: "fal.ai — kling/v4.5-preview/image-to-video ↗",
  sourceFalR2v: "fal.ai — kling/v4.5-preview/reference-to-video ↗",
  sourceFalDraft: "fal.ai — kling/v4.5-preview/draft-to-video ↗",
  relatedTitle: "Jump straight into Studio",
  relatedDesc: "All workflows default to 3s 480p Draft (20 credits) so you can iterate risk-free.",
  relatedT2v: "Kling 4.5 Text to Video (20 cr)",
  relatedI2v: "Kling 4.5 Image to Video (Start/End Frame)",
  relatedR2v: "Kling 4.5 Reference to Video (Up to 9 Images)",
  relatedMuse: "Meta Muse Video 2 (720p + Native Audio)",
  relatedHappyWan: "HappyWan (50% OFF · Up to 45s)"
};

const ZH_CN: Kling45PageCopy = {
  pageTitle: "Kling 4.5 Preview：45 秒立体声叙事、20 积分 480p 草稿、免 VIP 升 1080p 与 9 图参考 | DreamFace",
  pageDescription:
    "观看 10 支真实 Kling 4.5 Preview 样片（Cloudflare R2 极速播放），体验双声道立体声、26+ 语种口音对白与 16K Token 分镜控制。在 DreamFace 3 秒 480p 草稿仅 20 积分可直接下载，14 天内免包月 VIP 一键升级 1080p。",
  breadcrumbHome: "首页",
  breadcrumbVideo: "AI 视频",
  eyebrow: "Kling 4.5 Preview · 45 秒立体声大片 + 免 VIP 升 1080p",
  heroTitlePrefix: "用 Kling 4.5 Preview ",
  heroTitleAccent: "导演 45 秒立体声短片。",
  heroLead: "原生双声道配乐、26+ 语种口音对白与 16K 分镜控镜——20 积分先跑 480p 草稿，满意再免 VIP 一键升 1080p。",
  heroDescription:
    "单次直出 3–45 秒连续长镜头或多镜叙事，兼顾真实物理因果、高速动作与细腻表演。相比需要订阅 VIP 才能出 1080p 的平台，DreamFace 一次性积分包直接打通文生视频、首尾帧图生视频、9 图参考生视频与 14 天草稿升 1080p 全部 4 大官方接口。",
  promoBanner: "DreamFace 专属优势 · 3 秒 480p 草稿仅 20 积分 · 直接下载 MP4 + 免 VIP 包月一键升级 1080p",
  ctaText: "20 积分跑 3 秒草稿",
  ctaImage: "首尾帧图生视频",
  ctaReference: "9 图参考生视频",
  availability: "全部 4 个官方接口已上线 DreamFace Studio · 积分永不过期 · 失败自动全额退积分。",
  jumpToFaq: "查看全部 12 个常见问题",
  visualHeader: "KLING 4.5 PREVIEW · R2 高速样片展映",
  visualBadge: "上新 · 3秒草稿 20 积分",
  heroDemoNote: "建议打开声音试听原生双声道立体声配乐与环境音 · DreamFace Cloudflare R2 全球加速",
  flowSteps: [
    { title: "1. 先跑 480p 草稿（3 秒仅 20 积分）", subtitle: "低成本验证运镜、物理动作与对白节奏，生成后即可直接下载 MP4", tag: "试错省约 73%" },
    { title: "2. 锁定最满意的一条镜头（14 天）", subtitle: "每条完成的 480p 草稿在「最近生成」与「项目」保留 14 天升级资格", tag: "14 天有效" },
    { title: "3. 免 VIP 一键原样升 1080p", subtitle: "无需包月会员，保持相同构图、动作与音画直接输出 1080p 终版", tag: "免 VIP 门槛" }
  ],
  visualPills: ["3–45 秒单次直出", "双声道立体声音画", "26+ 语种与方言口音", "16,000 Token 分镜", "最多 9 张参考图", "3 秒草稿 20 积分"],
  stats: [
    { value: "20 积分", label: "默认 3 秒 480p 草稿起步" },
    { value: "3–45 秒", label: "1 秒步进自由配置时长" },
    { value: "26+ 语种", label: "双声道立体声与口型同步" },
    { value: "9 图参考", label: "多素材一致 + 免 VIP 1080p" }
  ],
  nav: {
    examples: "10 支真机样片",
    draftMode: "DreamFace 优势",
    capabilities: "导演级控镜",
    specifications: "技术规格",
    pricing: "积分价格",
    promptGuide: "提示词攻略",
    faq: "常见问题 (12)"
  },
  examplesEyebrow: "DreamFace Cloudflare R2 极速缓存",
  examplesTitle: "实测 10 支 Kling 4.5 Preview 真实样片——每支均配可一键运行的 Studio 提示词",
  examplesDesc:
    "打开音量即可体验双声道立体声配乐、多语言切换对白与动作同步拟音。我们在每支样片下方都配好了原创 DreamFace Studio 示范提示词，点开即可查看、复制或 20 积分直接开拍。",
  examplesCoreTitle: "三大核心突破 —— 物理因果、双声道立体声与 26+ 语种口音对白",
  examplesDirectorTitle: "导演级控镜 —— 高速运镜、插画活化、商业切镜、演技、16K 分镜与 9 图风格",
  examplesSourceNote:
    "演示视频源镜像自 Kling 4.5 Preview 官方展示并已缓存至 DreamFace Cloudflare R2 CDN 加速播放；下方示范提示词为 DreamFace 针对工作台原创编写的可复用模板。",
  viewPrompt: "查看示范提示词",
  copyPrompt: "复制提示词",
  copiedPrompt: "已复制 ✓",
  tryPromptInStudio: "20 积分去工作台试试",
  draftEyebrow: "为什么在 DreamFace 用 Kling 4.5 Preview？",
  draftTitle: "480p 20 积分低成本抽卡 + 免 VIP 包月升 1080p + 独家开放 9 图参考生视频",
  draftP1:
    "在订阅制平台，1080p 成片往往需要开通 VIP 会员，且网页端 Keyframes 模式并不开放多图参考生视频。在 DreamFace，默认 3 秒 480p 草稿仅需 20 积分，成片 MP4 可直接下载；看中哪条镜头，14 天内按需用一次性积分一键升级 1080p，零包月绑架。",
  draftP2:
    "同时，DreamFace 在同一个永不过期的积分账户里完整接入 Kling 4.5 全部 4 个官方接口，并与 Meta Muse Video 2、HappyWan、Seedance、Nano Banana 3 等 25+ 旗舰模型共用余额，生成失败系统自动全额退还积分。",
  features: [
    {
      number: "01",
      title: "20 积分 480p 草稿 + 14 天免 VIP 升 1080p",
      body: "480p 草稿本身就是可播放、可下载的真实 MP4，成本不到 1080p 的 1/3。满意后 14 天内点击「升级 1080p」，原构图精绘成全高清。"
    },
    {
      number: "02",
      title: "双声道立体声与 26+ 语种口音对白",
      body: "原生生成贴合剧情节奏的旋律、伴奏、人声与立体声拟音；支持中英日韩西法德阿等 26+ 语种及粤语、川渝、关西腔、美/英/印式英语等区域口音与精准口型。"
    },
    {
      number: "03",
      title: "16,000 Token 长分镜 + 9 图参考一致性",
      body: "可在单条提示词内精确安排多镜顺序与切镜时机，支持首尾帧控镜（@image_1/@image_2），更可在参考生视频中融合最多 9 张角色/商品/场景图（@Image1–@Image9）。"
    }
  ],
  capabilitiesEyebrow: "四大实战创作场景",
  capabilitiesTitle: "不只是 5 秒短视频——把完整叙事、广告测款与多素材出片一次跑通",
  capabilitiesDesc: "在 DreamFace 工作台把「低价草稿抽卡 + 精准升 1080p」变成日常高转化工作流。",
  useCases: [
    {
      title: "信息流广告与商业产品片批量测款",
      body: "用 20 积分/条的 3 秒 480p 草稿一次测 5 版镜头节奏与广角切特写，只把点击率最高的那条一键升级 1080p 投放。"
    },
    {
      title: "出海多语种短剧与本土化口播",
      body: "一条提示词即可指定 26+ 语种与地道口音，甚至在同镜头内自然切换语言并保持眼神倾听、停顿与口型同步。"
    },
    {
      title: "电商 9 图参考角色/商品统一出片",
      body: "将人物、服装、商品与场景同时上传为 @Image1–@Image9，让主角与产品在长达 45 秒的运动镜头中始终一致。"
    },
    {
      title: "插画原画活化与分镜动态预览",
      body: "上传手绘插画、水粉画或 3D 概念图，保留线条与笔触质感，并用高达 16,000 Token 的分镜提示词快速做出动态样片。"
    }
  ],
  specsEyebrow: "完整技术规格参数",
  specsTitle: "Kling 4.5 Preview 能力规格与 DreamFace 接口参数",
  specsDesc: "完整覆盖 Kling 4.5 Preview 官方能力与 fal.ai 4 大队列接口在 DreamFace 的实装参数。",
  specCol1: "参数维度",
  specCol2: "官方能力与 DreamFace 配置",
  specs: [
    ["官方 fal.ai 接口（全 4 个）", "kling/v4.5-preview/text-to-video · image-to-video · reference-to-video · draft-to-video"],
    ["视频时长", "3–45 秒按 1 秒步进自由配置（DreamFace 默认 3 秒 480p 草稿 = 20 积分）"],
    ["分辨率与草稿升级", "480p Draft（生成即可下载 MP4）与 1080p Full HD（支持直出或 14 天内一键由草稿升级，无需 VIP 会员）"],
    ["原生音频引擎", "双声道立体声：旋律、伴奏、人声、环境声场与动作同步拟音（脚步、碰撞等）"],
    ["多语种与区域口音", "支持中/英/日/韩/西/德/葡/印地/法/阿/印尼/意/泰/越/俄等 26+ 语言；支持美/英/印式英语、关东/关西日语、拉美/西班牙/阿根廷西语、粤语/川渝/沪语/闽南语及多地普通话口音"],
    ["提示词上限", "最高支持 16,000 Token 分镜脚本（API 字符预算：英文/52,000 + 非英文/22,000 ≤ 1）"],
    ["画面比例", "文生/参考：auto、21:9、16:9、4:3、1:1、3:4、9:16 · 图生自动跟随首帧原比例（2:5 至 5:2）"],
    ["图片与多参考输入", "图生：首帧 + 可选尾帧（单边 ≥300px，≤30 MB，支持 @image_1/@image_2）· 参考生视频：1–9 张参考图（@Image1–@Image9）"],
    ["底层费率与计费保障", "480p 草稿 $0.066/秒 · 1080p 直出与草稿升 1080p $0.246/秒 · 一次性积分包永不过期，失败自动全额退还"]
  ],
  pricingEyebrow: "透明按量积分计费",
  pricingTitle: "3 秒 480p 草稿 20 积分体验起步——只为满意成片付高清费用",
  pricingP1:
    "DreamFace 将默认 3 秒 480p 草稿补贴定价为 20 积分，4 秒（40 积分）与 5 秒（50 积分）480p 草稿按成本价开放，长时长与 1080p 按秒透明计费。",
  pricingP2:
    "草稿升 1080p（draft-to-video）仅在你确认成片满意并点击升级时单独计费，帮你省下约 73% 的前期抽卡试错成本，全程无需订阅 VIP。",
  pricingCta: "20 积分立即体验 Kling 4.5",
  pricingCardTitle: "480p 草稿 · 3 秒体验档（默认）",
  pricingCardPromoTag: "20 积分起步 · 480p 直接下载 + 14 天免 VIP 升 1080p",
  pricingCardSub: "无需包月 VIP · 积分永久有效 · 失败自动全额退积分",
  creditsUnit: "积分",
  hookTierBadge: "特惠起步",
  entryTierBadge: "成本价",
  hdTierBadge: "1080p / 草稿升级",
  promptEyebrow: "导演级出片 3 步法",
  promptTitle: "3 步驾驭 Kling 4.5 Preview，省积分又稳出大片",
  promptDesc: "结合分镜脚本、立体声音效提示和「先草稿后高清」流程，让每一分积分都花在刀刃上。",
  steps: [
    {
      title: "第 1 步：用 480p 草稿写清分镜、语言与音效",
      body: "先用 20 积分（3 秒）或 40–50 积分（4–5 秒）跑 480p 草稿。按「镜头 1 / 镜头 2」写明切镜，用双引号标出对白和指定口音/语种，并注明背景环境音。"
    },
    {
      title: "第 2 步：首尾帧或 9 图参考锁定核心视觉",
      body: "图生视频可单传首帧（免填提示词也能动）或首尾帧双传；参考生视频上传 1–9 张图，用 @Image1–@Image9 明确角色、道具与场景分工。"
    },
    {
      title: "第 3 步：开声试看草稿，挑最好的一条升 1080p",
      body: "确认动作流畅、口型与立体声契合后，14 天内在「最近生成」或「项目」点击绿色「升级 1080p」按钮即可原样出高清终版。"
    }
  ],
  promptCardLabel: "可直接运行的多镜头 + 立体声对白示范提示词",
  promptCardTitle: "雨夜东京拉面馆 · 广角切特写 + 日语对白与立体声雨声",
  promptCta: "20 积分带入工作台生成",
  faqEyebrow: "完整规格与高频答疑",
  faqTitle: "Kling 4.5 Preview 常见问题解答",
  faqDesc: "全面解答关于双声道立体声、26+ 语种口音、16K 分镜、480p 草稿下载、免 VIP 升 1080p、9 图参考与积分退款的全部问题。",
  sourcesEyebrow: "官方依据与接口说明",
  sourcesTitle: "全站样片 Cloudflare R2 加速 + 完整对接官方 4 大接口",
  sourcesBody:
    "本页全部 10 支真实演示视频均已缓存至 DreamFace 自有 Cloudflare R2 CDN（media.dreamface.io）保障全球流畅播放；实际生成直连 fal.ai 官方 Kling 4.5 Preview 全部 4 个队列接口并受自动失败退款保护。",
  sourceOfficialLabel: "Kling AI — Kling 4.5 Preview 官方特性介绍 ↗",
  sourceFalT2v: "fal.ai — kling/v4.5-preview/text-to-video ↗",
  sourceFalI2v: "fal.ai — kling/v4.5-preview/image-to-video ↗",
  sourceFalR2v: "fal.ai — kling/v4.5-preview/reference-to-video ↗",
  sourceFalDraft: "fal.ai — kling/v4.5-preview/draft-to-video ↗",
  relatedTitle: "立即进入 Studio 创作",
  relatedDesc: "三大工作流默认配置 3 秒 480p 草稿（20 积分），零压力试拍。",
  relatedT2v: "Kling 4.5 文生视频（20 积分起）",
  relatedI2v: "Kling 4.5 图生视频（支持首尾帧）",
  relatedR2v: "Kling 4.5 参考生视频（最多 9 图）",
  relatedMuse: "Meta Muse Video 2（720p 原生音画）",
  relatedHappyWan: "HappyWan（限时 5 折 · 最长 45 秒）"
};

const ZH_TW: Kling45PageCopy = {
  ...ZH_CN,
  pageTitle: "Kling 4.5 Preview：45 秒立體聲敘事、20 點數 480p 草稿、免 VIP 升 1080p 與 9 圖參考 | DreamFace",
  pageDescription:
    "觀看 10 支真實 Kling 4.5 Preview 樣片（Cloudflare R2 極速播放），體驗雙聲道立體聲、26+ 語種口音對白與 16K Token 分鏡控制。在 DreamFace 3 秒 480p 草稿僅 20 點數可直接下載，14 天內免月費 VIP 一鍵升級 1080p。",
  breadcrumbHome: "首頁",
  breadcrumbVideo: "AI 影片",
  heroTitlePrefix: "用 Kling 4.5 Preview ",
  heroTitleAccent: "導演 45 秒立體聲短片。",
  heroLead: "原生雙聲道配樂、26+ 語種口音對白與 16K 分鏡控鏡——20 點數先跑 480p 草稿，滿意再免 VIP 一鍵升 1080p。",
  promoBanner: "DreamFace 專屬優勢 · 3 秒 480p 草稿僅 20 點數 · 直接下載 MP4 + 免 VIP 月費一鍵升級 1080p",
  ctaText: "20 點數跑 3 秒草稿",
  ctaImage: "首尾幀圖生影片",
  ctaReference: "9 圖參考生影片",
  availability: "全部 4 個官方介面已上線 DreamFace Studio · 點數永不過期 · 失敗自動全額退還。",
  visualBadge: "上新 · 3秒草稿 20 點數",
  creditsUnit: "點數",
  tryPromptInStudio: "20 點數去工作台試試",
  pricingCta: "20 點數立即體驗 Kling 4.5",
  pricingCardTitle: "480p 草稿 · 3 秒體驗檔（預設）",
  pricingCardPromoTag: "20 點數起步 · 480p 直接下載 + 14 天免 VIP 升 1080p",
  pricingCardSub: "無需月費 VIP · 點數永久有效 · 失敗自動全額退還點數",
  promptCta: "20 點數帶入工作台生成",
  relatedT2v: "Kling 4.5 文生影片（20 點數起）",
  relatedI2v: "Kling 4.5 圖生影片（支援首尾幀）",
  relatedR2v: "Kling 4.5 參考生影片（最多 9 圖）",
  relatedMuse: "Meta Muse Video 2（720p 原生影音）",
  relatedHappyWan: "HappyWan（限時 5 折 · 最長 45 秒）"
};

const OVERRIDES: Partial<Record<Locale, Partial<Kling45PageCopy>>> = {
  es: {
    pageTitle: "Kling 4.5 Preview en DreamFace: Video 45s estéreo, Borrador 480p (20 cr), 1080p sin VIP y 9 refs",
    pageDescription:
      "Mira 10 demos reales de Kling 4.5 Preview con audio estéreo y 26+ idiomas. Empieza con Borrador 480p de 3s por 20 créditos, descárgalo directo o mejóralo a 1080p en 1 clic sin suscripción VIP.",
    breadcrumbHome: "Inicio",
    breadcrumbVideo: "Video IA",
    eyebrow: "Kling 4.5 Preview · Video 45s Estéreo + 1080p sin VIP",
    heroTitlePrefix: "Dirige historias de 45s en ",
    heroTitleAccent: "Kling 4.5 Preview.",
    heroLead: "Música estéreo, diálogos en 26+ idiomas y storyboards de 16K tokens — prueba en 480p desde 20 créditos y mejora a 1080p sin VIP.",
    promoBanner: "EXCLUSIVO DREAMFACE · Borrador 3s 480p solo 20 créditos · Descarga 480p + 1080p sin suscripción VIP",
    ctaText: "Borrador 3s (20 cr)",
    ctaImage: "Imagen Inicio/Fin",
    ctaReference: "Video 9 Referencias",
    visualBadge: "NUEVO · 3s BORRADOR 20 CR",
    creditsUnit: "créditos",
    viewPrompt: "Ver prompt Studio",
    copyPrompt: "Copiar prompt",
    copiedPrompt: "Copiado ✓",
    tryPromptInStudio: "Probar en Studio (20 cr)",
    pricingCta: "Probar Kling 4.5 (20 cr)",
    promptCta: "Abrir prompt en Studio (20 cr)",
    faqTitle: "Preguntas frecuentes sobre Kling 4.5 Preview"
  },
  "pt-BR": {
    pageTitle: "Kling 4.5 Preview no DreamFace: Vídeo 45s estéreo, Rascunho 480p (20 cr), 1080p sem VIP e 9 refs",
    pageDescription:
      "Assista a 10 demos reais do Kling 4.5 Preview com áudio estéreo e 26+ idiomas. Comece no Rascunho 480p de 3s por 20 créditos, baixe na hora ou faça upgrade para 1080p sem assinatura VIP.",
    breadcrumbHome: "Início",
    breadcrumbVideo: "Vídeo IA",
    eyebrow: "Kling 4.5 Preview · Vídeo 45s Estéreo + 1080p sem VIP",
    heroTitlePrefix: "Dirija histórias de 45s no ",
    heroTitleAccent: "Kling 4.5 Preview.",
    heroLead: "Música estéreo, diálogos em 26+ idiomas e roteiros de 16K tokens — teste em 480p por 20 créditos e suba para 1080p sem VIP.",
    promoBanner: "EXCLUSIVO DREAMFACE · Rascunho 3s 480p por 20 créditos · Download direto + 1080p sem assinatura VIP",
    ctaText: "Rascunho 3s (20 cr)",
    ctaImage: "Imagem Início/Fim",
    ctaReference: "Vídeo 9 Referências",
    visualBadge: "NOVO · 3s RASCUNHO 20 CR",
    creditsUnit: "créditos",
    viewPrompt: "Ver prompt Studio",
    copyPrompt: "Copiar prompt",
    copiedPrompt: "Copiado ✓",
    tryPromptInStudio: "Testar no Studio (20 cr)",
    pricingCta: "Testar Kling 4.5 (20 cr)",
    promptCta: "Abrir prompt no Studio (20 cr)",
    faqTitle: "Perguntas frequentes sobre Kling 4.5 Preview"
  },
  fr: {
    pageTitle: "Kling 4.5 Preview sur DreamFace : Vidéo 45s stéréo, Brouillon 480p (20 cr), 1080p sans VIP & 9 réfs",
    pageDescription:
      "Découvrez 10 démos réelles de Kling 4.5 Preview avec audio stéréo et 26+ langues. Testez en Brouillon 480p (3s à 20 crédits) puis passez en 1080p en 1 clic sans abonnement VIP.",
    breadcrumbHome: "Accueil",
    breadcrumbVideo: "Vidéo IA",
    eyebrow: "Kling 4.5 Preview · Vidéo 45s Stéréo + 1080p sans VIP",
    heroTitlePrefix: "Réalisez des scènes de 45s en ",
    heroTitleAccent: "Kling 4.5 Preview.",
    heroLead: "Son stéréo natif, dialogues en 26+ langues et storyboards 16K tokens — testez dès 20 crédits, passez en 1080p sans VIP.",
    promoBanner: "EXCLUSIF DREAMFACE · Brouillon 3s 480p à 20 crédits · Téléchargement 480p + 1080p sans abonnement VIP",
    ctaText: "Brouillon 3s (20 cr)",
    ctaImage: "Image Début/Fin",
    ctaReference: "Vidéo 9 Références",
    visualBadge: "NOUVEAU · 3s BROUILLON 20 CR",
    creditsUnit: "crédits",
    viewPrompt: "Voir le prompt",
    copyPrompt: "Copier le prompt",
    copiedPrompt: "Copié ✓",
    tryPromptInStudio: "Essayer dans Studio (20 cr)",
    pricingCta: "Essayer Kling 4.5 (20 cr)",
    promptCta: "Ouvrir dans Studio (20 cr)",
    faqTitle: "FAQ Kling 4.5 Preview"
  },
  de: {
    pageTitle: "Kling 4.5 Preview auf DreamFace: 45s Stereo-Video, 480p-Entwurf (20 Cr), 1080p ohne VIP & 9 Refs",
    pageDescription:
      "Sieh dir 10 echte Kling 4.5 Preview Demos mit Stereo-Audio & 26+ Sprachen an. Starte mit 3s 480p-Entwurf für 20 Credits und upgrade Gewinner ohne VIP-Abo per 1-Klick auf 1080p.",
    breadcrumbHome: "Startseite",
    breadcrumbVideo: "KI-Video",
    eyebrow: "Kling 4.5 Preview · 45s Stereo-Video + 1080p ohne VIP",
    heroTitlePrefix: "Drehe 45s-Stories mit ",
    heroTitleAccent: "Kling 4.5 Preview.",
    heroLead: "2-Kanal-Stereo, Dialoge in 26+ Sprachen & 16K-Storyboards — ab 20 Credits im 480p-Entwurf testen, ohne VIP auf 1080p upgraden.",
    promoBanner: "DREAMFACE VORTEIL · 3s 480p-Entwurf nur 20 Credits · Direkter Download + 1080p ohne VIP-Abo",
    ctaText: "3s Entwurf (20 Cr)",
    ctaImage: "Start-/Endbild I2V",
    ctaReference: "9-Bilder-Referenzvideo",
    visualBadge: "NEU · 3s ENTWURF 20 CR",
    creditsUnit: "Credits",
    viewPrompt: "Studio-Prompt ansehen",
    copyPrompt: "Prompt kopieren",
    copiedPrompt: "Kopiert ✓",
    tryPromptInStudio: "Im Studio testen (20 Cr)",
    pricingCta: "Kling 4.5 starten (20 Cr)",
    promptCta: "Im Studio öffnen (20 Cr)",
    faqTitle: "Häufige Fragen zu Kling 4.5 Preview"
  },
  it: {
    pageTitle: "Kling 4.5 Preview su DreamFace: Video 45s stereo, Bozza 480p (20 cr), 1080p senza VIP e 9 ref",
    pageDescription:
      "Guarda 10 demo reali di Kling 4.5 Preview con audio stereo e 26+ lingue. Parti dalla Bozza 480p da 3s a 20 crediti e passa a 1080p in 1 clic senza abbonamento VIP.",
    breadcrumbHome: "Home",
    breadcrumbVideo: "Video IA",
    eyebrow: "Kling 4.5 Preview · Video 45s Stereo + 1080p senza VIP",
    heroTitlePrefix: "Dirigi storie da 45s con ",
    heroTitleAccent: "Kling 4.5 Preview.",
    heroLead: "Audio stereo a 2 canali, dialoghi in 26+ lingue e storyboard da 16K token — prova a 20 crediti e passa a 1080p senza VIP.",
    promoBanner: "ESCLUSIVA DREAMFACE · Bozza 3s 480p a 20 crediti · Download 480p + 1080p senza abbonamento VIP",
    ctaText: "Bozza 3s (20 cr)",
    ctaImage: "Immagine Inizio/Fine",
    ctaReference: "Video 9 Riferimenti",
    visualBadge: "NUOVO · BOZZA 3s 20 CR",
    creditsUnit: "crediti",
    viewPrompt: "Vedi prompt",
    copyPrompt: "Copia prompt",
    copiedPrompt: "Copiato ✓",
    tryPromptInStudio: "Prova in Studio (20 cr)",
    pricingCta: "Prova Kling 4.5 (20 cr)",
    promptCta: "Apri in Studio (20 cr)",
    faqTitle: "Domande frequenti su Kling 4.5 Preview"
  },
  nl: {
    pageTitle: "Kling 4.5 Preview op DreamFace: 45s stereovideo, 480p-concept (20 cr), 1080p zonder VIP & 9 refs",
    pageDescription:
      "Bekijk 10 echte Kling 4.5 Preview demo's met stereo-audio & 26+ talen. Start vanaf 20 credits (3s 480p) en upgrade binnen 14 dagen zonder VIP naar 1080p.",
    breadcrumbHome: "Home",
    breadcrumbVideo: "AI Video",
    eyebrow: "Kling 4.5 Preview · 45s Stereo + 1080p zonder VIP",
    heroTitlePrefix: "Regisseer 45s-verhalen met ",
    heroTitleAccent: "Kling 4.5 Preview.",
    promoBanner: "DREAMFACE VOORDEEL · 3s 480p-concept slechts 20 credits · Directe download + 1080p zonder VIP-abo",
    ctaText: "3s Concept (20 cr)",
    ctaImage: "Start-/Eindbeeld",
    ctaReference: "9-Beelden Referentievideo",
    visualBadge: "NIEUW · 3s CONCEPT 20 CR",
    creditsUnit: "credits",
    tryPromptInStudio: "Test in Studio (20 cr)",
    pricingCta: "Start Kling 4.5 (20 cr)",
    faqTitle: "Veelgestelde vragen over Kling 4.5 Preview"
  },
  ru: {
    pageTitle: "Kling 4.5 Preview в DreamFace: видео 45с со стерео, черновик 480p (20 кр), 1080p без VIP и 9 реф.",
    pageDescription:
      "Смотрите 10 реальных демо Kling 4.5 Preview со стереозвуком и 26+ языками. Черновик 480p (3с за 20 кредитов) с прямой загрузкой и апгрейдом до 1080p без VIP-подписки.",
    breadcrumbHome: "Главная",
    breadcrumbVideo: "ИИ-видео",
    eyebrow: "Kling 4.5 Preview · 45с Стерео + 1080p без VIP",
    heroTitlePrefix: "Снимайте 45с истории в ",
    heroTitleAccent: "Kling 4.5 Preview.",
    heroLead: "Двухканальное стерео, диалоги на 26+ языках и раскадровки до 16K токенов — тест от 20 кр., апгрейд до 1080p без VIP.",
    promoBanner: "ПРЕИМУЩЕСТВО DREAMFACE · 3с черновик 480p за 20 кр · Прямая загрузка + 1080p без VIP-подписки",
    ctaText: "3с черновик (20 кр)",
    ctaImage: "Первый/последний кадр",
    ctaReference: "Видео по 9 референсам",
    visualBadge: "НОВИНКА · 3с ЧЕРНОВИК 20 КР",
    creditsUnit: "кредитов",
    viewPrompt: "Показать промпт",
    copyPrompt: "Копировать",
    copiedPrompt: "Скопировано ✓",
    tryPromptInStudio: "Открыть в Студии (20 кр)",
    pricingCta: "Попробовать Kling 4.5 (20 кр)",
    promptCta: "Открыть в Студии (20 кр)",
    faqTitle: "Частые вопросы о Kling 4.5 Preview"
  },
  ja: {
    pageTitle: "Kling 4.5 Preview（DreamFace）：45秒ステレオ動画・20cr 480pドラフト・VIP不要で1080p変換・9枚参照",
    pageDescription:
      "2chステレオ音声と26言語以上に対応するKling 4.5 Previewの実機デモ10本を公開。DreamFaceなら3秒480pドラフト20クレジット、VIPサブスク不要で14日以内に1クリック1080p高画質化。",
    breadcrumbHome: "ホーム",
    breadcrumbVideo: "AI動画",
    eyebrow: "Kling 4.5 Preview · 45秒ステレオ動画＋VIP不要1080p",
    heroTitlePrefix: "45秒の物語を演出する ",
    heroTitleAccent: "Kling 4.5 Preview.",
    heroLead: "2chステレオ音楽・26言語以上の発話＆方言・16Kトークン絵コンテ。3秒480pドラフト20crから検証、VIP不要で1080p変換。",
    promoBanner: "DreamFace限定 · 3秒480pドラフト20クレジット · 即保存＋VIPサブスク不要で14日間1080p変換",
    ctaText: "3秒ドラフト開始 (20cr)",
    ctaImage: "開始/終了フレーム I2V",
    ctaReference: "9枚参照動画",
    visualBadge: "新着 · 3秒ドラフト 20CR",
    creditsUnit: "クレジット",
    viewPrompt: "プロンプトを見る",
    copyPrompt: "コピー",
    copiedPrompt: "コピー済み ✓",
    tryPromptInStudio: "Studioで試す (20cr)",
    pricingCta: "Kling 4.5 を試す (20cr)",
    promptCta: "Studioでこのプロンプトを試す",
    faqTitle: "Kling 4.5 Preview よくある質問"
  },
  ko: {
    pageTitle: "Kling 4.5 Preview (DreamFace): 45초 스테레오 영상, 20크레딧 480p 초안, VIP 없이 1080p & 9장 참조",
    pageDescription:
      "2채널 스테레오 오디오와 26개 이상 언어를 지원하는 Kling 4.5 Preview 실제 데모 10편을 확인하세요. 3초 480p 초안 20크레딧, VIP 구독 없이 14일 내 원클릭 1080p 업그레이드.",
    breadcrumbHome: "홈",
    breadcrumbVideo: "AI 영상",
    eyebrow: "Kling 4.5 Preview · 45초 스테레오 + VIP 없는 1080p",
    heroTitlePrefix: "45초 스토리를 연출하는 ",
    heroTitleAccent: "Kling 4.5 Preview.",
    heroLead: "2채널 스테레오 사운드, 26+ 언어 대사, 16K 토큰 스토리보드 — 20크레딧 480p 초안으로 테스트하고 VIP 없이 1080p 완성.",
    promoBanner: "DreamFace 혜택 · 3초 480p 초안 20크레딧 · 즉시 다운로드 + VIP 구독 없이 14일 내 1080p 업그레이드",
    ctaText: "3초 초안 시작 (20cr)",
    ctaImage: "시작/끝 프레임 I2V",
    ctaReference: "9장 참조 영상",
    visualBadge: "신규 · 3초 초안 20CR",
    creditsUnit: "크레딧",
    viewPrompt: "프롬프트 보기",
    copyPrompt: "복사",
    copiedPrompt: "복사됨 ✓",
    tryPromptInStudio: "Studio에서 테스트 (20cr)",
    pricingCta: "Kling 4.5 시작 (20cr)",
    promptCta: "Studio에서 바로 실행 (20cr)",
    faqTitle: "Kling 4.5 Preview 자주 묻는 질문"
  },
  vi: {
    pageTitle: "Kling 4.5 Preview trên DreamFace: Video 45s stereo, Nháp 480p (20 cr), 1080p không cần VIP & 9 ảnh mẫu",
    pageDescription:
      "Xem 10 demo Kling 4.5 Preview thực tế có âm thanh stereo & 26+ ngôn ngữ. Bắt đầu từ 20 credit (nháp 3s 480p) và nâng cấp 1080p trong 14 ngày không cần gói VIP.",
    breadcrumbHome: "Trang chủ",
    breadcrumbVideo: "Video AI",
    eyebrow: "Kling 4.5 Preview · Video 45s Stereo + 1080p không cần VIP",
    heroTitlePrefix: "Đạo diễn video 45s với ",
    heroTitleAccent: "Kling 4.5 Preview.",
    promoBanner: "ƯU ĐIỂM DREAMFACE · Nháp 3s 480p chỉ 20 credit · Tải trực tiếp + nâng cấp 1080p không cần VIP",
    ctaText: "Bản nháp 3s (20 cr)",
    ctaImage: "Ảnh Đầu/Cuối I2V",
    ctaReference: "Video 9 Ảnh Mẫu",
    visualBadge: "MỚI · NHÁP 3s 20 CR",
    creditsUnit: "credit",
    tryPromptInStudio: "Thử trong Studio (20 cr)",
    pricingCta: "Thử Kling 4.5 (20 cr)",
    faqTitle: "Câu hỏi thường gặp về Kling 4.5 Preview"
  },
  th: {
    pageTitle: "Kling 4.5 Preview บน DreamFace: วิดีโอ 45 วิ สเตอริโอ ร่าง 480p (20 เครดิต) 1080p ไม่ต้อง VIP & 9 ภาพอ้างอิง",
    pageDescription:
      "ชมเดโมจริง 10 คลิปของ Kling 4.5 Preview พร้อมเสียงสเตอริโอ 2 แชนเนลและ 26+ ภาษา เริ่มต้นโหมดร่าง 3 วิ 20 เครดิต อัปเกรด 1080p ภายใน 14 วันโดยไม่ต้องสมัคร VIP",
    breadcrumbHome: "หน้าแรก",
    breadcrumbVideo: "วิดีโอ AI",
    eyebrow: "Kling 4.5 Preview · วิดีโอ 45 วิ สเตอริโอ + 1080p ไม่ต้อง VIP",
    heroTitlePrefix: "กำกับเรื่องราว 45 วิ ด้วย ",
    heroTitleAccent: "Kling 4.5 Preview.",
    promoBanner: "สิทธิพิเศษ DreamFace · ร่าง 3 วิ 480p เพียง 20 เครดิต · โหลดตรงได้เลย + 1080p ไม่ต้องสมัคร VIP",
    ctaText: "เริ่มร่าง 3 วิ (20 เครดิต)",
    ctaImage: "ภาพต้น/ท้าย I2V",
    ctaReference: "วิดีโออ้างอิง 9 ภาพ",
    visualBadge: "ใหม่ · ร่าง 3 วิ 20 เครดิต",
    creditsUnit: "เครดิต",
    tryPromptInStudio: "ลองใน Studio (20 เครดิต)",
    pricingCta: "ลองใช้ Kling 4.5 (20 เครดิต)",
    faqTitle: "คำถามที่พบบ่อยเกี่ยวกับ Kling 4.5 Preview"
  },
  ar: {
    pageTitle: "Kling 4.5 Preview على DreamFace: فيديو 45ث ستيريو، مسودة 480p بـ 20 رصيد، 1080p دون VIP و9 صور",
    pageDescription:
      "شاهد 10 نماذج حقيقية من Kling 4.5 Preview بصوت ستيريو وأكثر من 26 لغة. ابدأ بمسودة 3ث 480p مقابل 20 رصيدًا ورقّ إلى 1080p خلال 14 يومًا دون اشتراك VIP.",
    breadcrumbHome: "الرئيسية",
    breadcrumbVideo: "فيديو AI",
    eyebrow: "Kling 4.5 Preview · فيديو 45ث ستيريو + 1080p دون VIP",
    heroTitlePrefix: "أخرج قصصًا حتى 45ث مع ",
    heroTitleAccent: "Kling 4.5 Preview.",
    promoBanner: "ميزة DreamFace · مسودة 3ث 480p بـ 20 رصيدًا · تنزيل مباشر + ترقية 1080p دون اشتراك VIP",
    ctaText: "مسودة 3ث (20 رصيد)",
    ctaImage: "إطار بداية/نهاية",
    ctaReference: "فيديو 9 صور مرجعية",
    visualBadge: "جديد · مسودة 3ث 20 رصيد",
    creditsUnit: "رصيد",
    tryPromptInStudio: "جرّب في الاستوديو (20 رصيد)",
    pricingCta: "جرّب Kling 4.5 (20 رصيد)",
    faqTitle: "الأسئلة الشائعة حول Kling 4.5 Preview"
  },
  he: {
    pageTitle: "Kling 4.5 Preview ב-DreamFace: וידאו 45 שנ׳ סטריאו, טיוטת 480p ב-20 קר׳, 1080p ללא VIP ו-9 תמונות",
    pageDescription:
      "צפו ב-10 דוגמאות אמיתיות של Kling 4.5 Preview עם אודיו סטריאו ו-26+ שפות. התחילו מטיוטת 3 שנ׳ ב-20 קרדיטים ושדרגו ל-1080p תוך 14 יום ללא מנוי VIP.",
    breadcrumbHome: "דף הבית",
    breadcrumbVideo: "וידאו AI",
    eyebrow: "Kling 4.5 Preview · וידאו 45 שנ׳ סטריאו + 1080p ללא VIP",
    heroTitlePrefix: "ביימו סצנות של 45 שנ׳ עם ",
    heroTitleAccent: "Kling 4.5 Preview.",
    promoBanner: "יתרון DreamFace · טיוטת 3 שנ׳ 480p ב-20 קרדיטים · הורדה ישירה + 1080p ללא מנוי VIP",
    ctaText: "טיוטת 3 שנ׳ (20 קר׳)",
    ctaImage: "תמונת פתיחה/סיום",
    ctaReference: "וידאו 9 תמונות ייחוס",
    visualBadge: "חדש · טיוטת 3 שנ׳ 20 קר׳",
    creditsUnit: "קרדיטים",
    tryPromptInStudio: "נסו בסטודיו (20 קר׳)",
    pricingCta: "נסו את Kling 4.5 (20 קר׳)",
    faqTitle: "שאלות נפוצות על Kling 4.5 Preview"
  }
};

export function getKling45PageCopy(rawLocale?: string | null): { locale: Locale; copy: Kling45PageCopy } {
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  if (locale === "zh-CN") return { locale, copy: ZH_CN };
  if (locale === "zh-TW") return { locale, copy: ZH_TW };
  const override = OVERRIDES[locale];
  return { locale, copy: override ? { ...EN, ...override } : EN };
}
