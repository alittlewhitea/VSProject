import { defaultLocale, isLocale, type Locale } from "../../../i18n/routing";

export type MuseImage2PageCopy = {
  pageTitle: string;
  pageDescription: string;
  breadcrumbHome: string;
  breadcrumbImage: string;
  eyebrow: string;
  heroTitlePrefix: string;
  heroTitleAccent: string;
  heroLead: string;
  heroDescription: string;
  highlightPill: string;
  ctaText: string;
  ctaEdit: string;
  ctaVideo: string;
  availabilityPrefix: string;
  availabilityLinkLabel: string;
  availabilityDevLinkLabel: string;
  visualHeaderLabel: string;
  visualBadge: string;
  visualTryLink: string;
  highlightsTitle: string;
  highlightsLead: string;
  highlights: readonly [string, string, string][];
  featuredTitle: string;
  featuredLead: string;
  galleryTitle: string;
  galleryLead: string;
  promptGuideTitle: string;
  promptGuideLead: string;
  promptSteps: readonly [string, string][];
  pricingTitle: string;
  pricingLead: string;
  tableWorkflow: string;
  tableCount: string;
  tableFalPrice: string;
  tableDreamFaceCredits: string;
  tableTextToImage: string;
  tableImageToImage: string;
  tableImagesUnit: string;
  tableCreditsUnit: string;
  faqTitle: string;
  faqLead: string;
  bottomTitle: string;
  bottomLead: string;
  viewPrompt: string;
  copyPrompt: string;
  copiedPrompt: string;
  tryPromptInStudio: string;
  studioReturnLabel: string;
};

const EN: MuseImage2PageCopy = {
  pageTitle: "Meta Muse Image 2 — Photorealistic AI Image Generator & 10-Ref Editor | DreamFace",
  pageDescription:
    "Create grounded photographs, crisp posters with readable typography, and consistent 10-reference image edits with Meta Muse Image 2 on DreamFace — 3 credits per image.",
  breadcrumbHome: "Home",
  breadcrumbImage: "AI Image",
  eyebrow: "META AI · MUSE IMAGE 2 ON DREAMFACE",
  heroTitlePrefix: "Meta Muse Image 2 ",
  heroTitleAccent: "Grounded Realism & 10-Ref Editing",
  heroLead: "Photographs, posters, typography, and scoped multi-reference edits at 3 credits per image.",
  heroDescription:
    "Meta Muse Image 2 pairs physical lighting fidelity with exact aspect-ratio control (1:1, 16:9, 9:16, 3:2, 4:3, 21:9), readable lettering, and up to 10 reference images for character and product consistency — ready to animate straight into Muse Video 2.",
  highlightPill: "3 credits / image · Text to Image & 10-Ref Edit · Direct Muse Video 2 Pipeline",
  ctaText: "Try Muse Image 2 (Text to Image)",
  ctaEdit: "Edit with up to 10 References",
  ctaVideo: "Pair with Muse Video 2",
  availabilityPrefix: "Official Meta AI Research release — read the ",
  availabilityLinkLabel: "Meta Research Blog",
  availabilityDevLinkLabel: "Meta Developer Model Page",
  visualHeaderLabel: "OFFICIAL META AI SHOWCASE",
  visualBadge: "3 CR / IMAGE",
  visualTryLink: "Open this prompt in Studio →",
  highlightsTitle: "Why Creators Switch to Meta Muse Image 2",
  highlightsLead:
    "Built for production photography, readable graphic design, and tight multi-reference continuity instead of oversaturated AI cliches.",
  highlights: [
    [
      "Photochemical Realism",
      "Real contact shadows, optical falloff, and natural highlight rolloff.",
      "Follows Meta's 5-part photographic structure — lens, lighting, physical evidence, negative space, and film finish — without plastic HDR halos."
    ],
    [
      "Crisp Typography & Posters",
      "Accurate lettering, diagrams, and commercial layouts.",
      "Wrap literal titles, signage, or packaging copy in double quotes for clean, legible spelling across editorial posters and product ads."
    ],
    [
      "Up to 10 Reference Images",
      "Consistent characters, garments, and environments.",
      "Upload up to 10 images in Image to Image to combine subjects, swap settings, or apply scoped natural-language edits without breaking the rest of the frame."
    ],
    [
      "Muse Image 2 → Muse Video 2",
      "One-click handoff from locked still frame to 720p audio video.",
      "Establish characters, props, and opening frames in Muse Image 2 at 3 credits each, then animate them directly in Muse Video 2 with synchronized sound."
    ]
  ],
  featuredTitle: "Official Meta Muse Image 2 Showcase & Full Prompts",
  featuredLead:
    "Explore official Meta AI Research outputs hosted on DreamFace CDN. Expand any prompt to copy it or launch directly in Studio.",
  galleryTitle: "More Official Photography & Cinema Stills",
  galleryLead:
    "From documentary portraits and architectural interiors to telephoto landscapes and 35mm film stills — every example includes its full prompt.",
  promptGuideTitle: "Meta's 5-Part Prompting Scaffold for Muse Image 2",
  promptGuideLead:
    "Write clear physical descriptions instead of keyword soup. Meta's official Muse Image 2 guide recommends five concrete layers:",
  promptSteps: [
    ["1. Shot & Genre", "Start with camera distance, lens character, and genre (e.g., 35mm road-film still, wide interior photograph, deadpan editorial)."],
    ["2. Scene & Subject", "Describe exact posture, gaze, hand placement, wardrobe, and spatial relationships between people and objects."],
    ["3. Physical Evidence", "Add grounded physics: contact shadows, wind pulling fabric, water ripples, damp edges, and surface reflections."],
    ["4. Negative Space & Context", "Leave quiet walls, empty sky, or clean foreground so the frame feels composed rather than overcrowded."],
    ["5. Exposure, Grain & Quoted Text", "Specify where highlights clip or shadows fall off, and enclose any literal poster or label text in double quotes."]
  ],
  pricingTitle: "Transparent Pricing on DreamFace",
  pricingLead:
    "Both Text to Image and multi-reference Image to Image (up to 10 references) share the same flat rate — 3 credits per generated image.",
  tableWorkflow: "Workflow",
  tableCount: "Output Count",
  tableFalPrice: "Upstream List Price",
  tableDreamFaceCredits: "DreamFace Credits",
  tableTextToImage: "Text to Image",
  tableImageToImage: "Image to Image (Edit · up to 10 refs)",
  tableImagesUnit: "image(s)",
  tableCreditsUnit: "credits",
  faqTitle: "Muse Image 2 Frequently Asked Questions",
  faqLead: "Everything you need to know about aspect ratios, 10-reference editing, typography, and credits.",
  bottomTitle: "Ready to create with Meta Muse Image 2?",
  bottomLead: "Generate grounded stills at 3 credits per image, then animate your best frames in Muse Video 2.",
  viewPrompt: "View Prompt",
  copyPrompt: "Copy Prompt",
  copiedPrompt: "Copied",
  tryPromptInStudio: "Try in Studio",
  studioReturnLabel: "Return to Studio"
};

const ZH_CN: MuseImage2PageCopy = {
  pageTitle: "Meta Muse Image 2 — 写实 AI 绘图、精准文字排版与 10 图参考编辑 | DreamFace",
  pageDescription:
    "在 DreamFace 上直接使用 Meta Muse Image 2：照片级物理光影、精准海报文字排版、最多 10 张参考图一致性编辑，每张仅 3 积分，支持一键衔接 Muse Video 2 生成有声视频。",
  breadcrumbHome: "首页",
  breadcrumbImage: "AI 绘图",
  eyebrow: "META AI · MUSE IMAGE 2 已上线 DREAMFACE",
  heroTitlePrefix: "Meta Muse Image 2 ",
  heroTitleAccent: "照片级写实与 10 图多参考编辑",
  heroLead: "写实摄影、精准排版海报与局部自然语言编辑，单张仅需 3 积分。",
  heroDescription:
    "Meta Muse Image 2 具备极强的物理光影还原与构图克制感，内置 1:1、16:9、9:16、3:2、4:3、21:9 等常用画幅比例，支持精准文字渲染与最多 10 张参考图融合编辑，并可一键衔接 Muse Video 2 生成 720p 原生音画视频。",
  highlightPill: "3 积分 / 张 · 文生图 & 10 图参考编辑 · 直连 Muse Video 2",
  ctaText: "立即体验文生图",
  ctaEdit: "10 图参考编辑",
  ctaVideo: "衔接 Muse Video 2",
  availabilityPrefix: "Meta AI Research 官方发布模型 — 查看 ",
  availabilityLinkLabel: "Meta 官方研究博客",
  availabilityDevLinkLabel: "Meta 开发者模型页",
  visualHeaderLabel: "META AI 官方样张",
  visualBadge: "3 积分 / 张",
  visualTryLink: "用此提示词打开工作台 →",
  highlightsTitle: "为什么创作者都在用 Meta Muse Image 2",
  highlightsLead: "告别过度锐化和塑料 HDR，为商业摄影、平面排版与多镜头视觉一致性而生。",
  highlights: [
    [
      "电影胶片级真实光影",
      "真实接触阴影、光学景深与自然高光滚落。",
      "原生擅长物理细节与留白构图，画面色彩克制、颗粒自然，没有廉价 AI 塑料感。"
    ],
    [
      "精准文字与海报排版",
      "清晰准确的标题字体、图表与广告设计。",
      "把需要出现在画面中的文字用英文双引号括起来，即可高质量渲染海报标题、包装文字与信息图。"
    ],
    [
      "最多 10 张参考图编辑",
      "角色、服装、商品与场景高度一致。",
      "在图生图工作流一次最多上传 10 张参考图，用自然语言只改局部细节，不破坏其余画面结构。"
    ],
    [
      "无缝联动 Muse Video 2",
      "先定妆出首帧，再一键驱动原生音画视频。",
      "用 3 积分快速生成高质量角色设定图与电影首帧，随后直接送入 Muse Video 2 生成 4–30 秒有声视频。"
    ]
  ],
  featuredTitle: "Meta Muse Image 2 官方精选样张与完整提示词",
  featuredLead: "全部为 Meta AI Research 官方展示图并托管于 DreamFace 加速节点，可展开查看完整提示词、一键复制或直接带入工作台复现。",
  galleryTitle: "更多官方纪实摄影、风光与电影剧照",
  galleryLead: "涵盖 35mm 胶片电影帧、纪实人像、室内建筑与长焦自然风光，每张均附完整官方 Prompt。",
  promptGuideTitle: "Meta 官方推荐的 5 层提示词写法",
  promptGuideLead: "相比堆砌画质关键词，Muse Image 2 更擅长理解清晰的物理与摄影描述：",
  promptSteps: [
    ["1. 镜头与体裁", "开头明确景别、焦段和画面体裁（如 35mm 公路电影剧照、广角室内纪实摄影、中长焦风光）。"],
    ["2. 主体与动作", "交代人物姿态、视线方向、手部动作、服装细节以及人与物体之间的空间关系。"],
    ["3. 物理证据", "补充真实世界的物理痕迹：接触阴影、风吹衣角、水面波纹、材质反光与湿润边缘。"],
    ["4. 环境与留白", "刻意保留干净的墙面、天空或前景桌面，让构图呼吸感更强、更像真实摄影。"],
    ["5. 曝光质感与双引号文字", "说明高光过曝/暗部压低与胶片颗粒，需要渲染的画面文字直接用双引号括起。"]
  ],
  pricingTitle: "透明积分定价",
  pricingLead: "文生图与图生图（含多达 10 张参考图编辑）统一计费，每生成 1 张图仅需 3 积分。",
  tableWorkflow: "工作流",
  tableCount: "生成数量",
  tableFalPrice: "上游官方单价",
  tableDreamFaceCredits: "DreamFace 积分",
  tableTextToImage: "文生图 (Text to Image)",
  tableImageToImage: "图生图编辑 (最多 10 张参考图)",
  tableImagesUnit: "张",
  tableCreditsUnit: "积分",
  faqTitle: "Muse Image 2 常见问题",
  faqLead: "关于画幅比例、10 图参考编辑、文字排版与积分计费的常见解答。",
  bottomTitle: "准备好用 Meta Muse Image 2 创作了吗？",
  bottomLead: "每张 3 积分快速生成写实大片，并可直接一键导入 Muse Video 2 动起来。",
  viewPrompt: "查看提示词",
  copyPrompt: "复制提示词",
  copiedPrompt: "已复制",
  tryPromptInStudio: "去工作台生成",
  studioReturnLabel: "返回创作工作台"
};

const ZH_TW: MuseImage2PageCopy = {
  ...ZH_CN,
  pageTitle: "Meta Muse Image 2 — 寫實 AI 繪圖、精準文字排版與 10 圖參考編輯 | DreamFace",
  pageDescription:
    "在 DreamFace 直接使用 Meta Muse Image 2：照片級物理光影、精準海報文字排版、最多 10 張參考圖一致性編輯，每張僅 3 點數。",
  breadcrumbHome: "首頁",
  breadcrumbImage: "AI 繪圖",
  eyebrow: "META AI · MUSE IMAGE 2 已上線 DREAMFACE",
  heroTitleAccent: "照片級寫實與 10 圖多參考編輯",
  heroLead: "寫實攝影、精準排版海報與局部自然語言編輯，單張僅需 3 點數。",
  highlightPill: "3 點數 / 張 · 文生圖 & 10 圖參考編輯 · 直連 Muse Video 2",
  ctaText: "立即體驗文生圖",
  ctaEdit: "10 圖參考編輯",
  ctaVideo: "銜接 Muse Video 2",
  visualHeaderLabel: "META AI 官方樣張",
  visualBadge: "3 點數 / 張",
  visualTryLink: "用此提示詞開啟工作台 →",
  tableDreamFaceCredits: "DreamFace 點數",
  tableCreditsUnit: "點數",
  viewPrompt: "查看提示詞",
  copyPrompt: "複製提示詞",
  copiedPrompt: "已複製",
  tryPromptInStudio: "去工作台生成",
  studioReturnLabel: "返回創作工作台"
};

export function getMuseImage2PageCopy(rawLocale?: string | null): { locale: Locale; copy: MuseImage2PageCopy } {
  const locale: Locale = rawLocale && isLocale(rawLocale) ? rawLocale : defaultLocale;
  if (locale === "zh-CN") return { locale, copy: ZH_CN };
  if (locale === "zh-TW") return { locale, copy: ZH_TW };
  return { locale, copy: EN };
}
