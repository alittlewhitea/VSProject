import { defaultLocale, isLocale, isRtlLocale, locales, type Locale } from "../../i18n/routing";
import { absoluteUrl, siteUrl } from "../../lib/site-url";

export type CompetitorKey = "higgsfield" | "runway" | "kling-ai" | "pika" | "artlist" | "heygen";

export type CompareHubCopy = {
  pageTitle: string;
  pageDescription: string;
  ogTitle: string;
  ogDescription: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  readComparison: string;
  cards: Record<CompetitorKey, { title: string; description: string }>;
};

export type CompareChromeCopy = {
  home: string;
  comparisons: string;
  eyebrow: string;
  updatedLabel: string;
  pricesUsd: string;
  pricesUsdBeforeVat: string;
  verdictLabel: string;
  pricingAtAGlance: string;
  productOverview: string;
  featureMatrix: string;
  purchaseComparison: string;
  pricingBillingHeading: string;
  useCaseMatrix: string;
  featureAnalysis: string;
  faqHeading: string;
  ctaEyebrow: string;
  ctaButton: string;
  sourcesHeading: string;
  featureCol: string;
  scenarioCol: string;
  bestFitCol: string;
  reasonCol: string;
  planCol: string;
  monthlyCol: string;
  annualCol: string;
  creditsCol: string;
  checkOfficialPricing: string;
  seeDreamfacePricing: string;
  dreamfaceCreditPacksHeading: string;
};

export type CompetitorLocalizedCopy = {
  metaTitle: string;
  metaDescription: string;
  ogTitle: string;
  ogDescription: string;
  h1: string;
  summary: string;
  verdict: string;
  ctaEyebrow: string;
  ctaButton: string;
};

export type CompareLocaleCopy = {
  hub: CompareHubCopy;
  chrome: CompareChromeCopy;
  competitors: Record<CompetitorKey, CompetitorLocalizedCopy>;
};

export function resolveCompareLocale(rawLocale?: string | null): Locale {
  if (isLocale(rawLocale)) return rawLocale;
  return defaultLocale;
}

export function localizeCompareHref(locale: Locale, path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return locale === defaultLocale ? normalized : `/${locale}${normalized}`;
}

export function buildCompareAlternates(path: string, locale: Locale) {
  const baseUrl = siteUrl();
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const canonical = absoluteUrl(baseUrl, localizeCompareHref(locale, normalized));
  const languages = {
    ...Object.fromEntries(
      locales.map((code) => [code, absoluteUrl(baseUrl, localizeCompareHref(code, normalized))])
    ),
    "x-default": absoluteUrl(baseUrl, localizeCompareHref(defaultLocale, normalized))
  };
  return { canonical, languages };
}

export function getCompareDir(locale: Locale): "ltr" | "rtl" {
  return isRtlLocale(locale) ? "rtl" : "ltr";
}

const COMPARE_COPY: Record<Locale, CompareLocaleCopy> = {
  en: {
    hub: {
      pageTitle: "AI Video Platform Comparisons",
      pageDescription: "Objective, source-linked comparisons of DreamFace and other AI video creation platforms.",
      ogTitle: "AI Video Platform Comparisons | DreamFace",
      ogDescription: "Compare AI video platforms by pricing, model access, workflows, and best-fit use cases.",
      eyebrow: "AI platform research",
      title: "DreamFace competitor comparisons",
      subtitle: "Purchase-focused comparisons built from public pricing, documented capabilities, and clearly dated source checks.",
      categoryLabel: "AI video and multimodal creation",
      readComparison: "Read comparison ->",
      cards: {
        higgsfield: {
          title: "DreamFace vs Higgsfield",
          description: "Compare one-time credit packs, monthly and annual plans, cinematic controls, avatars, voice tools, and marketing workflows."
        },
        runway: {
          title: "DreamFace vs Runway",
          description: "Compare one-time credit packs, monthly and annual plans, credits, AI video, editing, avatars, audio, and high-volume workflows."
        },
        "kling-ai": {
          title: "DreamFace vs Kling AI",
          description: "Compare one-time credit packs, monthly and annual plans, credits, Kling-native video controls, avatars, voice, and multi-model workflows."
        },
        pika: {
          title: "DreamFace vs Pika",
          description: "Compare one-time credit packs, monthly and annual plans, credits, Pika effects, frame animation, avatars, voice, and marketing workflows."
        },
        artlist: {
          title: "DreamFace vs Artlist",
          description: "Compare one-time credit packs, AI Suite monthly and annual plans, credits, stock media, licensing, avatars, voice, music, and production workflows."
        },
        heygen: {
          title: "DreamFace vs HeyGen",
          description: "Compare one-time credit packs, monthly and annual plans, credits, digital twins, stock avatars, voice cloning, video translation, and localization workflows."
        }
      }
    },
    chrome: {
      home: "Home",
      comparisons: "Comparisons",
      eyebrow: "Independent purchase guide",
      updatedLabel: "Comparison updated October 27, 2026",
      pricesUsd: "Prices in USD",
      pricesUsdBeforeVat: "Prices in USD, before VAT",
      verdictLabel: "AI verdict",
      pricingAtAGlance: "Pricing and plans at a glance",
      productOverview: "Product overview",
      featureMatrix: "Feature comparison matrix",
      purchaseComparison: "Purchase comparison",
      pricingBillingHeading: "Pricing and billing comparison",
      useCaseMatrix: "Use-case matrix",
      featureAnalysis: "Feature-by-feature analysis",
      faqHeading: "Frequently asked questions",
      ctaEyebrow: "Try the lower-commitment path",
      ctaButton: "View current credit packs",
      sourcesHeading: "Sources and methodology",
      featureCol: "Feature",
      scenarioCol: "Scenario",
      bestFitCol: "Best fit",
      reasonCol: "Reason",
      planCol: "Plan",
      monthlyCol: "Monthly billing",
      annualCol: "Annual billing",
      creditsCol: "Published credit allowance",
      checkOfficialPricing: "Check official pricing",
      seeDreamfacePricing: "See DreamFace pricing",
      dreamfaceCreditPacksHeading: "DreamFace one-time credit packs"
    },
    competitors: {
      higgsfield: {
        metaTitle: "DreamFace vs Higgsfield: Pricing, Plans & AI Video (2026)",
        metaDescription: "Compare DreamFace and Higgsfield pricing, annual plans, model access, AI video, avatars, voice tools, cinematic controls, and best-fit use cases.",
        ogTitle: "DreamFace vs Higgsfield: Which AI Video Generator Fits Your Workflow?",
        ogDescription: "A source-linked comparison of pricing, model access, video workflows, avatars, audio, and cinematic controls.",
        h1: "DreamFace vs Higgsfield: Which AI Video Generator Is Better in 2026?",
        summary: "DreamFace emphasizes accessible multi-model creation across video, images, talking avatars, and voice. Higgsfield emphasizes cinematic direction, persistent character workflows, and higher-volume production plans.",
        verdict: "DreamFace is the lower-commitment option for creators who want broad model access and integrated avatars, voice, image, and video tools. Higgsfield is best suited to creators who prioritize its Cinema Studio controls, Soul ID workflow, and larger production subscriptions.",
        ctaEyebrow: "Try the lower-commitment path",
        ctaButton: "View current credit packs"
      },
      runway: {
        metaTitle: "DreamFace vs Runway: Pricing, Plans & AI Video (2026)",
        metaDescription: "Compare DreamFace and Runway pricing, credit packs, credits, model access, AI video, avatars, voice tools, editing, and best-fit workflows.",
        ogTitle: "DreamFace vs Runway: Which AI Video Platform Fits Your Workflow?",
        ogDescription: "A source-linked comparison of pricing, credits, model access, avatars, voice, editing, and video workflows.",
        h1: "DreamFace vs Runway: Which AI Video Generator Is Better in 2026?",
        summary: "DreamFace emphasizes low-commitment multi-model creation, talking avatars, voice, and marketing templates. Runway emphasizes AI video generation, editing, visual effects, and higher-volume production workspaces.",
        verdict: "DreamFace is the lower-commitment choice for creators who need multiple model providers, avatars, voice, images, video, and reusable marketing formats. Runway is the stronger fit for teams centered on video editing, VFX, Runway's native generation workflow, and large monthly credit allocations.",
        ctaEyebrow: "Try the lower-commitment path",
        ctaButton: "View current credit packs"
      },
      "kling-ai": {
        metaTitle: "DreamFace vs Kling AI: Pricing, Plans & AI Video (2026)",
        metaDescription: "Compare DreamFace and Kling AI pricing, credit packs, credits, video models, native audio, avatars, voice tools, templates, and best-fit workflows.",
        ogTitle: "DreamFace vs Kling AI: Which AI Video Platform Fits You?",
        ogDescription: "A source-linked comparison of pricing, credits, model access, native audio, avatars, voice, and video workflows.",
        h1: "DreamFace vs Kling AI: Which AI Video Generator Is Better in 2026?",
        summary: "DreamFace combines multiple model providers with avatars, voice, image tools, and marketing templates. Kling AI focuses on its own image and video model family, including native audio, multi-shot generation, motion control, and element consistency.",
        verdict: "DreamFace is the stronger all-in-one option for creators who want multi-model access, talking avatars, voice, image tools, and reusable marketing templates without automatic renewal. Kling AI is the stronger specialist choice for creators centered on Kling's newest native controls and multi-shot video workflows.",
        ctaEyebrow: "Try the lower-commitment path",
        ctaButton: "View current credit packs"
      },
      pika: {
        metaTitle: "DreamFace vs Pika: Pricing, Plans & AI Video (2026)",
        metaDescription: "Compare DreamFace and Pika pricing, credit packs, credits, AI video, effects, video editing, avatars, voice tools, templates, and best-fit workflows.",
        ogTitle: "DreamFace vs Pika: Which AI Video Platform Fits You?",
        ogDescription: "A source-linked comparison of pricing, credits, video tools, effects, avatars, voice, and marketing workflows.",
        h1: "DreamFace vs Pika: Which AI Video Generator Is Better in 2026?",
        summary: "DreamFace combines video generation with talking avatars, voice, image tools, and marketing templates. Pika focuses on social-first video generation and transformation through Pika 2.5, Pikaframes, Pikascenes, Pikadditions, Pikaswaps, Pikatwists, and Pikaffects.",
        verdict: "DreamFace is the broader multimodal workspace for creators who need talking avatars, AI voice, image tools, video generation, and marketing templates with one-time credit packs. Pika is the stronger specialist choice for social-first video effects and frame-to-frame transformations.",
        ctaEyebrow: "Try the lower-commitment path",
        ctaButton: "View current credit packs"
      },
      artlist: {
        metaTitle: "DreamFace vs Artlist: Pricing, Plans & AI Video (2026)",
        metaDescription: "Compare DreamFace and Artlist pricing, credit packs, AI credits, video, image, voice, music, avatars, stock assets, licensing, and best-fit workflows.",
        ogTitle: "DreamFace vs Artlist: Which AI Creative Platform Fits You?",
        ogDescription: "A source-linked comparison of pricing, credits, AI tools, stock assets, licensing, avatars, voice, and production workflows.",
        h1: "DreamFace vs Artlist: Which AI Creative Suite Is Better in 2026?",
        summary: "DreamFace is a focused AI creation workspace for video, images, talking avatars, voice, and marketing templates. Artlist combines AI generation and production tools with a large licensed catalog of music, sound effects, footage, templates, plugins, and LUTs.",
        verdict: "DreamFace is the lower-commitment choice for creators who primarily need AI video, images, talking avatars, voice, and marketing templates. Artlist is the stronger fit for production teams that need AI tools paired with licensed stock music, SFX, footage, and plugins.",
        ctaEyebrow: "Try the lower-commitment path",
        ctaButton: "View current credit packs"
      },
      heygen: {
        metaTitle: "DreamFace vs HeyGen: Pricing, Annual Plans & AI Avatars (2026)",
        metaDescription: "Compare HeyGen monthly and annual pricing with DreamFace credit packs, plus AI avatars, video generation, voice and translation workflows.",
        ogTitle: "DreamFace vs HeyGen: Which AI Avatar Platform Fits You?",
        ogDescription: "A source-linked comparison of pricing, credits, avatars, digital twins, voice, localization, and multimodal creation.",
        h1: "DreamFace vs HeyGen: Which AI Avatar Video Platform Is Better in 2026?",
        summary: "DreamFace combines talking avatars with image, video, voice, and marketing creation. HeyGen specializes in digital twins, stock avatars, multilingual spokesperson videos, lip-sync translation, and business learning workflows.",
        verdict: "DreamFace is the lower-commitment multimodal workspace for creators who want talking avatars alongside general AI video, images, voice, and marketing assets. HeyGen is the stronger specialist choice for digital twins, stock avatars, lip-sync video translation, and enterprise training.",
        ctaEyebrow: "Try the lower-commitment path",
        ctaButton: "View current credit packs"
      }
    }
  },
  "zh-CN": {
    hub: {
      pageTitle: "AI 视频平台对比",
      pageDescription: "DreamFace 与主流 AI 视频创作平台的客观对比，附带公开来源与定价核查。",
      ogTitle: "AI 视频平台对比 | DreamFace",
      ogDescription: "按定价、模型支持、工作流与适用场景对比主流 AI 视频平台。",
      eyebrow: "AI 平台研究",
      title: "DreamFace 竞品对比",
      subtitle: "基于公开定价、官方文档能力与明确核查日期构建的选购导向对比。",
      categoryLabel: "AI 视频与多模态创作",
      readComparison: "查看对比 ->",
      cards: {
        higgsfield: {
          title: "DreamFace vs Higgsfield",
          description: "对比一次性积分包、月付/年付订阅、电影级镜头控制、数字人、语音工具与营销工作流。"
        },
        runway: {
          title: "DreamFace vs Runway",
          description: "对比一次性积分包、订阅方案、积分规则、AI 视频、剪辑特效、数字人、音频与高产工作流。"
        },
        "kling-ai": {
          title: "DreamFace vs Kling AI",
          description: "对比一次性积分包、订阅方案、Kling 原生视频控制、原生音频、数字人、语音与多模型工作流。"
        },
        pika: {
          title: "DreamFace vs Pika",
          description: "对比一次性积分包、订阅方案、Pika 特效、首尾帧动画、数字人、语音与营销工作流。"
        },
        artlist: {
          title: "DreamFace vs Artlist",
          description: "对比一次性积分包、AI Suite 订阅、素材库、商业授权、数字人、语音、音乐与制作工作流。"
        },
        heygen: {
          title: "DreamFace vs HeyGen",
          description: "对比一次性积分包、订阅方案、数字分身、形象库、声音克隆、视频翻译与本地化工作流。"
        }
      }
    },
    chrome: {
      home: "首页",
      comparisons: "平台对比",
      eyebrow: "独立选购指南",
      updatedLabel: "对比更新于 2026 年 10 月 27 日",
      pricesUsd: "价格单位：美元 (USD)",
      pricesUsdBeforeVat: "价格单位：美元 (USD，不含税)",
      verdictLabel: "核心结论",
      pricingAtAGlance: "定价与方案一览",
      productOverview: "产品概览",
      featureMatrix: "功能对比矩阵",
      purchaseComparison: "购买方案对比",
      pricingBillingHeading: "定价与计费对比",
      useCaseMatrix: "适用场景矩阵",
      featureAnalysis: "逐项深度分析",
      faqHeading: "常见问题",
      ctaEyebrow: "更低门槛开始体验",
      ctaButton: "查看当前积分包",
      sourcesHeading: "信息来源与方法说明",
      featureCol: "功能项",
      scenarioCol: "使用场景",
      bestFitCol: "更推荐",
      reasonCol: "原因",
      planCol: "方案",
      monthlyCol: "月付价格",
      annualCol: "年付价格",
      creditsCol: "公开积分额度",
      checkOfficialPricing: "查看官方定价",
      seeDreamfacePricing: "查看 DreamFace 定价",
      dreamfaceCreditPacksHeading: "DreamFace 一次性积分包"
    },
    competitors: {
      higgsfield: {
        metaTitle: "DreamFace vs Higgsfield：定价、方案与 AI 视频对比 (2026)",
        metaDescription: "对比 DreamFace 与 Higgsfield 的定价、年付方案、模型支持、AI 视频、数字人、语音工具与电影级镜头控制。",
        ogTitle: "DreamFace vs Higgsfield：哪款 AI 视频平台更适合你的工作流？",
        ogDescription: "附带公开来源的定价、模型、视频工作流、数字人与镜头控制对比。",
        h1: "DreamFace vs Higgsfield：2026 年哪款 AI 视频生成器更值得选？",
        summary: "DreamFace 主打易上手的多模型创作，覆盖视频、图像、口播数字人与语音；Higgsfield 侧重电影级镜头调度、角色一致性与高产制作订阅。",
        verdict: "如果你希望低门槛使用多模型视频、数字人、语音与图像工具，DreamFace 更灵活；如果你核心依赖 Cinema Studio 镜头控制与 Soul ID 角色一致性，Higgsfield 更契合。",
        ctaEyebrow: "更低门槛开始体验",
        ctaButton: "查看当前积分包"
      },
      runway: {
        metaTitle: "DreamFace vs Runway：定价、方案与 AI 视频对比 (2026)",
        metaDescription: "对比 DreamFace 与 Runway 的定价、积分包、模型支持、AI 视频、数字人、语音与剪辑工作流。",
        ogTitle: "DreamFace vs Runway：哪款 AI 视频平台更适合你的工作流？",
        ogDescription: "附带公开来源的定价、积分、模型、数字人、语音与剪辑工作流对比。",
        h1: "DreamFace vs Runway：2026 年哪款 AI 视频生成器更值得选？",
        summary: "DreamFace 侧重无自动续费的多模型创作、口播数字人、语音与营销模板；Runway 侧重 AI 视频生成、视频剪辑、视觉特效与高产工作区。",
        verdict: "需要多模型、数字人、语音与营销模板的创作者更适合 DreamFace；以专业剪辑、VFX 与 Runway 原生模型为核心的团队更适合 Runway。",
        ctaEyebrow: "更低门槛开始体验",
        ctaButton: "查看当前积分包"
      },
      "kling-ai": {
        metaTitle: "DreamFace vs Kling AI：定价、方案与 AI 视频对比 (2026)",
        metaDescription: "对比 DreamFace 与 Kling AI 的定价、积分包、视频模型、原生音频、数字人、语音与多模型工作流。",
        ogTitle: "DreamFace vs Kling AI：哪款 AI 视频平台更适合你？",
        ogDescription: "附带公开来源的定价、积分、模型支持、原生音频与数字人工作流对比。",
        h1: "DreamFace vs Kling AI：2026 年哪款 AI 视频生成器更值得选？",
        summary: "DreamFace 在同一工作区整合多模型、数字人、语音、图像与营销模板；Kling AI 专注自家视频与图像模型家族，提供原生音频与多镜头控制。",
        verdict: "想要一站式多模型创作、数字人与无自动续费积分包选 DreamFace；专注 Kling 最新原生控制与多镜头音视频生成选 Kling AI。",
        ctaEyebrow: "更低门槛开始体验",
        ctaButton: "查看当前积分包"
      },
      pika: {
        metaTitle: "DreamFace vs Pika：定价、方案与 AI 视频对比 (2026)",
        metaDescription: "对比 DreamFace 与 Pika 的定价、积分包、AI 视频、特效转换、数字人、语音与营销工作流。",
        ogTitle: "DreamFace vs Pika：哪款 AI 视频平台更适合你？",
        ogDescription: "附带公开来源的定价、积分、特效工具、数字人与营销工作流对比。",
        h1: "DreamFace vs Pika：2026 年哪款 AI 视频生成器更值得选？",
        summary: "DreamFace 整合视频生成、口播数字人、语音、图像与营销模板；Pika 专注社交向视频生成与 Pikaffects、Pikaframes 等创意变换。",
        verdict: "需要数字人、语音、图像与视频一体化创作选 DreamFace；主打社交短片特效与首尾帧动画选 Pika。",
        ctaEyebrow: "更低门槛开始体验",
        ctaButton: "查看当前积分包"
      },
      artlist: {
        metaTitle: "DreamFace vs Artlist：定价、方案与 AI 视频对比 (2026)",
        metaDescription: "对比 DreamFace 与 Artlist 的定价、积分包、AI 视频、音频、数字人、版权素材库与商业授权。",
        ogTitle: "DreamFace vs Artlist：哪款 AI 创意套件更适合你？",
        ogDescription: "附带公开来源的定价、积分、AI 工具、版权素材库与制作工作流对比。",
        h1: "DreamFace vs Artlist：2026 年哪款 AI 创意平台更值得选？",
        summary: "DreamFace 专注高性价比 AI 视频、图像、数字人与语音创作；Artlist 将 AI 工具与庞大的正版音乐、音效、视频素材及插件库结合。",
        verdict: "以 AI 生成、数字人与低门槛按需购买为主选 DreamFace；需要正版版权素材库与商业授权配套选 Artlist。",
        ctaEyebrow: "更低门槛开始体验",
        ctaButton: "查看当前积分包"
      },
      heygen: {
        metaTitle: "DreamFace vs HeyGen：定价、年付方案与 AI 数字人对比 (2026)",
        metaDescription: "对比 HeyGen 月付/年付方案与 DreamFace 一次性积分包，以及 AI 数字人、视频生成、语音与翻译工作流。",
        ogTitle: "DreamFace vs HeyGen：哪款 AI 数字人平台更适合你？",
        ogDescription: "附带公开来源的定价、积分、数字分身、语音、视频翻译与多模态创作对比。",
        h1: "DreamFace vs HeyGen：2026 年哪款 AI 数字人视频平台更值得选？",
        summary: "DreamFace 将口播数字人与图像、视频、语音及营销创作融合；HeyGen 专注数字分身、形象库、多语种口型翻译与企业培训工作流。",
        verdict: "需要低门槛多模态创作与数字人结合选 DreamFace；专注企业级数字分身、多语种口型翻译与培训系统选 HeyGen。",
        ctaEyebrow: "更低门槛开始体验",
        ctaButton: "查看当前积分包"
      }
    }
  },
  "zh-TW": {
    hub: {
      pageTitle: "AI 影片平台比較",
      pageDescription: "DreamFace 與主流 AI 影片創作平台的客觀比較，附公開來源與定價核查。",
      ogTitle: "AI 影片平台比較 | DreamFace",
      ogDescription: "依定價、模型支援、工作流與適用情境比較主流 AI 影片平台。",
      eyebrow: "AI 平台研究",
      title: "DreamFace 競品比較",
      subtitle: "依據公開定價、官方文件能力與明確核查日期打造的選購指南。",
      categoryLabel: "AI 影片與多模態創作",
      readComparison: "閱讀比較 ->",
      cards: {
        higgsfield: {
          title: "DreamFace vs Higgsfield",
          description: "比較一次性點數包、月付/年付方案、電影級鏡頭控制、數位人、語音工具與行銷工作流。"
        },
        runway: {
          title: "DreamFace vs Runway",
          description: "比較一次性點數包、訂閱方案、點數規則、AI 影片、剪輯特效、數位人與高產工作流。"
        },
        "kling-ai": {
          title: "DreamFace vs Kling AI",
          description: "比較一次性點數包、訂閱方案、Kling 原生影片控制、原生音訊、數位人與多模型工作流。"
        },
        pika: {
          title: "DreamFace vs Pika",
          description: "比較一次性點數包、訂閱方案、Pika 特效、首尾幀動畫、數位人與行銷工作流。"
        },
        artlist: {
          title: "DreamFace vs Artlist",
          description: "比較一次性點數包、AI Suite 訂閱、授權素材庫、數位人、語音、音樂與製作工作流。"
        },
        heygen: {
          title: "DreamFace vs HeyGen",
          description: "比較一次性點數包、訂閱方案、數位分身、形象庫、聲音複製與影片翻譯工作流。"
        }
      }
    },
    chrome: {
      home: "首頁",
      comparisons: "平台比較",
      eyebrow: "獨立選購指南",
      updatedLabel: "比較更新於 2026 年 10 月 27 日",
      pricesUsd: "價格單位：美元 (USD)",
      pricesUsdBeforeVat: "價格單位：美元 (USD，未稅)",
      verdictLabel: "核心結論",
      pricingAtAGlance: "定價與方案一覽",
      productOverview: "產品總覽",
      featureMatrix: "功能比較矩陣",
      purchaseComparison: "購買方案比較",
      pricingBillingHeading: "定價與計費比較",
      useCaseMatrix: "適用情境矩陣",
      featureAnalysis: "逐項深度分析",
      faqHeading: "常見問題",
      ctaEyebrow: "更低門檻開始體驗",
      ctaButton: "查看目前點數包",
      sourcesHeading: "資料來源與方法說明",
      featureCol: "功能項目",
      scenarioCol: "使用情境",
      bestFitCol: "更推薦",
      reasonCol: "原因",
      planCol: "方案",
      monthlyCol: "月付價格",
      annualCol: "年付價格",
      creditsCol: "公開點數額度",
      checkOfficialPricing: "查看官方定價",
      seeDreamfacePricing: "查看 DreamFace 定價",
      dreamfaceCreditPacksHeading: "DreamFace 一次性點數包"
    },
    competitors: {
      higgsfield: {
        metaTitle: "DreamFace vs Higgsfield：定價、方案與 AI 影片比較 (2026)",
        metaDescription: "比較 DreamFace 與 Higgsfield 的定價、年付方案、模型支援、AI 影片、數位人、語音與電影級鏡頭控制。",
        ogTitle: "DreamFace vs Higgsfield：哪款 AI 影片平台更適合你的工作流？",
        ogDescription: "附公開來源的定價、模型、影片工作流、數位人與鏡頭控制比較。",
        h1: "DreamFace vs Higgsfield：2026 年哪款 AI 影片生成器更好？",
        summary: "DreamFace 主打易上手的多模型創作，涵蓋影片、圖像、口播數位人與語音；Higgsfield 強調電影級鏡頭控制與角色一致性。",
        verdict: "想要低門檻多模型創作與整合數位人、語音工具選 DreamFace；重視 Cinema Studio 鏡頭控制與 Soul ID 角色一致性選 Higgsfield。",
        ctaEyebrow: "更低門檻開始體驗",
        ctaButton: "查看目前點數包"
      },
      runway: {
        metaTitle: "DreamFace vs Runway：定價、方案與 AI 影片比較 (2026)",
        metaDescription: "比較 DreamFace 與 Runway 的定價、點數包、模型支援、AI 影片、數位人、語音與剪輯工作流。",
        ogTitle: "DreamFace vs Runway：哪款 AI 影片平台更適合你的工作流？",
        ogDescription: "附公開來源的定價、點數、模型、數位人、語音與剪輯工作流比較。",
        h1: "DreamFace vs Runway：2026 年哪款 AI 影片生成器更好？",
        summary: "DreamFace 強調無自動續訂的多模型創作、數位人與行銷範本；Runway 強調 AI 影片生成、剪輯與視覺特效。",
        verdict: "需要多模型、數位人與語音工具的創作者更適合 DreamFace；以剪輯、VFX 與 Runway 原生工作流為主的團隊更適合 Runway。",
        ctaEyebrow: "更低門檻開始體驗",
        ctaButton: "查看目前點數包"
      },
      "kling-ai": {
        metaTitle: "DreamFace vs Kling AI：定價、方案與 AI 影片比較 (2026)",
        metaDescription: "比較 DreamFace 與 Kling AI 的定價、點數包、影片模型、原生音訊、數位人與多模型工作流。",
        ogTitle: "DreamFace vs Kling AI：哪款 AI 影片平台更適合你？",
        ogDescription: "附公開來源的定價、點數、模型支援、原生音訊與數位人工作流比較。",
        h1: "DreamFace vs Kling AI：2026 年哪款 AI 影片生成器更好？",
        summary: "DreamFace 整合多模型、數位人、語音與圖像工具；Kling AI 專注自家模型家族、原生音訊與多鏡頭控制。",
        verdict: "需要一站式多模型創作與一次性點數包選 DreamFace；專注 Kling 最新原生控制與多鏡頭影片選 Kling AI。",
        ctaEyebrow: "更低門檻開始體驗",
        ctaButton: "查看目前點數包"
      },
      pika: {
        metaTitle: "DreamFace vs Pika：定價、方案與 AI 影片比較 (2026)",
        metaDescription: "比較 DreamFace 與 Pika 的定價、點數包、AI 影片、特效轉換、數位人與行銷工作流。",
        ogTitle: "DreamFace vs Pika：哪款 AI 影片平台更適合你？",
        ogDescription: "附公開來源的定價、點數、特效工具、數位人與行銷工作流比較。",
        h1: "DreamFace vs Pika：2026 年哪款 AI 影片生成器更好？",
        summary: "DreamFace 結合影片生成、數位人、語音與圖像工具；Pika 專注社群短片特效與首尾幀轉換。",
        verdict: "需要多模態創作與數位人工作流選 DreamFace；主打 Pikaffects 與首尾幀動畫選 Pika。",
        ctaEyebrow: "更低門檻開始體驗",
        ctaButton: "查看目前點數包"
      },
      artlist: {
        metaTitle: "DreamFace vs Artlist：定價、方案與 AI 影片比較 (2026)",
        metaDescription: "比較 DreamFace 與 Artlist 的定價、點數包、AI 影片、音訊、數位人、素材庫與商業授權。",
        ogTitle: "DreamFace vs Artlist：哪款 AI 創意套件更適合你？",
        ogDescription: "附公開來源的定價、點數、AI 工具、授權素材庫與製作工作流比較。",
        h1: "DreamFace vs Artlist：2026 年哪款 AI 創意套件更好？",
        summary: "DreamFace 專注低門檻 AI 影片、圖像、數位人與語音；Artlist 結合 AI 工具與龐大正版音樂、音效與素材庫。",
        verdict: "以 AI 生成與按需點數包為主選 DreamFace；需要正版素材庫與商業授權配套選 Artlist。",
        ctaEyebrow: "更低門檻開始體驗",
        ctaButton: "查看目前點數包"
      },
      heygen: {
        metaTitle: "DreamFace vs HeyGen：定價、年付方案與 AI 數位人比較 (2026)",
        metaDescription: "比較 HeyGen 月付/年付定價與 DreamFace 一次性點數包，以及 AI 數位人、影片生成與翻譯工作流。",
        ogTitle: "DreamFace vs HeyGen：哪款 AI 數位人平台更適合你？",
        ogDescription: "附公開來源的定價、點數、數位分身、語音、翻譯與多模態創作比較。",
        h1: "DreamFace vs HeyGen：2026 年哪款 AI 數位人影片平台更好？",
        summary: "DreamFace 結合口播數位人與圖像、影片、語音創作；HeyGen 專精數位分身、形象庫、多語種對嘴翻譯與企業培訓。",
        verdict: "需要低門檻多模態創作與數位人結合選 DreamFace；專注企業級數位分身與多語種在地化選 HeyGen。",
        ctaEyebrow: "更低門檻開始體驗",
        ctaButton: "查看目前點數包"
      }
    }
  },
  "pt-BR": {
    hub: {
      pageTitle: "Comparações de Plataformas de Vídeo com IA",
      pageDescription: "Comparações objetivas com fontes verificadas entre DreamFace e outras plataformas de vídeo com IA.",
      ogTitle: "Comparações de Plataformas de Vídeo com IA | DreamFace",
      ogDescription: "Compare plataformas de vídeo com IA por preço, modelos, fluxos de trabalho e casos de uso.",
      eyebrow: "Pesquisa de plataformas de IA",
      title: "Comparações de concorrentes do DreamFace",
      subtitle: "Comparações focadas em compra baseadas em preços públicos, recursos documentados e fontes datadas.",
      categoryLabel: "Vídeo com IA e criação multimodal",
      readComparison: "Ler comparação ->",
      cards: {
        higgsfield: {
          title: "DreamFace vs Higgsfield",
          description: "Compare pacotes de créditos avulsos, planos mensais e anuais, controles cinematográficos, avatares, voz e marketing."
        },
        runway: {
          title: "DreamFace vs Runway",
          description: "Compare pacotes de créditos, planos, vídeo com IA, edição, efeitos visuais, avatares e fluxos de alto volume."
        },
        "kling-ai": {
          title: "DreamFace vs Kling AI",
          description: "Compare pacotes de créditos, planos, controles nativos da Kling, áudio nativo, avatares e fluxos multimodelo."
        },
        pika: {
          title: "DreamFace vs Pika",
          description: "Compare pacotes de créditos, planos, efeitos da Pika, animação de quadros, avatares, voz e marketing."
        },
        artlist: {
          title: "DreamFace vs Artlist",
          description: "Compare pacotes de créditos, planos AI Suite, banco de mídia, licenciamento, avatares, voz e música."
        },
        heygen: {
          title: "DreamFace vs HeyGen",
          description: "Compare pacotes de créditos, planos, gêmeos digitais, avatares, clonagem de voz e tradução de vídeo."
        }
      }
    },
    chrome: {
      home: "Início",
      comparisons: "Comparações",
      eyebrow: "Guia independente de compra",
      updatedLabel: "Comparação atualizada em 27 de outubro de 2026",
      pricesUsd: "Preços em USD",
      pricesUsdBeforeVat: "Preços em USD, sem impostos",
      verdictLabel: "Veredito",
      pricingAtAGlance: "Preços e planos em resumo",
      productOverview: "Visão geral dos produtos",
      featureMatrix: "Matriz de comparação de recursos",
      purchaseComparison: "Comparação de compra",
      pricingBillingHeading: "Comparação de preços e cobrança",
      useCaseMatrix: "Matriz de casos de uso",
      featureAnalysis: "Análise recurso por recurso",
      faqHeading: "Perguntas frequentes",
      ctaEyebrow: "Comece sem compromisso recorrente",
      ctaButton: "Ver pacotes de créditos",
      sourcesHeading: "Fontes e metodologia",
      featureCol: "Recurso",
      scenarioCol: "Cenário",
      bestFitCol: "Melhor opção",
      reasonCol: "Motivo",
      planCol: "Plano",
      monthlyCol: "Cobrança mensal",
      annualCol: "Cobrança anual",
      creditsCol: "Créditos publicados",
      checkOfficialPricing: "Ver preço oficial",
      seeDreamfacePricing: "Ver preços do DreamFace",
      dreamfaceCreditPacksHeading: "Pacotes de créditos avulsos do DreamFace"
    },
    competitors: {
      higgsfield: {
        metaTitle: "DreamFace vs Higgsfield: Preços, Planos e Vídeo IA (2026)",
        metaDescription: "Compare preços, planos anuais, modelos, vídeo com IA, avatares, voz e controles cinematográficos do DreamFace e Higgsfield.",
        ogTitle: "DreamFace vs Higgsfield: Qual plataforma de vídeo IA escolher?",
        ogDescription: "Comparação com fontes sobre preços, modelos, vídeo, avatares, áudio e controles cinematográficos.",
        h1: "DreamFace vs Higgsfield: Qual gerador de vídeo IA é melhor em 2026?",
        summary: "O DreamFace foca em criação multimodal acessível com vídeo, imagens, avatares falantes e voz. O Higgsfield foca em direção cinematográfica e personagens consistentes.",
        verdict: "O DreamFace oferece menor compromisso para quem busca múltiplos modelos, avatares, voz e vídeo em um só lugar. O Higgsfield é ideal para controles de Cinema Studio e Soul ID.",
        ctaEyebrow: "Comece sem compromisso recorrente",
        ctaButton: "Ver pacotes de créditos"
      },
      runway: {
        metaTitle: "DreamFace vs Runway: Preços, Planos e Vídeo IA (2026)",
        metaDescription: "Compare preços, pacotes de créditos, modelos, vídeo com IA, edição, avatares e voz entre DreamFace e Runway.",
        ogTitle: "DreamFace vs Runway: Qual plataforma de vídeo IA escolher?",
        ogDescription: "Comparação com fontes sobre preços, créditos, modelos, avatares, voz e edição.",
        h1: "DreamFace vs Runway: Qual gerador de vídeo IA é melhor em 2026?",
        summary: "O DreamFace combina criação multimodelo sem renovação automática, avatares e voz. A Runway foca em geração de vídeo, edição e efeitos visuais.",
        verdict: "DreamFace é melhor para criadores que precisam de vários modelos, avatares e voz. Runway é mais forte em edição de vídeo, VFX e grandes cotas mensais.",
        ctaEyebrow: "Comece sem compromisso recorrente",
        ctaButton: "Ver pacotes de créditos"
      },
      "kling-ai": {
        metaTitle: "DreamFace vs Kling AI: Preços, Planos e Vídeo IA (2026)",
        metaDescription: "Compare preços, créditos, modelos de vídeo, áudio nativo, avatares e fluxos entre DreamFace e Kling AI.",
        ogTitle: "DreamFace vs Kling AI: Qual plataforma de vídeo IA escolher?",
        ogDescription: "Comparação com fontes sobre preços, créditos, modelos, áudio nativo e avatares.",
        h1: "DreamFace vs Kling AI: Qual gerador de vídeo IA é melhor em 2026?",
        summary: "O DreamFace reúne vários provedores de modelos com avatares, voz e imagem. A Kling AI foca em sua própria família de modelos com áudio nativo e multicâmera.",
        verdict: "DreamFace é a melhor opção tudo-em-um sem assinatura obrigatória. Kling AI é ideal para quem quer os controles nativos mais recentes da Kling.",
        ctaEyebrow: "Comece sem compromisso recorrente",
        ctaButton: "Ver pacotes de créditos"
      },
      pika: {
        metaTitle: "DreamFace vs Pika: Preços, Planos e Vídeo IA (2026)",
        metaDescription: "Compare preços, créditos, efeitos de vídeo, avatares, voz e marketing entre DreamFace e Pika.",
        ogTitle: "DreamFace vs Pika: Qual plataforma de vídeo IA escolher?",
        ogDescription: "Comparação com fontes sobre preços, créditos, efeitos, avatares e voz.",
        h1: "DreamFace vs Pika: Qual gerador de vídeo IA é melhor em 2026?",
        summary: "O DreamFace une vídeo, avatares falantes, voz e imagens. A Pika foca em vídeos sociais e transformações como Pikaffects e Pikaframes.",
        verdict: "DreamFace é mais completo para fluxos multimodais com avatares e voz. Pika se destaca em efeitos criativos e transições entre quadros.",
        ctaEyebrow: "Comece sem compromisso recorrente",
        ctaButton: "Ver pacotes de créditos"
      },
      artlist: {
        metaTitle: "DreamFace vs Artlist: Preços, Planos e Vídeo IA (2026)",
        metaDescription: "Compare preços, créditos, vídeo, voz, música, avatares, banco de mídia e licenciamento entre DreamFace e Artlist.",
        ogTitle: "DreamFace vs Artlist: Qual suíte criativa de IA escolher?",
        ogDescription: "Comparação com fontes sobre preços, ferramentas de IA, banco de mídia e licenciamento.",
        h1: "DreamFace vs Artlist: Qual suíte criativa de IA é melhor em 2026?",
        summary: "O DreamFace é um estúdio focado em geração de IA com pacotes avulsos. A Artlist combina ferramentas de IA com um grande catálogo licenciado de músicas e vídeos.",
        verdict: "DreamFace é mais acessível para criação pura com IA. Artlist é melhor para produções que exigem trilhas, efeitos sonoros e filmagens licenciadas.",
        ctaEyebrow: "Comece sem compromisso recorrente",
        ctaButton: "Ver pacotes de créditos"
      },
      heygen: {
        metaTitle: "DreamFace vs HeyGen: Preços, Planos e Avatares IA (2026)",
        metaDescription: "Compare preços da HeyGen com pacotes de créditos do DreamFace, além de avatares IA, vídeo e tradução.",
        ogTitle: "DreamFace vs HeyGen: Qual plataforma de avatares IA escolher?",
        ogDescription: "Comparação com fontes sobre preços, avatares, gêmeos digitais, voz e tradução.",
        h1: "DreamFace vs HeyGen: Qual plataforma de vídeo com avatares IA é melhor em 2026?",
        summary: "O DreamFace combina avatares falantes com vídeo, imagem e voz. A HeyGen é especialista em gêmeos digitais, tradução com sincronização labial e treinamento corporativo.",
        verdict: "DreamFace é a escolha multimodal mais flexível e sem renovação automática. HeyGen lidera em gêmeos digitais, dublagem labial e localização empresarial.",
        ctaEyebrow: "Comece sem compromisso recorrente",
        ctaButton: "Ver pacotes de créditos"
      }
    }
  },
  ru: {
    hub: {
      pageTitle: "Сравнение платформ для ИИ-видео",
      pageDescription: "Объективные сравнения DreamFace и других платформ для создания ИИ-видео со ссылками на источники.",
      ogTitle: "Сравнение платформ для ИИ-видео | DreamFace",
      ogDescription: "Сравните платформы ИИ-видео по ценам, моделям, рабочим процессам и задачам.",
      eyebrow: "Исследование ИИ-платформ",
      title: "Сравнение DreamFace с конкурентами",
      subtitle: "Практические сравнения на основе публичных тарифов, документации и проверенных источников.",
      categoryLabel: "ИИ-видео и мультимодальное творчество",
      readComparison: "Читать сравнение ->",
      cards: {
        higgsfield: {
          title: "DreamFace vs Higgsfield",
          description: "Сравнение разовых пакетов кредитов, подписок, кинематографических настроек, аватаров и озвучки."
        },
        runway: {
          title: "DreamFace vs Runway",
          description: "Сравнение пакетов кредитов, тарифов, ИИ-видео, монтажа, VFX, аватаров и аудио."
        },
        "kling-ai": {
          title: "DreamFace vs Kling AI",
          description: "Сравнение пакетов кредитов, тарифов, нативных моделей Kling, аудио, аватаров и мультимодельной работы."
        },
        pika: {
          title: "DreamFace vs Pika",
          description: "Сравнение пакетов кредитов, тарифов, эффектов Pika, анимации кадров, аватаров и озвучки."
        },
        artlist: {
          title: "DreamFace vs Artlist",
          description: "Сравнение пакетов кредитов, AI Suite, стоковой библиотеки, лицензий, аватаров и музыки."
        },
        heygen: {
          title: "DreamFace vs HeyGen",
          description: "Сравнение пакетов кредитов, тарифов, цифровых двойников, аватаров, клонирования голоса и перевода видео."
        }
      }
    },
    chrome: {
      home: "Главная",
      comparisons: "Сравнения",
      eyebrow: "Независимый гид по выбору",
      updatedLabel: "Обновлено 27 октября 2026 г.",
      pricesUsd: "Цены в USD",
      pricesUsdBeforeVat: "Цены в USD без учета НДС",
      verdictLabel: "Итог",
      pricingAtAGlance: "Краткий обзор цен и тарифов",
      productOverview: "Обзор продуктов",
      featureMatrix: "Матрица сравнения функций",
      purchaseComparison: "Сравнение покупки",
      pricingBillingHeading: "Сравнение цен и биллинга",
      useCaseMatrix: "Матрица сценариев",
      featureAnalysis: "Подробный разбор функций",
      faqHeading: "Частые вопросы",
      ctaEyebrow: "Попробуйте без подписки",
      ctaButton: "Смотреть пакеты кредитов",
      sourcesHeading: "Источники и методология",
      featureCol: "Функция",
      scenarioCol: "Сценарий",
      bestFitCol: "Лучший выбор",
      reasonCol: "Причина",
      planCol: "Тариф",
      monthlyCol: "Помесячно",
      annualCol: "Ежегодно",
      creditsCol: "Лимит кредитов",
      checkOfficialPricing: "Официальные цены",
      seeDreamfacePricing: "Цены DreamFace",
      dreamfaceCreditPacksHeading: "Разовые пакеты кредитов DreamFace"
    },
    competitors: {
      higgsfield: {
        metaTitle: "DreamFace vs Higgsfield: цены, тарифы и ИИ-видео (2026)",
        metaDescription: "Сравните цены, тарифы, модели, ИИ-видео, аватары, озвучку и управление камерой в DreamFace и Higgsfield.",
        ogTitle: "DreamFace vs Higgsfield: какая платформа ИИ-видео лучше?",
        ogDescription: "Сравнение тарифов, моделей, аватаров, аудио и кинематографических инструментов.",
        h1: "DreamFace vs Higgsfield: какой генератор ИИ-видео лучше в 2026 году?",
        summary: "DreamFace делает ставку на доступное мультимодельное творчество: видео, изображения, говорящие аватары и голос. Higgsfield — на кинематографическую режиссуру и постоянных персонажей.",
        verdict: "DreamFace — более гибкий вариант без автопродления для видео, аватаров и голоса. Higgsfield лучше подходит для Cinema Studio и Soul ID.",
        ctaEyebrow: "Попробуйте без подписки",
        ctaButton: "Смотреть пакеты кредитов"
      },
      runway: {
        metaTitle: "DreamFace vs Runway: цены, тарифы и ИИ-видео (2026)",
        metaDescription: "Сравните цены, пакеты кредитов, ИИ-видео, монтаж, аватары и озвучку в DreamFace и Runway.",
        ogTitle: "DreamFace vs Runway: какая платформа ИИ-видео лучше?",
        ogDescription: "Сравнение тарифов, кредитов, моделей, аватаров, голоса и монтажа.",
        h1: "DreamFace vs Runway: какой генератор ИИ-видео лучше в 2026 году?",
        summary: "DreamFace объединяет мультимодельную генерацию, аватары и голос без подписки. Runway ориентирован на генерацию видео, монтаж и VFX.",
        verdict: "DreamFace подходит для мультимодельного контента и аватаров. Runway сильнее в видеомонтаже, VFX и крупных ежемесячных объемах.",
        ctaEyebrow: "Попробуйте без подписки",
        ctaButton: "Смотреть пакеты кредитов"
      },
      "kling-ai": {
        metaTitle: "DreamFace vs Kling AI: цены, тарифы и ИИ-видео (2026)",
        metaDescription: "Сравните цены, кредиты, видеомодели, нативное аудио, аватары и голос в DreamFace и Kling AI.",
        ogTitle: "DreamFace vs Kling AI: какая платформа ИИ-видео лучше?",
        ogDescription: "Сравнение цен, кредитов, моделей, нативного аудио и аватаров.",
        h1: "DreamFace vs Kling AI: какой генератор ИИ-видео лучше в 2026 году?",
        summary: "DreamFace объединяет несколько провайдеров моделей с аватарами и голосом. Kling AI развивает собственное семейство моделей с нативным аудио и мультикадровым контролем.",
        verdict: "DreamFace — лучший универсальный выбор без автопродления. Kling AI — выбор для прямого доступа к новейшим функциям Kling.",
        ctaEyebrow: "Попробуйте без подписки",
        ctaButton: "Смотреть пакеты кредитов"
      },
      pika: {
        metaTitle: "DreamFace vs Pika: цены, тарифы и ИИ-видео (2026)",
        metaDescription: "Сравните цены, кредиты, видеоэффекты, аватары и озвучку в DreamFace и Pika.",
        ogTitle: "DreamFace vs Pika: какая платформа ИИ-видео лучше?",
        ogDescription: "Сравнение тарифов, кредитов, эффектов, аватаров и маркетинговых инструментов.",
        h1: "DreamFace vs Pika: какой генератор ИИ-видео лучше в 2026 году?",
        summary: "DreamFace объединяет генерацию видео, говорящих аватаров, голос и изображения. Pika специализируется на соцсетевых видеоэффектах и переходах между кадрами.",
        verdict: "DreamFace лучше для комплексных мультимодальных задач. Pika — для креативных эффектов Pikaffects и анимации Pikaframes.",
        ctaEyebrow: "Попробуйте без подписки",
        ctaButton: "Смотреть пакеты кредитов"
      },
      artlist: {
        metaTitle: "DreamFace vs Artlist: цены, тарифы и ИИ-видео (2026)",
        metaDescription: "Сравните цены, кредиты, ИИ-инструменты, стоковые материалы и лицензии DreamFace и Artlist.",
        ogTitle: "DreamFace vs Artlist: какая ИИ-платформа лучше?",
        ogDescription: "Сравнение цен, ИИ-генерации, стоковой библиотеки и коммерческих лицензий.",
        h1: "DreamFace vs Artlist: какой ИИ-пакет для творчества лучше в 2026 году?",
        summary: "DreamFace — специализированное ИИ-пространство с разовыми пакетами кредитов. Artlist сочетает ИИ-инструменты с огромной лицензированной библиотекой музыки и футажей.",
        verdict: "DreamFace выгоднее для чистого ИИ-продакшена. Artlist лучше для команд, которым нужны лицензированные стоки, музыка и плагины.",
        ctaEyebrow: "Попробуйте без подписки",
        ctaButton: "Смотреть пакеты кредитов"
      },
      heygen: {
        metaTitle: "DreamFace vs HeyGen: цены, тарифы и ИИ-аватары (2026)",
        metaDescription: "Сравните тарифы HeyGen с пакетами кредитов DreamFace, а также ИИ-аватары, видео и перевод.",
        ogTitle: "DreamFace vs HeyGen: какая платформа ИИ-аватаров лучше?",
        ogDescription: "Сравнение цен, цифровых двойников, аватаров, озвучки и локализации.",
        h1: "DreamFace vs HeyGen: какая платформа для видео с ИИ-аватарами лучше в 2026 году?",
        summary: "DreamFace сочетает говорящие аватары с генерацией видео, изображений и голоса. HeyGen специализируется на цифровых двойниках, дубляже с липсинком и корпоративном обучении.",
        verdict: "DreamFace — более доступный мультимодальный инструмент без подписки. HeyGen — лидер для корпоративных аватаров и многоязычной локализации.",
        ctaEyebrow: "Попробуйте без подписки",
        ctaButton: "Смотреть пакеты кредитов"
      }
    }
  },
  vi: {
    hub: {
      pageTitle: "So sánh các nền tảng video AI",
      pageDescription: "So sánh khách quan, có dẫn nguồn giữa DreamFace và các nền tảng tạo video AI hàng đầu.",
      ogTitle: "So sánh các nền tảng video AI | DreamFace",
      ogDescription: "So sánh nền tảng video AI theo giá, mô hình, quy trình làm việc và nhu cầu thực tế.",
      eyebrow: "Nghiên cứu nền tảng AI",
      title: "So sánh DreamFace với đối thủ",
      subtitle: "Các bài so sánh tập trung vào quyết định mua, dựa trên bảng giá công khai và tài liệu chính thức.",
      categoryLabel: "Video AI và sáng tạo đa phương thức",
      readComparison: "Xem so sánh ->",
      cards: {
        higgsfield: {
          title: "DreamFace vs Higgsfield",
          description: "So sánh gói credit mua một lần, gói tháng/năm, điều khiển điện ảnh, avatar, giọng nói và marketing."
        },
        runway: {
          title: "DreamFace vs Runway",
          description: "So sánh gói credit, gói đăng ký, video AI, chỉnh sửa, hiệu ứng, avatar và quy trình sản xuất lớn."
        },
        "kling-ai": {
          title: "DreamFace vs Kling AI",
          description: "So sánh gói credit, điều khiển video Kling gốc, âm thanh gốc, avatar và quy trình đa mô hình."
        },
        pika: {
          title: "DreamFace vs Pika",
          description: "So sánh gói credit, hiệu ứng Pika, chuyển cảnh khung hình, avatar, giọng nói và marketing."
        },
        artlist: {
          title: "DreamFace vs Artlist",
          description: "So sánh gói credit, AI Suite, kho stock bản quyền, avatar, giọng nói và âm nhạc."
        },
        heygen: {
          title: "DreamFace vs HeyGen",
          description: "So sánh gói credit, bản sao kỹ thuật số, avatar, nhân bản giọng nói và dịch video."
        }
      }
    },
    chrome: {
      home: "Trang chủ",
      comparisons: "So sánh",
      eyebrow: "Hướng dẫn chọn mua độc lập",
      updatedLabel: "Cập nhật ngày 27 tháng 10, 2026",
      pricesUsd: "Giá tính bằng USD",
      pricesUsdBeforeVat: "Giá tính bằng USD, chưa VAT",
      verdictLabel: "Kết luận",
      pricingAtAGlance: "Tổng quan giá và gói",
      productOverview: "Tổng quan sản phẩm",
      featureMatrix: "Bảng so sánh tính năng",
      purchaseComparison: "So sánh gói mua",
      pricingBillingHeading: "So sánh giá và thanh toán",
      useCaseMatrix: "Ma trận nhu cầu sử dụng",
      featureAnalysis: "Phân tích chi tiết từng tính năng",
      faqHeading: "Câu hỏi thường gặp",
      ctaEyebrow: "Bắt đầu linh hoạt không cần đăng ký định kỳ",
      ctaButton: "Xem các gói credit hiện tại",
      sourcesHeading: "Nguồn tham khảo và phương pháp",
      featureCol: "Tính năng",
      scenarioCol: "Tình huống",
      bestFitCol: "Phù hợp nhất",
      reasonCol: "Lý do",
      planCol: "Gói",
      monthlyCol: "Theo tháng",
      annualCol: "Theo năm",
      creditsCol: "Hạn mức credit công bố",
      checkOfficialPricing: "Xem bảng giá chính thức",
      seeDreamfacePricing: "Xem giá DreamFace",
      dreamfaceCreditPacksHeading: "Gói credit mua một lần của DreamFace"
    },
    competitors: {
      higgsfield: {
        metaTitle: "DreamFace vs Higgsfield: Giá, Gói & Video AI (2026)",
        metaDescription: "So sánh giá, gói năm, mô hình, video AI, avatar, giọng nói và điều khiển điện ảnh giữa DreamFace và Higgsfield.",
        ogTitle: "DreamFace vs Higgsfield: Nền tảng video AI nào phù hợp hơn?",
        ogDescription: "So sánh có dẫn nguồn về giá, mô hình, video, avatar, âm thanh và điều khiển điện ảnh.",
        h1: "DreamFace vs Higgsfield: Trình tạo video AI nào tốt hơn năm 2026?",
        summary: "DreamFace tập trung vào sáng tạo đa mô hình dễ tiếp cận với video, ảnh, avatar nói và giọng nói. Higgsfield tập trung vào điều khiển điện ảnh và nhân vật nhất quán.",
        verdict: "DreamFace linh hoạt hơn cho người cần đa mô hình, avatar và giọng nói không tự động gia hạn. Higgsfield phù hợp khi ưu tiên Cinema Studio và Soul ID.",
        ctaEyebrow: "Bắt đầu linh hoạt không cần đăng ký định kỳ",
        ctaButton: "Xem các gói credit hiện tại"
      },
      runway: {
        metaTitle: "DreamFace vs Runway: Giá, Gói & Video AI (2026)",
        metaDescription: "So sánh giá, gói credit, mô hình, video AI, chỉnh sửa, avatar và giọng nói giữa DreamFace và Runway.",
        ogTitle: "DreamFace vs Runway: Nền tảng video AI nào phù hợp hơn?",
        ogDescription: "So sánh có dẫn nguồn về giá, credit, mô hình, avatar, giọng nói và chỉnh sửa.",
        h1: "DreamFace vs Runway: Trình tạo video AI nào tốt hơn năm 2026?",
        summary: "DreamFace nổi bật với đa mô hình, avatar, giọng nói và không tự động gia hạn. Runway mạnh về tạo video AI, chỉnh sửa và hiệu ứng VFX.",
        verdict: "DreamFace phù hợp cho đội ngũ cần đa mô hình và avatar. Runway mạnh hơn về hậu kỳ, VFX và hạn mức credit lớn hàng tháng.",
        ctaEyebrow: "Bắt đầu linh hoạt không cần đăng ký định kỳ",
        ctaButton: "Xem các gói credit hiện tại"
      },
      "kling-ai": {
        metaTitle: "DreamFace vs Kling AI: Giá, Gói & Video AI (2026)",
        metaDescription: "So sánh giá, credit, mô hình video, âm thanh gốc, avatar và giọng nói giữa DreamFace và Kling AI.",
        ogTitle: "DreamFace vs Kling AI: Nền tảng video AI nào phù hợp hơn?",
        ogDescription: "So sánh có dẫn nguồn về giá, credit, mô hình, âm thanh gốc và avatar.",
        h1: "DreamFace vs Kling AI: Trình tạo video AI nào tốt hơn năm 2026?",
        summary: "DreamFace kết hợp nhiều mô hình cùng avatar, giọng nói và công cụ ảnh. Kling AI tập trung vào hệ mô hình riêng với âm thanh gốc và đa góc quay.",
        verdict: "DreamFace là lựa chọn tất cả-trong-một không cần đăng ký định kỳ. Kling AI phù hợp khi cần các tính năng gốc mới nhất của Kling.",
        ctaEyebrow: "Bắt đầu linh hoạt không cần đăng ký định kỳ",
        ctaButton: "Xem các gói credit hiện tại"
      },
      pika: {
        metaTitle: "DreamFace vs Pika: Giá, Gói & Video AI (2026)",
        metaDescription: "So sánh giá, credit, hiệu ứng video, avatar và giọng nói giữa DreamFace và Pika.",
        ogTitle: "DreamFace vs Pika: Nền tảng video AI nào phù hợp hơn?",
        ogDescription: "So sánh có dẫn nguồn về giá, credit, hiệu ứng, avatar và marketing.",
        h1: "DreamFace vs Pika: Trình tạo video AI nào tốt hơn năm 2026?",
        summary: "DreamFace tích hợp video, avatar nói, giọng nói và ảnh. Pika tập trung vào hiệu ứng video mạng xã hội và chuyển cảnh Pikaframes.",
        verdict: "DreamFace toàn diện hơn cho quy trình đa phương tiện. Pika nổi bật về hiệu ứng sáng tạo và chuyển đổi khung hình.",
        ctaEyebrow: "Bắt đầu linh hoạt không cần đăng ký định kỳ",
        ctaButton: "Xem các gói credit hiện tại"
      },
      artlist: {
        metaTitle: "DreamFace vs Artlist: Giá, Gói & Video AI (2026)",
        metaDescription: "So sánh giá, credit, công cụ AI, kho stock và bản quyền giữa DreamFace và Artlist.",
        ogTitle: "DreamFace vs Artlist: Bộ công cụ sáng tạo AI nào phù hợp hơn?",
        ogDescription: "So sánh có dẫn nguồn về giá, công cụ AI, kho stock và bản quyền.",
        h1: "DreamFace vs Artlist: Bộ công cụ sáng tạo AI nào tốt hơn năm 2026?",
        summary: "DreamFace là không gian tạo nội dung AI gọn nhẹ với gói credit mua một lần. Artlist kết hợp công cụ AI với kho nhạc, SFX và footage bản quyền lớn.",
        verdict: "DreamFace tiết kiệm hơn cho nhu cầu tạo nội dung thuần AI. Artlist phù hợp hơn khi cần kho stock bản quyền kèm theo.",
        ctaEyebrow: "Bắt đầu linh hoạt không cần đăng ký định kỳ",
        ctaButton: "Xem các gói credit hiện tại"
      },
      heygen: {
        metaTitle: "DreamFace vs HeyGen: Giá, Gói Năm & Avatar AI (2026)",
        metaDescription: "So sánh giá HeyGen với gói credit DreamFace, cùng avatar AI, tạo video và dịch thuật.",
        ogTitle: "DreamFace vs HeyGen: Nền tảng avatar AI nào phù hợp hơn?",
        ogDescription: "So sánh có dẫn nguồn về giá, bản sao kỹ thuật số, avatar, giọng nói và dịch video.",
        h1: "DreamFace vs HeyGen: Nền tảng video avatar AI nào tốt hơn năm 2026?",
        summary: "DreamFace kết hợp avatar nói với tạo video, ảnh và giọng nói. HeyGen chuyên về bản sao kỹ thuật số, dịch video khớp môi và đào tạo doanh nghiệp.",
        verdict: "DreamFace linh hoạt và ít ràng buộc hơn cho sáng tạo đa phương thức. HeyGen mạnh hơn về bản sao kỹ thuật số và bản địa hóa đa ngôn ngữ.",
        ctaEyebrow: "Bắt đầu linh hoạt không cần đăng ký định kỳ",
        ctaButton: "Xem các gói credit hiện tại"
      }
    }
  },
  de: {
    hub: {
      pageTitle: "KI-Videoplattformen im Vergleich",
      pageDescription: "Objektive, quellenbasierte Vergleiche von DreamFace mit anderen KI-Videoplattformen.",
      ogTitle: "KI-Videoplattformen im Vergleich | DreamFace",
      ogDescription: "Vergleichen Sie KI-Videoplattformen nach Preisen, Modellen, Workflows und Einsatzbereichen.",
      eyebrow: "KI-Plattform-Analyse",
      title: "DreamFace im Wettbewerbsvergleich",
      subtitle: "Kaufentscheidende Vergleiche auf Basis öffentlicher Preise, dokumentierter Funktionen und datierter Quellen.",
      categoryLabel: "KI-Video und multimodale Erstellung",
      readComparison: "Vergleich lesen ->",
      cards: {
        higgsfield: {
          title: "DreamFace vs Higgsfield",
          description: "Vergleichen Sie Einmal-Credit-Pakete, Abos, Kino-Steuerung, Avatare, Sprache und Marketing-Workflows."
        },
        runway: {
          title: "DreamFace vs Runway",
          description: "Vergleichen Sie Credit-Pakete, Abos, KI-Video, Schnitt, VFX, Avatare und High-Volume-Workflows."
        },
        "kling-ai": {
          title: "DreamFace vs Kling AI",
          description: "Vergleichen Sie Credit-Pakete, Kling-native Steuerung, natives Audio, Avatare und Multi-Modell-Workflows."
        },
        pika: {
          title: "DreamFace vs Pika",
          description: "Vergleichen Sie Credit-Pakete, Pika-Effekte, Frame-Animationen, Avatare, Sprache und Marketing."
        },
        artlist: {
          title: "DreamFace vs Artlist",
          description: "Vergleichen Sie Credit-Pakete, AI Suite, Stock-Medien, Lizenzen, Avatare, Sprache und Musik."
        },
        heygen: {
          title: "DreamFace vs HeyGen",
          description: "Vergleichen Sie Credit-Pakete, digitale Zwillinge, Stock-Avatare, Stimmklonen und Videoübersetzung."
        }
      }
    },
    chrome: {
      home: "Startseite",
      comparisons: "Vergleiche",
      eyebrow: "Unabhängiger Kaufratgeber",
      updatedLabel: "Vergleich aktualisiert am 27. Oktober 2026",
      pricesUsd: "Preise in USD",
      pricesUsdBeforeVat: "Preise in USD, zzgl. MwSt.",
      verdictLabel: "Fazit",
      pricingAtAGlance: "Preise und Tarife im Überblick",
      productOverview: "Produktübersicht",
      featureMatrix: "Funktionsvergleich",
      purchaseComparison: "Kaufvergleich",
      pricingBillingHeading: "Preise und Abrechnung im Vergleich",
      useCaseMatrix: "Anwendungsfälle im Überblick",
      featureAnalysis: "Detailanalyse nach Funktion",
      faqHeading: "Häufig gestellte Fragen",
      ctaEyebrow: "Flexibel ohne Abo starten",
      ctaButton: "Aktuelle Credit-Pakete ansehen",
      sourcesHeading: "Quellen und Methodik",
      featureCol: "Funktion",
      scenarioCol: "Szenario",
      bestFitCol: "Beste Wahl",
      reasonCol: "Begründung",
      planCol: "Tarif",
      monthlyCol: "Monatlich",
      annualCol: "Jährlich",
      creditsCol: "Veröffentlichte Credits",
      checkOfficialPricing: "Offizielle Preise prüfen",
      seeDreamfacePricing: "DreamFace-Preise ansehen",
      dreamfaceCreditPacksHeading: "DreamFace Einmal-Credit-Pakete"
    },
    competitors: {
      higgsfield: {
        metaTitle: "DreamFace vs Higgsfield: Preise, Tarife & KI-Video (2026)",
        metaDescription: "Vergleichen Sie DreamFace und Higgsfield bei Preisen, Jahresplänen, Modellen, KI-Video, Avataren und Kino-Steuerung.",
        ogTitle: "DreamFace vs Higgsfield: Welche KI-Videoplattform passt zu Ihnen?",
        ogDescription: "Quellenbasierter Vergleich von Preisen, Modellen, Video, Avataren, Audio und Kino-Steuerung.",
        h1: "DreamFace vs Higgsfield: Welcher KI-Videogenerator ist 2026 besser?",
        summary: "DreamFace bietet zugängliche Multi-Modell-Erstellung für Video, Bild, Avatare und Sprache. Higgsfield konzentriert sich auf Kino-Regie und konsistente Charaktere.",
        verdict: "DreamFace ist die flexiblere Wahl ohne Abo-Bindung für Multi-Modell-Workflows, Avatare und Sprache. Higgsfield punktet bei Cinema Studio und Soul ID.",
        ctaEyebrow: "Flexibel ohne Abo starten",
        ctaButton: "Aktuelle Credit-Pakete ansehen"
      },
      runway: {
        metaTitle: "DreamFace vs Runway: Preise, Tarife & KI-Video (2026)",
        metaDescription: "Vergleichen Sie DreamFace und Runway bei Preisen, Credits, Modellen, KI-Video, Schnitt und Avataren.",
        ogTitle: "DreamFace vs Runway: Welche KI-Videoplattform passt zu Ihnen?",
        ogDescription: "Quellenbasierter Vergleich von Preisen, Credits, Modellen, Avataren, Sprache und Schnitt.",
        h1: "DreamFace vs Runway: Welcher KI-Videogenerator ist 2026 besser?",
        summary: "DreamFace kombiniert Multi-Modell-Erstellung, Avatare und Sprache ohne automatische Verlängerung. Runway fokussiert sich auf Videogenerierung, Schnitt und VFX.",
        verdict: "DreamFace eignet sich besser für Multi-Modell-Marketing und Avatare. Runway ist stärker für professionellen Schnitt, VFX und große Monatskontingente.",
        ctaEyebrow: "Flexibel ohne Abo starten",
        ctaButton: "Aktuelle Credit-Pakete ansehen"
      },
      "kling-ai": {
        metaTitle: "DreamFace vs Kling AI: Preise, Tarife & KI-Video (2026)",
        metaDescription: "Vergleichen Sie DreamFace und Kling AI bei Preisen, Credits, Videomodellen, nativem Audio und Avataren.",
        ogTitle: "DreamFace vs Kling AI: Welche KI-Videoplattform passt zu Ihnen?",
        ogDescription: "Quellenbasierter Vergleich von Preisen, Credits, Modellen, nativem Audio und Avataren.",
        h1: "DreamFace vs Kling AI: Welcher KI-Videogenerator ist 2026 besser?",
        summary: "DreamFace vereint mehrere Modellanbieter mit Avataren, Sprache und Bildtools. Kling AI konzentriert sich auf die eigene Modellfamilie mit nativem Audio.",
        verdict: "DreamFace ist die stärkere All-in-One-Lösung ohne Abo-Zwang. Kling AI ist ideal für direkten Zugriff auf die neuesten Kling-Funktionen.",
        ctaEyebrow: "Flexibel ohne Abo starten",
        ctaButton: "Aktuelle Credit-Pakete ansehen"
      },
      pika: {
        metaTitle: "DreamFace vs Pika: Preise, Tarife & KI-Video (2026)",
        metaDescription: "Vergleichen Sie DreamFace und Pika bei Preisen, Credits, Videoeffekten, Avataren und Sprache.",
        ogTitle: "DreamFace vs Pika: Welche KI-Videoplattform passt zu Ihnen?",
        ogDescription: "Quellenbasierter Vergleich von Preisen, Credits, Effekten, Avataren und Marketing.",
        h1: "DreamFace vs Pika: Welcher KI-Videogenerator ist 2026 besser?",
        summary: "DreamFace verbindet Videogenerierung mit sprechenden Avataren, Sprache und Bildtools. Pika spezialisiert sich auf Social-Videoeffekte und Frame-Übergänge.",
        verdict: "DreamFace bietet den breiteren multimodalen Workflow. Pika glänzt bei kreativen Pikaffects und Pikaframes.",
        ctaEyebrow: "Flexibel ohne Abo starten",
        ctaButton: "Aktuelle Credit-Pakete ansehen"
      },
      artlist: {
        metaTitle: "DreamFace vs Artlist: Preise, Tarife & KI-Video (2026)",
        metaDescription: "Vergleichen Sie DreamFace und Artlist bei Preisen, Credits, KI-Tools, Stock-Medien und Lizenzen.",
        ogTitle: "DreamFace vs Artlist: Welche KI-Kreativsuite passt zu Ihnen?",
        ogDescription: "Quellenbasierter Vergleich von Preisen, KI-Tools, Stock-Bibliothek und Lizenzen.",
        h1: "DreamFace vs Artlist: Welche KI-Kreativsuite ist 2026 besser?",
        summary: "DreamFace ist ein fokussierter KI-Workspace mit Einmal-Credit-Paketen. Artlist kombiniert KI-Tools mit einer großen lizenzierten Stock-Bibliothek.",
        verdict: "DreamFace ist günstiger für reine KI-Erstellung. Artlist ist ideal, wenn lizenzierte Musik, SFX und Stock-Footage benötigt werden.",
        ctaEyebrow: "Flexibel ohne Abo starten",
        ctaButton: "Aktuelle Credit-Pakete ansehen"
      },
      heygen: {
        metaTitle: "DreamFace vs HeyGen: Preise, Jahrespläne & KI-Avatare (2026)",
        metaDescription: "Vergleichen Sie HeyGen-Tarife mit DreamFace-Credit-Paketen sowie KI-Avataren, Video und Übersetzung.",
        ogTitle: "DreamFace vs HeyGen: Welche KI-Avatar-Plattform passt zu Ihnen?",
        ogDescription: "Quellenbasierter Vergleich von Preisen, digitalen Zwillingen, Avataren und Übersetzung.",
        h1: "DreamFace vs HeyGen: Welche KI-Avatar-Videoplattform ist 2026 besser?",
        summary: "DreamFace kombiniert sprechende Avatare mit Bild, Video und Sprache. HeyGen ist spezialisiert auf digitale Zwillinge, Lippensynchron-Übersetzung und E-Learning.",
        verdict: "DreamFace ist flexibler für multimodale Erstellung ohne Abo. HeyGen führt bei digitalen Zwillingen und mehrsprachiger Lokalisierung.",
        ctaEyebrow: "Flexibel ohne Abo starten",
        ctaButton: "Aktuelle Credit-Pakete ansehen"
      }
    }
  },
  fr: {
    hub: {
      pageTitle: "Comparatifs des plateformes vidéo IA",
      pageDescription: "Comparatifs objectifs et sourcés entre DreamFace et les autres plateformes de création vidéo IA.",
      ogTitle: "Comparatifs des plateformes vidéo IA | DreamFace",
      ogDescription: "Comparez les plateformes vidéo IA par tarifs, modèles, workflows et cas d'usage.",
      eyebrow: "Recherche sur les plateformes IA",
      title: "Comparatifs concurrents DreamFace",
      subtitle: "Des comparatifs orientés achat basés sur les tarifs publics, les fonctionnalités documentées et des sources datées.",
      categoryLabel: "Vidéo IA et création multimodale",
      readComparison: "Lire le comparatif ->",
      cards: {
        higgsfield: {
          title: "DreamFace vs Higgsfield",
          description: "Comparez packs de crédits uniques, abonnements, contrôles cinéma, avatars, voix et workflows marketing."
        },
        runway: {
          title: "DreamFace vs Runway",
          description: "Comparez packs de crédits, abonnements, vidéo IA, montage, VFX, avatars et production à grand volume."
        },
        "kling-ai": {
          title: "DreamFace vs Kling AI",
          description: "Comparez packs de crédits, contrôles natifs Kling, audio natif, avatars et workflows multi-modèles."
        },
        pika: {
          title: "DreamFace vs Pika",
          description: "Comparez packs de crédits, effets Pika, animation de frames, avatars, voix et marketing."
        },
        artlist: {
          title: "DreamFace vs Artlist",
          description: "Comparez packs de crédits, AI Suite, médias stock, licences, avatars, voix et musique."
        },
        heygen: {
          title: "DreamFace vs HeyGen",
          description: "Comparez packs de crédits, jumeaux numériques, avatars stock, clonage vocal et traduction vidéo."
        }
      }
    },
    chrome: {
      home: "Accueil",
      comparisons: "Comparatifs",
      eyebrow: "Guide d'achat indépendant",
      updatedLabel: "Comparatif mis à jour le 27 octobre 2026",
      pricesUsd: "Prix en USD",
      pricesUsdBeforeVat: "Prix en USD, hors TVA",
      verdictLabel: "Verdict",
      pricingAtAGlance: "Tarifs et formules en un coup d'œil",
      productOverview: "Aperçu des produits",
      featureMatrix: "Matrice de comparaison des fonctionnalités",
      purchaseComparison: "Comparaison d'achat",
      pricingBillingHeading: "Comparaison des tarifs et de la facturation",
      useCaseMatrix: "Matrice des cas d'usage",
      featureAnalysis: "Analyse fonctionnalité par fonctionnalité",
      faqHeading: "Questions fréquentes",
      ctaEyebrow: "Commencez sans engagement récurrent",
      ctaButton: "Voir les packs de crédits",
      sourcesHeading: "Sources et méthodologie",
      featureCol: "Fonctionnalité",
      scenarioCol: "Scénario",
      bestFitCol: "Meilleur choix",
      reasonCol: "Raison",
      planCol: "Formule",
      monthlyCol: "Mensuel",
      annualCol: "Annuel",
      creditsCol: "Crédits publiés",
      checkOfficialPricing: "Voir les tarifs officiels",
      seeDreamfacePricing: "Voir les tarifs DreamFace",
      dreamfaceCreditPacksHeading: "Packs de crédits uniques DreamFace"
    },
    competitors: {
      higgsfield: {
        metaTitle: "DreamFace vs Higgsfield : Tarifs, Plans & Vidéo IA (2026)",
        metaDescription: "Comparez DreamFace et Higgsfield sur les tarifs, plans annuels, modèles, vidéo IA, avatars, voix et contrôles cinéma.",
        ogTitle: "DreamFace vs Higgsfield : Quelle plateforme vidéo IA choisir ?",
        ogDescription: "Comparatif sourcé des tarifs, modèles, vidéo, avatars, audio et contrôles cinématographiques.",
        h1: "DreamFace vs Higgsfield : Quel générateur vidéo IA est le meilleur en 2026 ?",
        summary: "DreamFace privilégie la création multi-modèles accessible (vidéo, image, avatars parlants, voix). Higgsfield privilégie la direction cinématographique et la cohérence des personnages.",
        verdict: "DreamFace est plus flexible sans renouvellement automatique pour le multi-modèles, les avatars et la voix. Higgsfield convient mieux à Cinema Studio et Soul ID.",
        ctaEyebrow: "Commencez sans engagement récurrent",
        ctaButton: "Voir les packs de crédits"
      },
      runway: {
        metaTitle: "DreamFace vs Runway : Tarifs, Plans & Vidéo IA (2026)",
        metaDescription: "Comparez DreamFace et Runway sur les tarifs, crédits, modèles, vidéo IA, montage, avatars et voix.",
        ogTitle: "DreamFace vs Runway : Quelle plateforme vidéo IA choisir ?",
        ogDescription: "Comparatif sourcé des tarifs, crédits, modèles, avatars, voix et montage.",
        h1: "DreamFace vs Runway : Quel générateur vidéo IA est le meilleur en 2026 ?",
        summary: "DreamFace réunit création multi-modèles, avatars et voix sans abonnement obligatoire. Runway mise sur la génération vidéo, le montage et les VFX.",
        verdict: "DreamFace est idéal pour le marketing multi-modèles et les avatars. Runway domine pour le montage vidéo, les VFX et les gros volumes mensuels.",
        ctaEyebrow: "Commencez sans engagement récurrent",
        ctaButton: "Voir les packs de crédits"
      },
      "kling-ai": {
        metaTitle: "DreamFace vs Kling AI : Tarifs, Plans & Vidéo IA (2026)",
        metaDescription: "Comparez DreamFace et Kling AI sur les tarifs, crédits, modèles vidéo, audio natif et avatars.",
        ogTitle: "DreamFace vs Kling AI : Quelle plateforme vidéo IA choisir ?",
        ogDescription: "Comparatif sourcé des tarifs, crédits, modèles, audio natif et avatars.",
        h1: "DreamFace vs Kling AI : Quel générateur vidéo IA est le meilleur en 2026 ?",
        summary: "DreamFace regroupe plusieurs fournisseurs de modèles avec avatars et voix. Kling AI se concentre sur sa propre famille de modèles avec audio natif et multi-plans.",
        verdict: "DreamFace est la meilleure solution tout-en-un sans abonnement. Kling AI est idéal pour les contrôles natifs Kling les plus récents.",
        ctaEyebrow: "Commencez sans engagement récurrent",
        ctaButton: "Voir les packs de crédits"
      },
      pika: {
        metaTitle: "DreamFace vs Pika : Tarifs, Plans & Vidéo IA (2026)",
        metaDescription: "Comparez DreamFace et Pika sur les tarifs, crédits, effets vidéo, avatars et voix.",
        ogTitle: "DreamFace vs Pika : Quelle plateforme vidéo IA choisir ?",
        ogDescription: "Comparatif sourcé des tarifs, crédits, effets, avatars et workflows marketing.",
        h1: "DreamFace vs Pika : Quel générateur vidéo IA est le meilleur en 2026 ?",
        summary: "DreamFace combine vidéo, avatars parlants, voix et image. Pika se concentre sur les effets vidéo sociaux et les transitions entre images.",
        verdict: "DreamFace offre un espace multimodal plus complet. Pika excelle dans les effets créatifs Pikaffects et Pikaframes.",
        ctaEyebrow: "Commencez sans engagement récurrent",
        ctaButton: "Voir les packs de crédits"
      },
      artlist: {
        metaTitle: "DreamFace vs Artlist : Tarifs, Plans & Vidéo IA (2026)",
        metaDescription: "Comparez DreamFace et Artlist sur les tarifs, crédits, outils IA, médias stock et licences.",
        ogTitle: "DreamFace vs Artlist : Quelle suite créative IA choisir ?",
        ogDescription: "Comparatif sourcé des tarifs, outils IA, bibliothèque stock et licences.",
        h1: "DreamFace vs Artlist : Quelle suite créative IA est la meilleure en 2026 ?",
        summary: "DreamFace est un espace IA dédié avec packs de crédits uniques. Artlist associe des outils IA à un vaste catalogue sous licence de musiques et vidéos.",
        verdict: "DreamFace est plus accessible pour la création 100 % IA. Artlist s'impose si vous avez besoin de médias stock et de licences commerciales.",
        ctaEyebrow: "Commencez sans engagement récurrent",
        ctaButton: "Voir les packs de crédits"
      },
      heygen: {
        metaTitle: "DreamFace vs HeyGen : Tarifs, Plans & Avatars IA (2026)",
        metaDescription: "Comparez les tarifs HeyGen aux packs de crédits DreamFace, ainsi que les avatars IA, la vidéo et la traduction.",
        ogTitle: "DreamFace vs HeyGen : Quelle plateforme d'avatars IA choisir ?",
        ogDescription: "Comparatif sourcé des tarifs, jumeaux numériques, avatars, voix et traduction.",
        h1: "DreamFace vs HeyGen : Quelle plateforme vidéo d'avatars IA est la meilleure en 2026 ?",
        summary: "DreamFace associe avatars parlants, image, vidéo et voix. HeyGen est spécialisé dans les jumeaux numériques, la traduction labiale et la formation.",
        verdict: "DreamFace est plus flexible pour la création multimodale sans abonnement. HeyGen domine les jumeaux numériques et la localisation multilingue.",
        ctaEyebrow: "Commencez sans engagement récurrent",
        ctaButton: "Voir les packs de crédits"
      }
    }
  },
  ja: {
    hub: {
      pageTitle: "AI 動画プラットフォーム比較",
      pageDescription: "DreamFace と主要 AI 動画制作プラットフォームの客観的・出典付き比較。",
      ogTitle: "AI 動画プラットフォーム比較 | DreamFace",
      ogDescription: "料金、対応モデル、ワークフロー、用途別に AI 動画プラットフォームを比較。",
      eyebrow: "AI プラットフォーム調査",
      title: "DreamFace 競合比較",
      subtitle: "公開料金・公式ドキュメント・確認日付に基づいた導入検討向け比較ガイド。",
      categoryLabel: "AI 動画・マルチモーダル制作",
      readComparison: "比較を見る ->",
      cards: {
        higgsfield: {
          title: "DreamFace vs Higgsfield",
          description: "買い切りクレジット、月額・年額プラン、シネマ制御、アバター、音声、マーケティング用途を比較。"
        },
        runway: {
          title: "DreamFace vs Runway",
          description: "買い切りクレジット、サブスク、AI 動画、編集・VFX、アバター、高ボリューム制作を比較。"
        },
        "kling-ai": {
          title: "DreamFace vs Kling AI",
          description: "買い切りクレジット、Kling ネイティブ制御、ネイティブ音声、アバター、マルチモデルを比較。"
        },
        pika: {
          title: "DreamFace vs Pika",
          description: "買い切りクレジット、Pika エフェクト、フレーム補間、アバター、音声、SNS 制作を比較。"
        },
        artlist: {
          title: "DreamFace vs Artlist",
          description: "買い切りクレジット、AI Suite、ストック素材、商用ライセンス、アバター、音楽を比較。"
        },
        heygen: {
          title: "DreamFace vs HeyGen",
          description: "買い切りクレジット、デジタルツイン、ストックアバター、音声クローン、動画翻訳を比較。"
        }
      }
    },
    chrome: {
      home: "ホーム",
      comparisons: "比較一覧",
      eyebrow: "独立購入ガイド",
      updatedLabel: "2026年10月27日 更新",
      pricesUsd: "価格は米ドル (USD)",
      pricesUsdBeforeVat: "価格は米ドル (USD・税別)",
      verdictLabel: "結論",
      pricingAtAGlance: "料金・プラン一覧",
      productOverview: "製品概要",
      featureMatrix: "機能比較表",
      purchaseComparison: "購入プラン比較",
      pricingBillingHeading: "料金と課金方式の比較",
      useCaseMatrix: "用途別おすすめ",
      featureAnalysis: "機能別詳細分析",
      faqHeading: "よくある質問",
      ctaEyebrow: "自動更新なしで手軽に始める",
      ctaButton: "現在のクレジットパックを見る",
      sourcesHeading: "出典と調査方法",
      featureCol: "機能",
      scenarioCol: "利用シーン",
      bestFitCol: "おすすめ",
      reasonCol: "理由",
      planCol: "プラン",
      monthlyCol: "月額",
      annualCol: "年額",
      creditsCol: "公開クレジット数",
      checkOfficialPricing: "公式料金を確認",
      seeDreamfacePricing: "DreamFace の料金を見る",
      dreamfaceCreditPacksHeading: "DreamFace 買い切りクレジットパック"
    },
    competitors: {
      higgsfield: {
        metaTitle: "DreamFace vs Higgsfield：料金・プラン・AI 動画比較 (2026)",
        metaDescription: "DreamFace と Higgsfield の料金、年額プラン、モデル、AI 動画、アバター、音声、シネマ制御を比較。",
        ogTitle: "DreamFace vs Higgsfield：どちらの AI 動画ツールが最適？",
        ogDescription: "料金・モデル・動画・アバター・音声・シネマ制御の出典付き比較。",
        h1: "DreamFace vs Higgsfield：2026 年に選ぶべき AI 動画生成ツールは？",
        summary: "DreamFace は動画・画像・トーキングアバター・音声を横断する手軽なマルチモデル制作が強み。Higgsfield はシネマ制御とキャラクター一貫性に強みがあります。",
        verdict: "自動更新なしで多モデル・アバター・音声を使いたいなら DreamFace。Cinema Studio のカメラ制御や Soul ID 重視なら Higgsfield が最適です。",
        ctaEyebrow: "自動更新なしで手軽に始める",
        ctaButton: "現在のクレジットパックを見る"
      },
      runway: {
        metaTitle: "DreamFace vs Runway：料金・プラン・AI 動画比較 (2026)",
        metaDescription: "DreamFace と Runway の料金、クレジット、モデル、AI 動画、編集、アバター、音声を比較。",
        ogTitle: "DreamFace vs Runway：どちらの AI 動画プラットフォームが最適？",
        ogDescription: "料金・クレジット・モデル・アバター・音声・編集ワークフローの比較。",
        h1: "DreamFace vs Runway：2026 年に選ぶべき AI 動画生成ツールは？",
        summary: "DreamFace は買い切りクレジットで多モデル・アバター・音声を利用可能。Runway は AI 動画生成・編集・VFX に強みがあります。",
        verdict: "多モデルとアバター・音声をまとめたいなら DreamFace。本格的な動画編集・VFX・大量生成なら Runway が有力です。",
        ctaEyebrow: "自動更新なしで手軽に始める",
        ctaButton: "現在のクレジットパックを見る"
      },
      "kling-ai": {
        metaTitle: "DreamFace vs Kling AI：料金・プラン・AI 動画比較 (2026)",
        metaDescription: "DreamFace と Kling AI の料金、クレジット、動画モデル、ネイティブ音声、アバターを比較。",
        ogTitle: "DreamFace vs Kling AI：どちらの AI 動画プラットフォームが最適？",
        ogDescription: "料金・クレジット・モデル・ネイティブ音声・アバターの比較。",
        h1: "DreamFace vs Kling AI：2026 年に選ぶべき AI 動画生成ツールは？",
        summary: "DreamFace は複数モデルとアバター・音声・画像を統合。Kling AI は独自モデルとネイティブ音声・マルチショット制御に特化しています。",
        verdict: "1 つの環境で多モデルとアバターを買い切り利用するなら DreamFace。Kling 最新機能を直接使うなら Kling AI が最適です。",
        ctaEyebrow: "自動更新なしで手軽に始める",
        ctaButton: "現在のクレジットパックを見る"
      },
      pika: {
        metaTitle: "DreamFace vs Pika：料金・プラン・AI 動画比較 (2026)",
        metaDescription: "DreamFace と Pika の料金、クレジット、動画エフェクト、アバター、音声を比較。",
        ogTitle: "DreamFace vs Pika：どちらの AI 動画プラットフォームが最適？",
        ogDescription: "料金・クレジット・エフェクト・アバター・マーケティング用途の比較。",
        h1: "DreamFace vs Pika：2026 年に選ぶべき AI 動画生成ツールは？",
        summary: "DreamFace は動画・アバター・音声・画像を一体化。Pika は SNS 向け動画エフェクトや Pikaframes のフレーム変換に特化しています。",
        verdict: "マルチモーダル制作全般なら DreamFace。SNS 向けエフェクトやフレーム遷移重視なら Pika が向いています。",
        ctaEyebrow: "自動更新なしで手軽に始める",
        ctaButton: "現在のクレジットパックを見る"
      },
      artlist: {
        metaTitle: "DreamFace vs Artlist：料金・プラン・AI 動画比較 (2026)",
        metaDescription: "DreamFace と Artlist の料金、クレジット、AI ツール、ストック素材、ライセンスを比較。",
        ogTitle: "DreamFace vs Artlist：どちらの AI クリエイティブスイートが最適？",
        ogDescription: "料金・AI 機能・ストック素材・商用ライセンスの比較。",
        h1: "DreamFace vs Artlist：2026 年に選ぶべき AI クリエイティブスイートは？",
        summary: "DreamFace は買い切りクレジットで使える AI 制作ワークスペース。Artlist は AI ツールと大規模な商用ライセンス済み素材ライブラリを統合しています。",
        verdict: "純粋な AI 生成を手軽に始めるなら DreamFace。商用音楽・効果音・映像素材もまとめて必要なら Artlist が最適です。",
        ctaEyebrow: "自動更新なしで手軽に始める",
        ctaButton: "現在のクレジットパックを見る"
      },
      heygen: {
        metaTitle: "DreamFace vs HeyGen：料金・年額プラン・AI アバター比較 (2026)",
        metaDescription: "HeyGen の月額・年額料金と DreamFace の買い切りクレジット、AI アバター、動画翻訳を比較。",
        ogTitle: "DreamFace vs HeyGen：どちらの AI アバタープラットフォームが最適？",
        ogDescription: "料金・デジタルツイン・アバター・音声・多言語翻訳の比較。",
        h1: "DreamFace vs HeyGen：2026 年に選ぶべき AI アバター動画プラットフォームは？",
        summary: "DreamFace はトーキングアバターと画像・動画・音声を統合。HeyGen はデジタルツイン、リップシンク翻訳、企業研修に特化しています。",
        verdict: "低コストでマルチモーダル制作とアバターを両立するなら DreamFace。企業向けデジタルツインや多言語翻訳なら HeyGen が有力です。",
        ctaEyebrow: "自動更新なしで手軽に始める",
        ctaButton: "現在のクレジットパックを見る"
      }
    }
  },
  th: {
    hub: {
      pageTitle: "เปรียบเทียบแพลตฟอร์มวิดีโอ AI",
      pageDescription: "เปรียบเทียบ DreamFace กับแพลตฟอร์มสร้างวิดีโอ AI อื่น ๆ อย่างเป็นกลางพร้อมแหล่งอ้างอิง",
      ogTitle: "เปรียบเทียบแพลตฟอร์มวิดีโอ AI | DreamFace",
      ogDescription: "เปรียบเทียบราคา โมเดล เวิร์กโฟลว์ และการใช้งานของแพลตฟอร์มวิดีโอ AI",
      eyebrow: "วิจัยแพลตฟอร์ม AI",
      title: "เปรียบเทียบ DreamFace กับคู่แข่ง",
      subtitle: "ข้อมูลเปรียบเทียบเพื่อการตัดสินใจซื้อจากราคาสาธารณะ เอกสารทางการ และแหล่งอ้างอิงที่ระบุวันที่ชัดเจน",
      categoryLabel: "วิดีโอ AI และการสร้างสื่อหลายรูปแบบ",
      readComparison: "อ่านการเปรียบเทียบ ->",
      cards: {
        higgsfield: {
          title: "DreamFace vs Higgsfield",
          description: "เปรียบเทียบแพ็กเครดิตแบบซื้อครั้งเดียว แผนรายเดือน/รายปี การควบคุมภาพยนตร์ อวตาร และเสียง"
        },
        runway: {
          title: "DreamFace vs Runway",
          description: "เปรียบเทียบแพ็กเครดิต แผนสมาชิก วิดีโอ AI การตัดต่อ VFX อวตาร และงานปริมาณสูง"
        },
        "kling-ai": {
          title: "DreamFace vs Kling AI",
          description: "เปรียบเทียบแพ็กเครดิต การควบคุมวิดีโอ Kling เสียงในตัว อวตาร และเวิร์กโฟลว์หลายโมเดล"
        },
        pika: {
          title: "DreamFace vs Pika",
          description: "เปรียบเทียบแพ็กเครดิต เอฟเฟกต์ Pika แอนิเมชันเฟรม อวตาร เสียง และการตลาด"
        },
        artlist: {
          title: "DreamFace vs Artlist",
          description: "เปรียบเทียบแพ็กเครดิต AI Suite คลังสื่อสต็อก ลิขสิทธิ์ อวตาร เสียง และดนตรี"
        },
        heygen: {
          title: "DreamFace vs HeyGen",
          description: "เปรียบเทียบแพ็กเครดิต ดิจิทัลทวิน อวตาร การโคลนเสียง และการแปลวิดีโอ"
        }
      }
    },
    chrome: {
      home: "หน้าแรก",
      comparisons: "การเปรียบเทียบ",
      eyebrow: "คู่มือเลือกซื้ออิสระ",
      updatedLabel: "อัปเดตเมื่อ 27 ตุลาคม 2026",
      pricesUsd: "ราคาเป็น USD",
      pricesUsdBeforeVat: "ราคาเป็น USD (ไม่รวมภาษี)",
      verdictLabel: "สรุปผล",
      pricingAtAGlance: "สรุปราคาและแผนบริการ",
      productOverview: "ภาพรวมผลิตภัณฑ์",
      featureMatrix: "ตารางเปรียบเทียบฟีเจอร์",
      purchaseComparison: "เปรียบเทียบการซื้อ",
      pricingBillingHeading: "เปรียบเทียบราคาและการเรียกเก็บเงิน",
      useCaseMatrix: "ตารางความเหมาะสมตามการใช้งาน",
      featureAnalysis: "วิเคราะห์เชิงลึกทีละฟีเจอร์",
      faqHeading: "คำถามที่พบบ่อย",
      ctaEyebrow: "เริ่มต้นได้โดยไม่ต้องผูกมัดรายเดือน",
      ctaButton: "ดูแพ็กเครดิตปัจจุบัน",
      sourcesHeading: "แหล่งข้อมูลและวิธีการ",
      featureCol: "ฟีเจอร์",
      scenarioCol: "สถานการณ์",
      bestFitCol: "เหมาะที่สุด",
      reasonCol: "เหตุผล",
      planCol: "แผน",
      monthlyCol: "รายเดือน",
      annualCol: "รายปี",
      creditsCol: "เครดิตที่ระบุ",
      checkOfficialPricing: "ดูราคาทางการ",
      seeDreamfacePricing: "ดูราคา DreamFace",
      dreamfaceCreditPacksHeading: "แพ็กเครดิตซื้อครั้งเดียวของ DreamFace"
    },
    competitors: {
      higgsfield: {
        metaTitle: "DreamFace vs Higgsfield: ราคา แผน และวิดีโอ AI (2026)",
        metaDescription: "เปรียบเทียบราคา แผนรายปี โมเดล วิดีโอ AI อวตาร เสียง และการควบคุมภาพยนตร์ระหว่าง DreamFace และ Higgsfield",
        ogTitle: "DreamFace vs Higgsfield: แพลตฟอร์มวิดีโอ AI ไหนเหมาะกับคุณ?",
        ogDescription: "เปรียบเทียบราคา โมเดล วิดีโอ อวตาร เสียง และการควบคุมภาพยนตร์พร้อมแหล่งอ้างอิง",
        h1: "DreamFace vs Higgsfield: เครื่องมือสร้างวิดีโอ AI ไหนดีกว่าในปี 2026?",
        summary: "DreamFace เน้นการสร้างสื่อหลายโมเดลที่เข้าถึงง่ายทั้งวิดีโอ ภาพ อวตารพูดได้ และเสียง ส่วน Higgsfield เน้นการกำกับภาพยนตร์และความต่อเนื่องของตัวละคร",
        verdict: "DreamFace เหมาะกับผู้ที่ต้องการความยืดหยุ่นแบบซื้อครั้งเดียวและครบทั้งวิดีโอ อวตาร เสียง ส่วน Higgsfield เหมาะกับงาน Cinema Studio และ Soul ID",
        ctaEyebrow: "เริ่มต้นได้โดยไม่ต้องผูกมัดรายเดือน",
        ctaButton: "ดูแพ็กเครดิตปัจจุบัน"
      },
      runway: {
        metaTitle: "DreamFace vs Runway: ราคา แผน และวิดีโอ AI (2026)",
        metaDescription: "เปรียบเทียบราคา แพ็กเครดิต โมเดล วิดีโอ AI การตัดต่อ อวตาร และเสียงระหว่าง DreamFace และ Runway",
        ogTitle: "DreamFace vs Runway: แพลตฟอร์มวิดีโอ AI ไหนเหมาะกับคุณ?",
        ogDescription: "เปรียบเทียบราคา เครดิต โมเดล อวตาร เสียง และการตัดต่อพร้อมแหล่งอ้างอิง",
        h1: "DreamFace vs Runway: เครื่องมือสร้างวิดีโอ AI ไหนดีกว่าในปี 2026?",
        summary: "DreamFace รวมหลายโมเดล อวตาร และเสียงแบบไม่ต่ออายุอัตโนมัติ ส่วน Runway เด่นด้านการสร้างวิดีโอ การตัดต่อ และ VFX",
        verdict: "DreamFace เหมาะกับงานหลายโมเดลและอวตาร ส่วน Runway เหมาะกับทีมตัดต่อและ VFX ปริมาณสูง",
        ctaEyebrow: "เริ่มต้นได้โดยไม่ต้องผูกมัดรายเดือน",
        ctaButton: "ดูแพ็กเครดิตปัจจุบัน"
      },
      "kling-ai": {
        metaTitle: "DreamFace vs Kling AI: ราคา แผน และวิดีโอ AI (2026)",
        metaDescription: "เปรียบเทียบราคา เครดิต โมเดลวิดีโอ เสียงในตัว อวตาร และเสียงระหว่าง DreamFace และ Kling AI",
        ogTitle: "DreamFace vs Kling AI: แพลตฟอร์มวิดีโอ AI ไหนเหมาะกับคุณ?",
        ogDescription: "เปรียบเทียบราคา เครดิต โมเดล เสียงในตัว และอวตารพร้อมแหล่งอ้างอิง",
        h1: "DreamFace vs Kling AI: เครื่องมือสร้างวิดีโอ AI ไหนดีกว่าในปี 2026?",
        summary: "DreamFace รวมหลายผู้ให้บริการโมเดลพร้อมอวตารและเสียง ส่วน Kling AI โฟกัสตระกูลโมเดลของตนเองพร้อมเสียงในตัวและหลายช็อต",
        verdict: "DreamFace คุ้มค่ากว่าสำหรับงานครบวงจรแบบไม่ผูกมัด ส่วน Kling AI เหมาะสำหรับฟีเจอร์เนทีฟล่าสุดของ Kling",
        ctaEyebrow: "เริ่มต้นได้โดยไม่ต้องผูกมัดรายเดือน",
        ctaButton: "ดูแพ็กเครดิตปัจจุบัน"
      },
      pika: {
        metaTitle: "DreamFace vs Pika: ราคา แผน และวิดีโอ AI (2026)",
        metaDescription: "เปรียบเทียบราคา เครดิต เอฟเฟกต์วิดีโอ อวตาร และเสียงระหว่าง DreamFace และ Pika",
        ogTitle: "DreamFace vs Pika: แพลตฟอร์มวิดีโอ AI ไหนเหมาะกับคุณ?",
        ogDescription: "เปรียบเทียบราคา เครดิต เอฟเฟกต์ อวตาร และการตลาดพร้อมแหล่งอ้างอิง",
        h1: "DreamFace vs Pika: เครื่องมือสร้างวิดีโอ AI ไหนดีกว่าในปี 2026?",
        summary: "DreamFace รวมวิดีโอ อวตารพูดได้ เสียง และภาพ ส่วน Pika เน้นเอฟเฟกต์วิดีโอโซเชียลและการเชื่อมเฟรม",
        verdict: "DreamFace ครบเครื่องกว่าสำหรับงานหลายรูปแบบ ส่วน Pika เด่นด้านเอฟเฟกต์ Pikaffects และ Pikaframes",
        ctaEyebrow: "เริ่มต้นได้โดยไม่ต้องผูกมัดรายเดือน",
        ctaButton: "ดูแพ็กเครดิตปัจจุบัน"
      },
      artlist: {
        metaTitle: "DreamFace vs Artlist: ราคา แผน และวิดีโอ AI (2026)",
        metaDescription: "เปรียบเทียบราคา เครดิต เครื่องมือ AI คลังสต็อก และลิขสิทธิ์ระหว่าง DreamFace และ Artlist",
        ogTitle: "DreamFace vs Artlist: ชุดเครื่องมือสร้างสรรค์ AI ไหนเหมาะกับคุณ?",
        ogDescription: "เปรียบเทียบราคา เครื่องมือ AI คลังสื่อสต็อก และลิขสิทธิ์พร้อมแหล่งอ้างอิง",
        h1: "DreamFace vs Artlist: ชุดเครื่องมือสร้างสรรค์ AI ไหนดีกว่าในปี 2026?",
        summary: "DreamFace เน้นพื้นที่สร้างงาน AI แบบแพ็กเครดิตซื้อครั้งเดียว ส่วน Artlist ผสาน AI เข้ากับคลังเพลง เอฟเฟกต์เสียง และฟุตเทจลิขสิทธิ์ขนาดใหญ่",
        verdict: "DreamFace ประหยัดกว่าสำหรับงาน AI ล้วน ส่วน Artlist เหมาะกับทีมที่ต้องใช้คลังสื่อลิขสิทธิ์ร่วมด้วย",
        ctaEyebrow: "เริ่มต้นได้โดยไม่ต้องผูกมัดรายเดือน",
        ctaButton: "ดูแพ็กเครดิตปัจจุบัน"
      },
      heygen: {
        metaTitle: "DreamFace vs HeyGen: ราคา แผนรายปี และอวตาร AI (2026)",
        metaDescription: "เปรียบเทียบราคา HeyGen กับแพ็กเครดิต DreamFace รวมถึงอวตาร AI วิดีโอ และการแปลภาษา",
        ogTitle: "DreamFace vs HeyGen: แพลตฟอร์มอวตาร AI ไหนเหมาะกับคุณ?",
        ogDescription: "เปรียบเทียบราคา ดิจิทัลทวิน อวตาร เสียง และการแปลวิดีโอพร้อมแหล่งอ้างอิง",
        h1: "DreamFace vs HeyGen: แพลตฟอร์มวิดีโออวตาร AI ไหนดีกว่าในปี 2026?",
        summary: "DreamFace รวมอวตารพูดได้เข้ากับภาพ วิดีโอ และเสียง ส่วน HeyGen เชี่ยวชาญด้านดิจิทัลทวิน การแปลลิปซิงก์ และงานฝึกอบรมองค์กร",
        verdict: "DreamFace ยืดหยุ่นกว่าสำหรับงานหลายรูปแบบแบบไม่ผูกมัด ส่วน HeyGen เด่นด้านดิจิทัลทวินและการแปลหลายภาษา",
        ctaEyebrow: "เริ่มต้นได้โดยไม่ต้องผูกมัดรายเดือน",
        ctaButton: "ดูแพ็กเครดิตปัจจุบัน"
      }
    }
  },
  nl: {
    hub: {
      pageTitle: "AI-videoplatforms vergeleken",
      pageDescription: "Objectieve, op bronnen gebaseerde vergelijkingen van DreamFace en andere AI-videoplatforms.",
      ogTitle: "AI-videoplatforms vergeleken | DreamFace",
      ogDescription: "Vergelijk AI-videoplatforms op prijs, modellen, workflows en toepassingen.",
      eyebrow: "AI-platformonderzoek",
      title: "DreamFace concurrentievergelijkingen",
      subtitle: "Aankoopgerichte vergelijkingen op basis van openbare prijzen, gedocumenteerde functies en gedateerde bronnen.",
      categoryLabel: "AI-video en multimodale creatie",
      readComparison: "Vergelijking lezen ->",
      cards: {
        higgsfield: {
          title: "DreamFace vs Higgsfield",
          description: "Vergelijk eenmalige creditpakketten, abonnementen, filmische bediening, avatars, stem en marketing."
        },
        runway: {
          title: "DreamFace vs Runway",
          description: "Vergelijk creditpakketten, abonnementen, AI-video, montage, VFX, avatars en hoge volumes."
        },
        "kling-ai": {
          title: "DreamFace vs Kling AI",
          description: "Vergelijk creditpakketten, Kling-native bediening, native audio, avatars en multi-model workflows."
        },
        pika: {
          title: "DreamFace vs Pika",
          description: "Vergelijk creditpakketten, Pika-effecten, frame-animatie, avatars, stem en marketing."
        },
        artlist: {
          title: "DreamFace vs Artlist",
          description: "Vergelijk creditpakketten, AI Suite, stockmedia, licenties, avatars, stem en muziek."
        },
        heygen: {
          title: "DreamFace vs HeyGen",
          description: "Vergelijk creditpakketten, digitale tweelingen, avatars, stemklonen en videovertaling."
        }
      }
    },
    chrome: {
      home: "Home",
      comparisons: "Vergelijkingen",
      eyebrow: "Onafhankelijke koopgids",
      updatedLabel: "Vergelijking bijgewerkt op 27 oktober 2026",
      pricesUsd: "Prijzen in USD",
      pricesUsdBeforeVat: "Prijzen in USD, excl. btw",
      verdictLabel: "Conclusie",
      pricingAtAGlance: "Prijzen en abonnementen in één oogopslag",
      productOverview: "Productoverzicht",
      featureMatrix: "Functievergelijking",
      purchaseComparison: "Aankoopvergelijking",
      pricingBillingHeading: "Prijzen en facturering vergeleken",
      useCaseMatrix: "Toepassingsmatrix",
      featureAnalysis: "Analyse per functie",
      faqHeading: "Veelgestelde vragen",
      ctaEyebrow: "Start flexibel zonder abonnement",
      ctaButton: "Bekijk huidige creditpakketten",
      sourcesHeading: "Bronnen en methodologie",
      featureCol: "Functie",
      scenarioCol: "Scenario",
      bestFitCol: "Beste keuze",
      reasonCol: "Reden",
      planCol: "Abonnement",
      monthlyCol: "Maandelijks",
      annualCol: "Jaarlijks",
      creditsCol: "Gepubliceerde credits",
      checkOfficialPricing: "Bekijk officiële prijzen",
      seeDreamfacePricing: "Bekijk DreamFace-prijzen",
      dreamfaceCreditPacksHeading: "DreamFace eenmalige creditpakketten"
    },
    competitors: {
      higgsfield: {
        metaTitle: "DreamFace vs Higgsfield: Prijzen, Plannen & AI-video (2026)",
        metaDescription: "Vergelijk DreamFace en Higgsfield op prijzen, jaarplannen, modellen, AI-video, avatars en filmische bediening.",
        ogTitle: "DreamFace vs Higgsfield: Welk AI-videoplatform past bij jou?",
        ogDescription: "Bronvermelde vergelijking van prijzen, modellen, video, avatars en filmische bediening.",
        h1: "DreamFace vs Higgsfield: Welke AI-videogenerator is beter in 2026?",
        summary: "DreamFace biedt toegankelijke multi-model creatie voor video, beeld, pratende avatars en stem. Higgsfield richt zich op filmische regie en consistente personages.",
        verdict: "DreamFace is flexibeler zonder automatische verlenging voor multi-model workflows en avatars. Higgsfield is sterker voor Cinema Studio en Soul ID.",
        ctaEyebrow: "Start flexibel zonder abonnement",
        ctaButton: "Bekijk huidige creditpakketten"
      },
      runway: {
        metaTitle: "DreamFace vs Runway: Prijzen, Plannen & AI-video (2026)",
        metaDescription: "Vergelijk DreamFace en Runway op prijzen, credits, modellen, AI-video, montage en avatars.",
        ogTitle: "DreamFace vs Runway: Welk AI-videoplatform past bij jou?",
        ogDescription: "Bronvermelde vergelijking van prijzen, credits, modellen, avatars en montage.",
        h1: "DreamFace vs Runway: Welke AI-videogenerator is beter in 2026?",
        summary: "DreamFace combineert multi-model creatie, avatars en stem zonder abonnement. Runway focust op videogeneratie, montage en VFX.",
        verdict: "DreamFace past beter bij multi-model marketing en avatars. Runway is sterker voor videomontage, VFX en grote maandelijkse bundels.",
        ctaEyebrow: "Start flexibel zonder abonnement",
        ctaButton: "Bekijk huidige creditpakketten"
      },
      "kling-ai": {
        metaTitle: "DreamFace vs Kling AI: Prijzen, Plannen & AI-video (2026)",
        metaDescription: "Vergelijk DreamFace en Kling AI op prijzen, credits, videomodellen, native audio en avatars.",
        ogTitle: "DreamFace vs Kling AI: Welk AI-videoplatform past bij jou?",
        ogDescription: "Bronvermelde vergelijking van prijzen, credits, modellen, native audio en avatars.",
        h1: "DreamFace vs Kling AI: Welke AI-videogenerator is beter in 2026?",
        summary: "DreamFace brengt meerdere modelaanbieders samen met avatars en stem. Kling AI richt zich op de eigen modelfamilie met native audio.",
        verdict: "DreamFace is de beste alles-in-één keuze zonder abonnement. Kling AI is ideaal voor directe toegang tot de nieuwste Kling-functies.",
        ctaEyebrow: "Start flexibel zonder abonnement",
        ctaButton: "Bekijk huidige creditpakketten"
      },
      pika: {
        metaTitle: "DreamFace vs Pika: Prijzen, Plannen & AI-video (2026)",
        metaDescription: "Vergelijk DreamFace en Pika op prijzen, credits, video-effecten, avatars en stem.",
        ogTitle: "DreamFace vs Pika: Welk AI-videoplatform past bij jou?",
        ogDescription: "Bronvermelde vergelijking van prijzen, credits, effecten, avatars en marketing.",
        h1: "DreamFace vs Pika: Welke AI-videogenerator is beter in 2026?",
        summary: "DreamFace combineert videogeneratie met pratende avatars, stem en beeldtools. Pika richt zich op social video-effecten en frame-overgangen.",
        verdict: "DreamFace is breder voor multimodale workflows. Pika blinkt uit in creatieve Pikaffects en Pikaframes.",
        ctaEyebrow: "Start flexibel zonder abonnement",
        ctaButton: "Bekijk huidige creditpakketten"
      },
      artlist: {
        metaTitle: "DreamFace vs Artlist: Prijzen, Plannen & AI-video (2026)",
        metaDescription: "Vergelijk DreamFace en Artlist op prijzen, credits, AI-tools, stockmedia en licenties.",
        ogTitle: "DreamFace vs Artlist: Welke AI-creatieve suite past bij jou?",
        ogDescription: "Bronvermelde vergelijking van prijzen, AI-tools, stockbibliotheek en licenties.",
        h1: "DreamFace vs Artlist: Welke AI-creatieve suite is beter in 2026?",
        summary: "DreamFace is een gerichte AI-werkruimte met eenmalige creditpakketten. Artlist combineert AI-tools met een grote gelicentieerde stockbibliotheek.",
        verdict: "DreamFace is toegankelijker voor pure AI-creatie. Artlist is beter wanneer gelicentieerde muziek, SFX en stockbeelden nodig zijn.",
        ctaEyebrow: "Start flexibel zonder abonnement",
        ctaButton: "Bekijk huidige creditpakketten"
      },
      heygen: {
        metaTitle: "DreamFace vs HeyGen: Prijzen, Jaarplannen & AI-avatars (2026)",
        metaDescription: "Vergelijk HeyGen-abonnementen met DreamFace-creditpakketten, plus AI-avatars, video en vertaling.",
        ogTitle: "DreamFace vs HeyGen: Welk AI-avatarplatform past bij jou?",
        ogDescription: "Bronvermelde vergelijking van prijzen, digitale tweelingen, avatars en vertaling.",
        h1: "DreamFace vs HeyGen: Welk AI-avatarvideoplatform is beter in 2026?",
        summary: "DreamFace combineert pratende avatars met beeld, video en stem. HeyGen is gespecialiseerd in digitale tweelingen, lipsync-vertaling en zakelijke training.",
        verdict: "DreamFace is flexibeler voor multimodale creatie zonder abonnement. HeyGen leidt in digitale tweelingen en meertalige lokalisatie.",
        ctaEyebrow: "Start flexibel zonder abonnement",
        ctaButton: "Bekijk huidige creditpakketten"
      }
    }
  },
  he: {
    hub: {
      pageTitle: "השוואת פלטפורמות וידאו מבוססות AI",
      pageDescription: "השוואות אובייקטיביות ומבוססות מקורות בין DreamFace לפלטפורמות יצירת וידאו AI אחרות.",
      ogTitle: "השוואת פלטפורמות וידאו AI | DreamFace",
      ogDescription: "השוו פלטפורמות וידאו AI לפי מחיר, מודלים, תהליכי עבודה ושימושים.",
      eyebrow: "מחקר פלטפורמות AI",
      title: "השוואת DreamFace מול מתחרים",
      subtitle: "השוואות ממוקדות רכישה המבוססות על תמחור פומבי, יכולות מתועדות ומקורות מתוארכים.",
      categoryLabel: "וידאו AI ויצירה רב-מודאלית",
      readComparison: "קרא השוואה <-",
      cards: {
        higgsfield: {
          title: "DreamFace מול Higgsfield",
          description: "השוואת חבילות קרדיטים חד-פעמיות, מנויים, שליטה קולנועית, אווטארים, קול ושיווק."
        },
        runway: {
          title: "DreamFace מול Runway",
          description: "השוואת חבילות קרדיטים, מנויים, וידאו AI, עריכה, VFX, אווטארים ועבודה בנפח גבוה."
        },
        "kling-ai": {
          title: "DreamFace מול Kling AI",
          description: "השוואת חבילות קרדיטים, שליטה מקורית של Kling, אודיו מובנה, אווטארים ועבודה רב-מודלית."
        },
        pika: {
          title: "DreamFace מול Pika",
          description: "השוואת חבילות קרדיטים, אפקטים של Pika, אנימציית פריימים, אווטארים, קול ושיווק."
        },
        artlist: {
          title: "DreamFace מול Artlist",
          description: "השוואת חבילות קרדיטים, AI Suite, ספריית מדיה, רישוי, אווטארים, קול ומוזיקה."
        },
        heygen: {
          title: "DreamFace מול HeyGen",
          description: "השוואת חבילות קרדיטים, תאומים דיגיטליים, אווטארים, שיבוט קול ותרגום וידאו."
        }
      }
    },
    chrome: {
      home: "דף הבית",
      comparisons: "השוואות",
      eyebrow: "מדריך רכישה עצמאי",
      updatedLabel: "עודכן ב-27 באוקטובר 2026",
      pricesUsd: "המחירים בדולר ארה\"ב (USD)",
      pricesUsdBeforeVat: "המחירים ב-USD לפני מע\"מ",
      verdictLabel: "שורה תחתונה",
      pricingAtAGlance: "תמחור ותוכניות במבט אחד",
      productOverview: "סקירת מוצרים",
      featureMatrix: "מטריצת השוואת תכונות",
      purchaseComparison: "השוואת רכישה",
      pricingBillingHeading: "השוואת מחירים וחיוב",
      useCaseMatrix: "מטריצת שימושים",
      featureAnalysis: "ניתוח מעמיק לפי תכונה",
      faqHeading: "שאלות נפוצות",
      ctaEyebrow: "התחילו בלי התחייבות חודשית",
      ctaButton: "צפו בחבילות הקרדיטים",
      sourcesHeading: "מקורות ומתודולוגיה",
      featureCol: "תכונה",
      scenarioCol: "תרחיש",
      bestFitCol: "מתאים יותר",
      reasonCol: "סיבה",
      planCol: "תוכנית",
      monthlyCol: "חיוב חודשי",
      annualCol: "חיוב שנתי",
      creditsCol: "מכסת קרדיטים",
      checkOfficialPricing: "בדיקת תמחור רשמי",
      seeDreamfacePricing: "למחירון DreamFace",
      dreamfaceCreditPacksHeading: "חבילות קרדיטים חד-פעמיות של DreamFace"
    },
    competitors: {
      higgsfield: {
        metaTitle: "DreamFace מול Higgsfield: מחירים, תוכניות ווידאו AI (2026)",
        metaDescription: "השוואת מחירים, תוכניות שנתיות, מודלים, וידאו AI, אווטארים ושליטה קולנועית בין DreamFace ל-Higgsfield.",
        ogTitle: "DreamFace מול Higgsfield: איזו פלטפורמת וידאו AI מתאימה לך?",
        ogDescription: "השוואה מבוססת מקורות של מחירים, מודלים, וידאו, אווטארים ושליטה קולנועית.",
        h1: "DreamFace מול Higgsfield: איזה מחולל וידאו AI עדיף ב-2026?",
        summary: "DreamFace מתמקד ביצירה רב-מודלית נגישה של וידאו, תמונות, אווטארים מדברים וקול. Higgsfield מתמקד בבימוי קולנועי ועקביות דמויות.",
        verdict: "DreamFace גמיש יותר ללא חידוש אוטומטי לווידאו, אווטארים וקול. Higgsfield מתאים יותר ל-Cinema Studio ול-Soul ID.",
        ctaEyebrow: "התחילו בלי התחייבות חודשית",
        ctaButton: "צפו בחבילות הקרדיטים"
      },
      runway: {
        metaTitle: "DreamFace מול Runway: מחירים, תוכניות ווידאו AI (2026)",
        metaDescription: "השוואת מחירים, קרדיטים, מודלים, וידאו AI, עריכה ואווטארים בין DreamFace ל-Runway.",
        ogTitle: "DreamFace מול Runway: איזו פלטפורמת וידאו AI מתאימה לך?",
        ogDescription: "השוואה מבוססת מקורות של מחירים, קרדיטים, מודלים, אווטארים ועריכה.",
        h1: "DreamFace מול Runway: איזה מחולל וידאו AI עדיף ב-2026?",
        summary: "DreamFace משלב יצירה רב-מודלית, אווטארים וקול ללא מנוי מחייב. Runway מתמקד ביצירת וידאו, עריכה ואפקטים חזותיים.",
        verdict: "DreamFace עדיף לשיווק רב-מודלי ואווטארים. Runway חזק יותר בעריכת וידאו, VFX ונפח חודשי גבוה.",
        ctaEyebrow: "התחילו בלי התחייבות חודשית",
        ctaButton: "צפו בחבילות הקרדיטים"
      },
      "kling-ai": {
        metaTitle: "DreamFace מול Kling AI: מחירים, תוכניות ווידאו AI (2026)",
        metaDescription: "השוואת מחירים, קרדיטים, מודלי וידאו, אודיו מובנה ואווטארים בין DreamFace ל-Kling AI.",
        ogTitle: "DreamFace מול Kling AI: איזו פלטפורמת וידאו AI מתאימה לך?",
        ogDescription: "השוואה מבוססת מקורות של מחירים, קרדיטים, מודלים ואודיו מובנה.",
        h1: "DreamFace מול Kling AI: איזה מחולל וידאו AI עדיף ב-2026?",
        summary: "DreamFace מאחד מספר ספקי מודלים עם אווטארים וקול. Kling AI מתמקד במשפחת המודלים שלו עם אודיו מובנה וריבוי שוטים.",
        verdict: "DreamFace הוא פתרון הכל-באחד גמיש יותר ללא מנוי. Kling AI מתאים לגישה ישירה לכלים החדשים ביותר של Kling.",
        ctaEyebrow: "התחילו בלי התחייבות חודשית",
        ctaButton: "צפו בחבילות הקרדיטים"
      },
      pika: {
        metaTitle: "DreamFace מול Pika: מחירים, תוכניות ווידאו AI (2026)",
        metaDescription: "השוואת מחירים, קרדיטים, אפקטי וידאו, אווטארים וקול בין DreamFace ל-Pika.",
        ogTitle: "DreamFace מול Pika: איזו פלטפורמת וידאו AI מתאימה לך?",
        ogDescription: "השוואה מבוססת מקורות של מחירים, קרדיטים, אפקטים ואווטארים.",
        h1: "DreamFace מול Pika: איזה מחולל וידאו AI עדיף ב-2026?",
        summary: "DreamFace משלב וידאו, אווטארים מדברים, קול ותמונות. Pika מתמקד באפקטים לרשתות חברתיות ומעברי פריימים.",
        verdict: "DreamFace רחב יותר לעבודה רב-מודאלית. Pika מצטיין באפקטים יצירתיים כמו Pikaffects ו-Pikaframes.",
        ctaEyebrow: "התחילו בלי התחייבות חודשית",
        ctaButton: "צפו בחבילות הקרדיטים"
      },
      artlist: {
        metaTitle: "DreamFace מול Artlist: מחירים, תוכניות ווידאו AI (2026)",
        metaDescription: "השוואת מחירים, קרדיטים, כלי AI, ספריית סטוק ורישוי בין DreamFace ל-Artlist.",
        ogTitle: "DreamFace מול Artlist: איזו חבילת יצירה ב-AI מתאימה לך?",
        ogDescription: "השוואה מבוססת מקורות של מחירים, כלי AI, מדיה ורישוי.",
        h1: "DreamFace מול Artlist: איזו חבילת יצירה ב-AI עדיפה ב-2026?",
        summary: "DreamFace הוא מרחב יצירת AI ממוקד עם חבילות קרדיטים חד-פעמיות. Artlist משלב כלי AI עם קטלוג מוזיקה ווידאו ברישיון.",
        verdict: "DreamFace משתלם יותר ליצירת AI טהורה. Artlist עדיף לצוותים שזקוקים למוזיקה, SFX וקטעי סטוק ברישיון.",
        ctaEyebrow: "התחילו בלי התחייבות חודשית",
        ctaButton: "צפו בחבילות הקרדיטים"
      },
      heygen: {
        metaTitle: "DreamFace מול HeyGen: מחירים, תוכניות ואווטארים ב-AI (2026)",
        metaDescription: "השוואת מחירי HeyGen לחבילות הקרדיטים של DreamFace, כולל אווטארים, וידאו ותרגום.",
        ogTitle: "DreamFace מול HeyGen: איזו פלטפורמת אווטארים ב-AI מתאימה לך?",
        ogDescription: "השוואה מבוססת מקורות של מחירים, תאומים דיגיטליים, אווטארים ותרגום.",
        h1: "DreamFace מול HeyGen: איזו פלטפורמת וידאו לאווטארים ב-AI עדיפה ב-2026?",
        summary: "DreamFace משלב אווטארים מדברים עם תמונה, וידאו וקול. HeyGen מתמחה בתאומים דיגיטליים, תרגום עם סנכרון שפתיים והדרכה ארגונית.",
        verdict: "DreamFace גמיש יותר ליצירה רב-מודאלית ללא מנוי. HeyGen מוביל בתאומים דיגיטליים ולוקליזציה רב-לשונית.",
        ctaEyebrow: "התחילו בלי התחייבות חודשית",
        ctaButton: "צפו בחבילות הקרדיטים"
      }
    }
  },
  ko: {
    hub: {
      pageTitle: "AI 영상 플랫폼 비교",
      pageDescription: "DreamFace와 주요 AI 영상 제작 플랫폼을 출처 기반으로 객관적으로 비교합니다.",
      ogTitle: "AI 영상 플랫폼 비교 | DreamFace",
      ogDescription: "가격, 모델 지원, 워크플로 및 활용 사례별로 AI 영상 플랫폼을 비교해 보세요.",
      eyebrow: "AI 플랫폼 리서치",
      title: "DreamFace 경쟁 플랫폼 비교",
      subtitle: "공개 가격표, 공식 문서 기능 및 확인 날짜를 기반으로 정리한 구매 가이드입니다.",
      categoryLabel: "AI 영상 및 멀티모달 제작",
      readComparison: "비교 보기 ->",
      cards: {
        higgsfield: {
          title: "DreamFace vs Higgsfield",
          description: "일회성 크레딧 팩, 월간/연간 플랜, 시네마틱 제어, 아바타, 음성 및 마케팅 워크플로 비교."
        },
        runway: {
          title: "DreamFace vs Runway",
          description: "크레딧 팩, 구독 플랜, AI 영상, 편집, VFX, 아바타 및 대량 제작 워크플로 비교."
        },
        "kling-ai": {
          title: "DreamFace vs Kling AI",
          description: "크레딧 팩, Kling 네이티브 제어, 네이티브 오디오, 아바타 및 멀티 모델 워크플로 비교."
        },
        pika: {
          title: "DreamFace vs Pika",
          description: "크레딧 팩, Pika 효과, 프레임 전환 애니메이션, 아바타, 음성 및 마케팅 비교."
        },
        artlist: {
          title: "DreamFace vs Artlist",
          description: "크레딧 팩, AI Suite, 스톡 미디어, 라이선스, 아바타, 음성 및 음악 비교."
        },
        heygen: {
          title: "DreamFace vs HeyGen",
          description: "크레딧 팩, 디지털 트윈, 스톡 아바타, 음성 복제 및 영상 번역 워크플로 비교."
        }
      }
    },
    chrome: {
      home: "홈",
      comparisons: "플랫폼 비교",
      eyebrow: "독립 구매 가이드",
      updatedLabel: "2026년 10월 27일 업데이트",
      pricesUsd: "가격 단위: USD",
      pricesUsdBeforeVat: "가격 단위: USD (VAT 별도)",
      verdictLabel: "핵심 결론",
      pricingAtAGlance: "가격 및 플랜 한눈에 보기",
      productOverview: "제품 개요",
      featureMatrix: "기능 비교표",
      purchaseComparison: "구매 옵션 비교",
      pricingBillingHeading: "가격 및 결제 방식 비교",
      useCaseMatrix: "활용 사례별 추천",
      featureAnalysis: "기능별 심층 분석",
      faqHeading: "자주 묻는 질문",
      ctaEyebrow: "자동 갱신 없이 가볍게 시작",
      ctaButton: "현재 크레딧 팩 보기",
      sourcesHeading: "출처 및 조사 방법",
      featureCol: "기능",
      scenarioCol: "시나리오",
      bestFitCol: "추천 플랫폼",
      reasonCol: "이유",
      planCol: "플랜",
      monthlyCol: "월간 결제",
      annualCol: "연간 결제",
      creditsCol: "공개 크레딧",
      checkOfficialPricing: "공식 가격 확인",
      seeDreamfacePricing: "DreamFace 가격 보기",
      dreamfaceCreditPacksHeading: "DreamFace 일회성 크레딧 팩"
    },
    competitors: {
      higgsfield: {
        metaTitle: "DreamFace vs Higgsfield: 가격, 플랜 및 AI 영상 비교 (2026)",
        metaDescription: "DreamFace와 Higgsfield의 가격, 연간 플랜, 모델, AI 영상, 아바타, 음성 및 시네마틱 제어를 비교합니다.",
        ogTitle: "DreamFace vs Higgsfield: 어떤 AI 영상 플랫폼이 적합할까요?",
        ogDescription: "가격, 모델, 영상, 아바타, 오디오 및 시네마틱 제어의 출처 기반 비교.",
        h1: "DreamFace vs Higgsfield: 2026년 더 나은 AI 영상 생성기는?",
        summary: "DreamFace는 영상, 이미지, 토킹 아바타, 음성을 아우르는 멀티 모델 제작에 강점이 있습니다. Higgsfield는 시네마틱 연출과 캐릭터 일관성에 집중합니다.",
        verdict: "자동 갱신 없이 멀티 모델·아바타·음성을 함께 쓰려면 DreamFace가 유연합니다. Cinema Studio와 Soul ID가 핵심이라면 Higgsfield가 적합합니다.",
        ctaEyebrow: "자동 갱신 없이 가볍게 시작",
        ctaButton: "현재 크레딧 팩 보기"
      },
      runway: {
        metaTitle: "DreamFace vs Runway: 가격, 플랜 및 AI 영상 비교 (2026)",
        metaDescription: "DreamFace와 Runway의 가격, 크레딧, 모델, AI 영상, 편집, 아바타 및 음성을 비교합니다.",
        ogTitle: "DreamFace vs Runway: 어떤 AI 영상 플랫폼이 적합할까요?",
        ogDescription: "가격, 크레딧, 모델, 아바타, 음성 및 편집 워크플로 비교.",
        h1: "DreamFace vs Runway: 2026년 더 나은 AI 영상 생성기는?",
        summary: "DreamFace는 부담 없는 멀티 모델 제작, 아바타, 음성을 제공합니다. Runway는 AI 영상 생성, 편집 및 VFX에 강합니다.",
        verdict: "멀티 모델과 아바타·음성이 필요하면 DreamFace, 전문 편집·VFX와 대량 월간 크레딧이 필요하면 Runway가 유리합니다.",
        ctaEyebrow: "자동 갱신 없이 가볍게 시작",
        ctaButton: "현재 크레딧 팩 보기"
      },
      "kling-ai": {
        metaTitle: "DreamFace vs Kling AI: 가격, 플랜 및 AI 영상 비교 (2026)",
        metaDescription: "DreamFace와 Kling AI의 가격, 크레딧, 영상 모델, 네이티브 오디오 및 아바타를 비교합니다.",
        ogTitle: "DreamFace vs Kling AI: 어떤 AI 영상 플랫폼이 적합할까요?",
        ogDescription: "가격, 크레딧, 모델, 네이티브 오디오 및 아바타 비교.",
        h1: "DreamFace vs Kling AI: 2026년 더 나은 AI 영상 생성기는?",
        summary: "DreamFace는 여러 모델과 아바타·음성·이미지 도구를 통합합니다. Kling AI는 자체 모델과 네이티브 오디오, 멀티샷 제어에 집중합니다.",
        verdict: "구독 부담 없는 올인원 멀티 모델 작업은 DreamFace, Kling 최신 네이티브 기능 중심이라면 Kling AI가 적합합니다.",
        ctaEyebrow: "자동 갱신 없이 가볍게 시작",
        ctaButton: "현재 크레딧 팩 보기"
      },
      pika: {
        metaTitle: "DreamFace vs Pika: 가격, 플랜 및 AI 영상 비교 (2026)",
        metaDescription: "DreamFace와 Pika의 가격, 크레딧, 영상 효과, 아바타 및 음성을 비교합니다.",
        ogTitle: "DreamFace vs Pika: 어떤 AI 영상 플랫폼이 적합할까요?",
        ogDescription: "가격, 크레딧, 효과, 아바타 및 마케팅 워크플로 비교.",
        h1: "DreamFace vs Pika: 2026년 더 나은 AI 영상 생성기는?",
        summary: "DreamFace는 영상 생성과 아바타, 음성, 이미지를 결합합니다. Pika는 소셜 중심 영상 효과와 프레임 전환에 특화되어 있습니다.",
        verdict: "멀티모달 제작 전반에는 DreamFace가 넓고, Pikaffects와 Pikaframes 중심의 숏폼 효과에는 Pika가 강합니다.",
        ctaEyebrow: "자동 갱신 없이 가볍게 시작",
        ctaButton: "현재 크레딧 팩 보기"
      },
      artlist: {
        metaTitle: "DreamFace vs Artlist: 가격, 플랜 및 AI 영상 비교 (2026)",
        metaDescription: "DreamFace와 Artlist의 가격, 크레딧, AI 도구, 스톡 에셋 및 라이선스를 비교합니다.",
        ogTitle: "DreamFace vs Artlist: 어떤 AI 크리에이티브 스위트가 적합할까요?",
        ogDescription: "가격, AI 도구, 스톡 라이브러리 및 라이선스 비교.",
        h1: "DreamFace vs Artlist: 2026년 더 나은 AI 크리에이티브 스위트는?",
        summary: "DreamFace는 일회성 크레딧 팩으로 쓰는 AI 제작 공간입니다. Artlist는 AI 도구와 방대한 라이선스 음악·영상 스톡을 결합합니다.",
        verdict: "순수 AI 생성 위주라면 DreamFace가 경제적이며, 상업용 스톡 음악·효과음·영상이 함께 필요하면 Artlist가 적합합니다.",
        ctaEyebrow: "자동 갱신 없이 가볍게 시작",
        ctaButton: "현재 크레딧 팩 보기"
      },
      heygen: {
        metaTitle: "DreamFace vs HeyGen: 가격, 연간 플랜 및 AI 아바타 비교 (2026)",
        metaDescription: "HeyGen 요금제와 DreamFace 크레딧 팩, AI 아바타, 영상 및 번역 워크플로를 비교합니다.",
        ogTitle: "DreamFace vs HeyGen: 어떤 AI 아바타 플랫폼이 적합할까요?",
        ogDescription: "가격, 디지털 트윈, 아바타, 음성 및 영상 번역 비교.",
        h1: "DreamFace vs HeyGen: 2026년 더 나은 AI 아바타 영상 플랫폼은?",
        summary: "DreamFace는 토킹 아바타와 이미지·영상·음성을 통합합니다. HeyGen은 디지털 트윈, 립싱크 번역 및 기업 교육에 특화되어 있습니다.",
        verdict: "구독 없이 멀티모달 제작과 아바타를 함께 쓰려면 DreamFace, 기업용 디지털 트윈과 다국어 로컬라이제이션은 HeyGen이 강합니다.",
        ctaEyebrow: "자동 갱신 없이 가볍게 시작",
        ctaButton: "현재 크레딧 팩 보기"
      }
    }
  },
  es: {
    hub: {
      pageTitle: "Comparativas de plataformas de video con IA",
      pageDescription: "Comparativas objetivas y con fuentes entre DreamFace y otras plataformas de creación de video con IA.",
      ogTitle: "Comparativas de plataformas de video con IA | DreamFace",
      ogDescription: "Compara plataformas de video con IA por precios, modelos, flujos de trabajo y casos de uso.",
      eyebrow: "Investigación de plataformas IA",
      title: "Comparativas de DreamFace frente a competidores",
      subtitle: "Comparativas orientadas a la compra basadas en precios públicos, capacidades documentadas y fuentes fechadas.",
      categoryLabel: "Video con IA y creación multimodal",
      readComparison: "Leer comparativa ->",
      cards: {
        higgsfield: {
          title: "DreamFace vs Higgsfield",
          description: "Compara paquetes de créditos únicos, planes mensuales y anuales, control cinematográfico, avatares y voz."
        },
        runway: {
          title: "DreamFace vs Runway",
          description: "Compara paquetes de créditos, planes, video IA, edición, VFX, avatares y alto volumen."
        },
        "kling-ai": {
          title: "DreamFace vs Kling AI",
          description: "Compara paquetes de créditos, controles nativos de Kling, audio nativo, avatares y flujos multimodelo."
        },
        pika: {
          title: "DreamFace vs Pika",
          description: "Compara paquetes de créditos, efectos de Pika, animación de fotogramas, avatares y marketing."
        },
        artlist: {
          title: "DreamFace vs Artlist",
          description: "Compara paquetes de créditos, AI Suite, banco de stock, licencias, avatares, voz y música."
        },
        heygen: {
          title: "DreamFace vs HeyGen",
          description: "Compara paquetes de créditos, gemelos digitales, avatares, clonación de voz y traducción de video."
        }
      }
    },
    chrome: {
      home: "Inicio",
      comparisons: "Comparativas",
      eyebrow: "Guía de compra independiente",
      updatedLabel: "Actualizado el 27 de octubre de 2026",
      pricesUsd: "Precios en USD",
      pricesUsdBeforeVat: "Precios en USD, sin impuestos",
      verdictLabel: "Veredicto",
      pricingAtAGlance: "Precios y planes de un vistazo",
      productOverview: "Resumen de productos",
      featureMatrix: "Matriz de comparación de funciones",
      purchaseComparison: "Comparación de compra",
      pricingBillingHeading: "Comparación de precios y facturación",
      useCaseMatrix: "Matriz de casos de uso",
      featureAnalysis: "Análisis función por función",
      faqHeading: "Preguntas frecuentes",
      ctaEyebrow: "Empieza sin compromiso recurrente",
      ctaButton: "Ver paquetes de créditos",
      sourcesHeading: "Fuentes y metodología",
      featureCol: "Función",
      scenarioCol: "Escenario",
      bestFitCol: "Mejor opción",
      reasonCol: "Motivo",
      planCol: "Plan",
      monthlyCol: "Mensual",
      annualCol: "Anual",
      creditsCol: "Créditos publicados",
      checkOfficialPricing: "Ver precios oficiales",
      seeDreamfacePricing: "Ver precios de DreamFace",
      dreamfaceCreditPacksHeading: "Paquetes de créditos únicos de DreamFace"
    },
    competitors: {
      higgsfield: {
        metaTitle: "DreamFace vs Higgsfield: Precios, Planes y Video IA (2026)",
        metaDescription: "Compara DreamFace y Higgsfield en precios, planes anuales, modelos, video IA, avatares, voz y control cinematográfico.",
        ogTitle: "DreamFace vs Higgsfield: ¿Qué plataforma de video IA elegir?",
        ogDescription: "Comparativa con fuentes sobre precios, modelos, video, avatares, audio y control cinematográfico.",
        h1: "DreamFace vs Higgsfield: ¿Qué generador de video IA es mejor en 2026?",
        summary: "DreamFace destaca por su creación multimodelo accesible en video, imagen, avatares hablantes y voz. Higgsfield se centra en dirección cinematográfica y personajes persistentes.",
        verdict: "DreamFace es más flexible sin renovación automática para multimodelo, avatares y voz. Higgsfield encaja mejor en Cinema Studio y Soul ID.",
        ctaEyebrow: "Empieza sin compromiso recurrente",
        ctaButton: "Ver paquetes de créditos"
      },
      runway: {
        metaTitle: "DreamFace vs Runway: Precios, Planes y Video IA (2026)",
        metaDescription: "Compara DreamFace y Runway en precios, créditos, modelos, video IA, edición, avatares y voz.",
        ogTitle: "DreamFace vs Runway: ¿Qué plataforma de video IA elegir?",
        ogDescription: "Comparativa con fuentes sobre precios, créditos, modelos, avatares, voz y edición.",
        h1: "DreamFace vs Runway: ¿Qué generador de video IA es mejor en 2026?",
        summary: "DreamFace ofrece creación multimodelo, avatares y voz sin suscripción obligatoria. Runway se enfoca en generación de video, edición y VFX.",
        verdict: "DreamFace es ideal para marketing multimodelo y avatares. Runway sobresale en edición de video, VFX y grandes cuotas mensuales.",
        ctaEyebrow: "Empieza sin compromiso recurrente",
        ctaButton: "Ver paquetes de créditos"
      },
      "kling-ai": {
        metaTitle: "DreamFace vs Kling AI: Precios, Planes y Video IA (2026)",
        metaDescription: "Compara DreamFace y Kling AI en precios, créditos, modelos de video, audio nativo y avatares.",
        ogTitle: "DreamFace vs Kling AI: ¿Qué plataforma de video IA elegir?",
        ogDescription: "Comparativa con fuentes sobre precios, créditos, modelos, audio nativo y avatares.",
        h1: "DreamFace vs Kling AI: ¿Qué generador de video IA es mejor en 2026?",
        summary: "DreamFace integra múltiples proveedores de modelos con avatares y voz. Kling AI se centra en su propia familia de modelos con audio nativo.",
        verdict: "DreamFace es la mejor opción todo-en-uno sin renovación automática. Kling AI es ideal para los controles nativos más recientes de Kling.",
        ctaEyebrow: "Empieza sin compromiso recurrente",
        ctaButton: "Ver paquetes de créditos"
      },
      pika: {
        metaTitle: "DreamFace vs Pika: Precios, Planes y Video IA (2026)",
        metaDescription: "Compara DreamFace y Pika en precios, créditos, efectos de video, avatares y voz.",
        ogTitle: "DreamFace vs Pika: ¿Qué plataforma de video IA elegir?",
        ogDescription: "Comparativa con fuentes sobre precios, créditos, efectos, avatares y marketing.",
        h1: "DreamFace vs Pika: ¿Qué generador de video IA es mejor en 2026?",
        summary: "DreamFace combina video, avatares hablantes, voz e imagen. Pika se enfoca en efectos sociales y transiciones entre fotogramas.",
        verdict: "DreamFace es más completo para flujos multimodales. Pika destaca en efectos creativos Pikaffects y Pikaframes.",
        ctaEyebrow: "Empieza sin compromiso recurrente",
        ctaButton: "Ver paquetes de créditos"
      },
      artlist: {
        metaTitle: "DreamFace vs Artlist: Precios, Planes y Video IA (2026)",
        metaDescription: "Compara DreamFace y Artlist en precios, créditos, herramientas IA, stock y licencias.",
        ogTitle: "DreamFace vs Artlist: ¿Qué suite creativa IA elegir?",
        ogDescription: "Comparativa con fuentes sobre precios, herramientas IA, biblioteca de stock y licencias.",
        h1: "DreamFace vs Artlist: ¿Qué suite creativa IA es mejor en 2026?",
        summary: "DreamFace es un espacio IA enfocado con paquetes de créditos únicos. Artlist combina IA con un gran catálogo licenciado de música y video.",
        verdict: "DreamFace es más económico para creación pura con IA. Artlist es mejor si necesitas música, SFX y metraje con licencia comercial.",
        ctaEyebrow: "Empieza sin compromiso recurrente",
        ctaButton: "Ver paquetes de créditos"
      },
      heygen: {
        metaTitle: "DreamFace vs HeyGen: Precios, Planes y Avatares IA (2026)",
        metaDescription: "Compara los precios de HeyGen con los paquetes de créditos de DreamFace, además de avatares IA, video y traducción.",
        ogTitle: "DreamFace vs HeyGen: ¿Qué plataforma de avatares IA elegir?",
        ogDescription: "Comparativa con fuentes sobre precios, gemelos digitales, avatares y traducción.",
        h1: "DreamFace vs HeyGen: ¿Qué plataforma de video con avatares IA es mejor en 2026?",
        summary: "DreamFace combina avatares hablantes con imagen, video y voz. HeyGen se especializa en gemelos digitales, traducción con sincronización labial y formación.",
        verdict: "DreamFace es más flexible para creación multimodal sin suscripción. HeyGen lidera en gemelos digitales y localización multilingüe.",
        ctaEyebrow: "Empieza sin compromiso recurrente",
        ctaButton: "Ver paquetes de créditos"
      }
    }
  },
  it: {
    hub: {
      pageTitle: "Confronto piattaforme video AI",
      pageDescription: "Confronti obiettivi e documentati tra DreamFace e altre piattaforme di creazione video AI.",
      ogTitle: "Confronto piattaforme video AI | DreamFace",
      ogDescription: "Confronta le piattaforme video AI per prezzi, modelli, flussi di lavoro e casi d'uso.",
      eyebrow: "Ricerca piattaforme AI",
      title: "Confronti DreamFace con i concorrenti",
      subtitle: "Confronti orientati all'acquisto basati su prezzi pubblici, funzionalità documentate e fonti datate.",
      categoryLabel: "Video AI e creazione multimodale",
      readComparison: "Leggi confronto ->",
      cards: {
        higgsfield: {
          title: "DreamFace vs Higgsfield",
          description: "Confronta pacchetti crediti una tantum, piani mensili/annuali, controlli cinema, avatar e voce."
        },
        runway: {
          title: "DreamFace vs Runway",
          description: "Confronta pacchetti crediti, piani, video AI, montaggio, VFX, avatar e alti volumi."
        },
        "kling-ai": {
          title: "DreamFace vs Kling AI",
          description: "Confronta pacchetti crediti, controlli nativi Kling, audio nativo, avatar e workflow multi-modello."
        },
        pika: {
          title: "DreamFace vs Pika",
          description: "Confronta pacchetti crediti, effetti Pika, animazione frame, avatar, voce e marketing."
        },
        artlist: {
          title: "DreamFace vs Artlist",
          description: "Confronta pacchetti crediti, AI Suite, media stock, licenze, avatar, voce e musica."
        },
        heygen: {
          title: "DreamFace vs HeyGen",
          description: "Confronta pacchetti crediti, gemelli digitali, avatar, clonazione vocale e traduzione video."
        }
      }
    },
    chrome: {
      home: "Home",
      comparisons: "Confronti",
      eyebrow: "Guida all'acquisto indipendente",
      updatedLabel: "Aggiornato il 27 ottobre 2026",
      pricesUsd: "Prezzi in USD",
      pricesUsdBeforeVat: "Prezzi in USD, IVA esclusa",
      verdictLabel: "Verdetto",
      pricingAtAGlance: "Prezzi e piani in sintesi",
      productOverview: "Panoramica dei prodotti",
      featureMatrix: "Matrice di confronto funzionalità",
      purchaseComparison: "Confronto acquisto",
      pricingBillingHeading: "Confronto prezzi e fatturazione",
      useCaseMatrix: "Matrice casi d'uso",
      featureAnalysis: "Analisi funzione per funzione",
      faqHeading: "Domande frequenti",
      ctaEyebrow: "Inizia senza vincoli ricorrenti",
      ctaButton: "Vedi pacchetti crediti",
      sourcesHeading: "Fonti e metodologia",
      featureCol: "Funzionalità",
      scenarioCol: "Scenario",
      bestFitCol: "Scelta migliore",
      reasonCol: "Motivo",
      planCol: "Piano",
      monthlyCol: "Mensile",
      annualCol: "Annuale",
      creditsCol: "Crediti pubblicati",
      checkOfficialPricing: "Verifica prezzi ufficiali",
      seeDreamfacePricing: "Vedi prezzi DreamFace",
      dreamfaceCreditPacksHeading: "Pacchetti crediti una tantum DreamFace"
    },
    competitors: {
      higgsfield: {
        metaTitle: "DreamFace vs Higgsfield: Prezzi, Piani e Video AI (2026)",
        metaDescription: "Confronta DreamFace e Higgsfield su prezzi, piani annuali, modelli, video AI, avatar e controlli cinema.",
        ogTitle: "DreamFace vs Higgsfield: Quale piattaforma video AI scegliere?",
        ogDescription: "Confronto con fonti su prezzi, modelli, video, avatar, audio e controlli cinematografici.",
        h1: "DreamFace vs Higgsfield: Quale generatore video AI è migliore nel 2026?",
        summary: "DreamFace punta sulla creazione multi-modello accessibile per video, immagini, avatar parlanti e voce. Higgsfield punta su regia cinematografica e coerenza dei personaggi.",
        verdict: "DreamFace è più flessibile senza rinnovo automatico per multi-modello, avatar e voce. Higgsfield è ideale per Cinema Studio e Soul ID.",
        ctaEyebrow: "Inizia senza vincoli ricorrenti",
        ctaButton: "Vedi pacchetti crediti"
      },
      runway: {
        metaTitle: "DreamFace vs Runway: Prezzi, Piani e Video AI (2026)",
        metaDescription: "Confronta DreamFace e Runway su prezzi, crediti, modelli, video AI, editing e avatar.",
        ogTitle: "DreamFace vs Runway: Quale piattaforma video AI scegliere?",
        ogDescription: "Confronto con fonti su prezzi, crediti, modelli, avatar, voce ed editing.",
        h1: "DreamFace vs Runway: Quale generatore video AI è migliore nel 2026?",
        summary: "DreamFace unisce creazione multi-modello, avatar e voce senza abbonamento. Runway è focalizzato su generazione video, montaggio e VFX.",
        verdict: "DreamFace è ideale per marketing multi-modello e avatar. Runway eccelle nel montaggio video, VFX e grandi volumi mensili.",
        ctaEyebrow: "Inizia senza vincoli ricorrenti",
        ctaButton: "Vedi pacchetti crediti"
      },
      "kling-ai": {
        metaTitle: "DreamFace vs Kling AI: Prezzi, Piani e Video AI (2026)",
        metaDescription: "Confronta DreamFace e Kling AI su prezzi, crediti, modelli video, audio nativo e avatar.",
        ogTitle: "DreamFace vs Kling AI: Quale piattaforma video AI scegliere?",
        ogDescription: "Confronto con fonti su prezzi, crediti, modelli, audio nativo e avatar.",
        h1: "DreamFace vs Kling AI: Quale generatore video AI è migliore nel 2026?",
        summary: "DreamFace riunisce più fornitori di modelli con avatar e voce. Kling AI si concentra sulla propria famiglia di modelli con audio nativo.",
        verdict: "DreamFace è la migliore soluzione all-in-one senza abbonamento. Kling AI è ideale per i controlli nativi Kling più recenti.",
        ctaEyebrow: "Inizia senza vincoli ricorrenti",
        ctaButton: "Vedi pacchetti crediti"
      },
      pika: {
        metaTitle: "DreamFace vs Pika: Prezzi, Piani e Video AI (2026)",
        metaDescription: "Confronta DreamFace e Pika su prezzi, crediti, effetti video, avatar e voce.",
        ogTitle: "DreamFace vs Pika: Quale piattaforma video AI scegliere?",
        ogDescription: "Confronto con fonti su prezzi, crediti, effetti, avatar e marketing.",
        h1: "DreamFace vs Pika: Quale generatore video AI è migliore nel 2026?",
        summary: "DreamFace integra video, avatar parlanti, voce e immagini. Pika si focalizza su effetti social e transizioni tra frame.",
        verdict: "DreamFace è più completo per flussi multimodali. Pika brilla negli effetti creativi Pikaffects e Pikaframes.",
        ctaEyebrow: "Inizia senza vincoli ricorrenti",
        ctaButton: "Vedi pacchetti crediti"
      },
      artlist: {
        metaTitle: "DreamFace vs Artlist: Prezzi, Piani e Video AI (2026)",
        metaDescription: "Confronta DreamFace e Artlist su prezzi, crediti, strumenti AI, stock e licenze.",
        ogTitle: "DreamFace vs Artlist: Quale suite creativa AI scegliere?",
        ogDescription: "Confronto con fonti su prezzi, strumenti AI, libreria stock e licenze.",
        h1: "DreamFace vs Artlist: Quale suite creativa AI è migliore nel 2026?",
        summary: "DreamFace è uno spazio AI dedicato con pacchetti crediti una tantum. Artlist unisce AI e un ampio catalogo con licenza di musica e video.",
        verdict: "DreamFace è più conveniente per creazione puramente AI. Artlist è migliore se servono musica, SFX e riprese con licenza commerciale.",
        ctaEyebrow: "Inizia senza vincoli ricorrenti",
        ctaButton: "Vedi pacchetti crediti"
      },
      heygen: {
        metaTitle: "DreamFace vs HeyGen: Prezzi, Piani e Avatar AI (2026)",
        metaDescription: "Confronta i prezzi HeyGen con i pacchetti crediti DreamFace, oltre ad avatar AI, video e traduzione.",
        ogTitle: "DreamFace vs HeyGen: Quale piattaforma di avatar AI scegliere?",
        ogDescription: "Confronto con fonti su prezzi, gemelli digitali, avatar e traduzione.",
        h1: "DreamFace vs HeyGen: Quale piattaforma video con avatar AI è migliore nel 2026?",
        summary: "DreamFace combina avatar parlanti con immagini, video e voce. HeyGen è specializzato in gemelli digitali, traduzione lip-sync e formazione aziendale.",
        verdict: "DreamFace è più flessibile per creazione multimodale senza abbonamento. HeyGen guida nei gemelli digitali e nella localizzazione multilingua.",
        ctaEyebrow: "Inizia senza vincoli ricorrenti",
        ctaButton: "Vedi pacchetti crediti"
      }
    }
  },
  ar: {
    hub: {
      pageTitle: "مقارنات منصات الفيديو بالذكاء الاصطناعي",
      pageDescription: "مقارنات موضوعية وموثقة بالمصادر بين DreamFace ومنصات إنشاء الفيديو بالذكاء الاصطناعي الأخرى.",
      ogTitle: "مقارنات منصات الفيديو بالذكاء الاصطناعي | DreamFace",
      ogDescription: "قارن بين منصات الفيديو بالذكاء الاصطناعي من حيث الأسعار والنماذج وسير العمل وحالات الاستخدام.",
      eyebrow: "أبحاث منصات الذكاء الاصطناعي",
      title: "مقارنات DreamFace مع المنافسين",
      subtitle: "مقارنات موجهة لاتخاذ قرار الشراء تعتمد على الأسعار المعلنة والقدرات الموثقة ومصادر مؤرخة.",
      categoryLabel: "الفيديو بالذكاء الاصطناعي والإبداع متعدد الوسائط",
      readComparison: "اقرأ المقارنة <-",
      cards: {
        higgsfield: {
          title: "DreamFace مقابل Higgsfield",
          description: "قارن باقات الرصيد لمرة واحدة، الخطط الشهرية والسنوية، التحكم السينمائي، الأفاتار، الصوت والتسويق."
        },
        runway: {
          title: "DreamFace مقابل Runway",
          description: "قارن باقات الرصيد، الخطط، الفيديو بالذكاء الاصطناعي، المونتاج، المؤثرات، الأفاتار والإنتاج المكثف."
        },
        "kling-ai": {
          title: "DreamFace مقابل Kling AI",
          description: "قارن باقات الرصيد، أدوات Kling الأصلية، الصوت الأصلي، الأفاتار وسير العمل متعدد النماذج."
        },
        pika: {
          title: "DreamFace مقابل Pika",
          description: "قارن باقات الرصيد، مؤثرات Pika، تحريك الإطارات، الأفاتار، الصوت والتسويق."
        },
        artlist: {
          title: "DreamFace مقابل Artlist",
          description: "قارن باقات الرصيد، AI Suite، مكتبة الوسائط المرخصة، الأفاتار، الصوت والموسيقى."
        },
        heygen: {
          title: "DreamFace مقابل HeyGen",
          description: "قارن باقات الرصيد، التوائم الرقمية، الأفاتار، استنساخ الصوت وترجمة الفيديو."
        }
      }
    },
    chrome: {
      home: "الرئيسية",
      comparisons: "المقارنات",
      eyebrow: "دليل شراء مستقل",
      updatedLabel: "تم التحديث في 27 أكتوبر 2026",
      pricesUsd: "الأسعار بالدولار الأمريكي (USD)",
      pricesUsdBeforeVat: "الأسعار بالدولار الأمريكي قبل الضريبة",
      verdictLabel: "الخلاصة",
      pricingAtAGlance: "الأسعار والخطط في لمحة",
      productOverview: "نظرة عامة على المنتجين",
      featureMatrix: "جدول مقارنة الميزات",
      purchaseComparison: "مقارنة الشراء",
      pricingBillingHeading: "مقارنة الأسعار والفوترة",
      useCaseMatrix: "جدول حالات الاستخدام",
      featureAnalysis: "تحليل تفصيلي لكل ميزة",
      faqHeading: "الأسئلة الشائعة",
      ctaEyebrow: "ابدأ بمرونة دون اشتراك متكرر",
      ctaButton: "عرض باقات الرصيد الحالية",
      sourcesHeading: "المصادر والمنهجية",
      featureCol: "الميزة",
      scenarioCol: "السيناريو",
      bestFitCol: "الأنسب",
      reasonCol: "السبب",
      planCol: "الخطة",
      monthlyCol: "شهريًا",
      annualCol: "سنويًا",
      creditsCol: "الرصيد المعلن",
      checkOfficialPricing: "تحقق من السعر الرسمي",
      seeDreamfacePricing: "عرض أسعار DreamFace",
      dreamfaceCreditPacksHeading: "باقات رصيد DreamFace لمرة واحدة"
    },
    competitors: {
      higgsfield: {
        metaTitle: "DreamFace مقابل Higgsfield: الأسعار والخطط وفيديو الذكاء الاصطناعي (2026)",
        metaDescription: "قارن بين DreamFace وHiggsfield في الأسعار والخطط السنوية والنماذج والفيديو والأفاتار والتحكم السينمائي.",
        ogTitle: "DreamFace مقابل Higgsfield: أي منصة فيديو بالذكاء الاصطناعي تناسبك؟",
        ogDescription: "مقارنة موثقة للأسعار والنماذج والفيديو والأفاتار والصوت والتحكم السينمائي.",
        h1: "DreamFace مقابل Higgsfield: أي مولّد فيديو بالذكاء الاصطناعي أفضل في 2026؟",
        summary: "يركز DreamFace على الإبداع متعدد النماذج بسهولة عبر الفيديو والصور والأفاتار الناطق والصوت. بينما يركز Higgsfield على الإخراج السينمائي وثبات الشخصيات.",
        verdict: "DreamFace أكثر مرونة دون تجديد تلقائي للنماذج المتعددة والأفاتار والصوت. وHiggsfield أنسب لـ Cinema Studio وSoul ID.",
        ctaEyebrow: "ابدأ بمرونة دون اشتراك متكرر",
        ctaButton: "عرض باقات الرصيد الحالية"
      },
      runway: {
        metaTitle: "DreamFace مقابل Runway: الأسعار والخطط وفيديو الذكاء الاصطناعي (2026)",
        metaDescription: "قارن بين DreamFace وRunway في الأسعار والرصيد والنماذج والفيديو والمونتاج والأفاتار.",
        ogTitle: "DreamFace مقابل Runway: أي منصة فيديو بالذكاء الاصطناعي تناسبك؟",
        ogDescription: "مقارنة موثقة للأسعار والرصيد والنماذج والأفاتار والصوت والمونتاج.",
        h1: "DreamFace مقابل Runway: أي مولّد فيديو بالذكاء الاصطناعي أفضل في 2026؟",
        summary: "يجمع DreamFace بين الإبداع متعدد النماذج والأفاتار والصوت دون اشتراك إلزامي. ويركز Runway على توليد الفيديو والمونتاج والمؤثرات البصرية.",
        verdict: "DreamFace أنسب للتسويق متعدد النماذج والأفاتار. وRunway أقوى في المونتاج والمؤثرات وحصص الإنتاج الكبيرة.",
        ctaEyebrow: "ابدأ بمرونة دون اشتراك متكرر",
        ctaButton: "عرض باقات الرصيد الحالية"
      },
      "kling-ai": {
        metaTitle: "DreamFace مقابل Kling AI: الأسعار والخطط وفيديو الذكاء الاصطناعي (2026)",
        metaDescription: "قارن بين DreamFace وKling AI في الأسعار والرصيد ونماذج الفيديو والصوت الأصلي والأفاتار.",
        ogTitle: "DreamFace مقابل Kling AI: أي منصة فيديو بالذكاء الاصطناعي تناسبك؟",
        ogDescription: "مقارنة موثقة للأسعار والرصيد والنماذج والصوت الأصلي والأفاتار.",
        h1: "DreamFace مقابل Kling AI: أي مولّد فيديو بالذكاء الاصطناعي أفضل في 2026؟",
        summary: "يجمع DreamFace عدة مزودي نماذج مع الأفاتار والصوت والصور. ويركز Kling AI على عائلة نماذجه الخاصة مع الصوت الأصلي وتعدد اللقطات.",
        verdict: "DreamFace هو الخيار الشامل الأفضل دون تجديد تلقائي. وKling AI مثالي للوصول المباشر لأحدث أدوات Kling.",
        ctaEyebrow: "ابدأ بمرونة دون اشتراك متكرر",
        ctaButton: "عرض باقات الرصيد الحالية"
      },
      pika: {
        metaTitle: "DreamFace مقابل Pika: الأسعار والخطط وفيديو الذكاء الاصطناعي (2026)",
        metaDescription: "قارن بين DreamFace وPika في الأسعار والرصيد ومؤثرات الفيديو والأفاتار والصوت.",
        ogTitle: "DreamFace مقابل Pika: أي منصة فيديو بالذكاء الاصطناعي تناسبك؟",
        ogDescription: "مقارنة موثقة للأسعار والرصيد والمؤثرات والأفاتار والتسويق.",
        h1: "DreamFace مقابل Pika: أي مولّد فيديو بالذكاء الاصطناعي أفضل في 2026؟",
        summary: "يدمج DreamFace الفيديو مع الأفاتار الناطق والصوت والصور. ويركز Pika على مؤثرات الفيديو الاجتماعية والانتقال بين الإطارات.",
        verdict: "DreamFace أشمل لسير العمل متعدد الوسائط. ويتفوق Pika في المؤثرات الإبداعية مثل Pikaffects وPikaframes.",
        ctaEyebrow: "ابدأ بمرونة دون اشتراك متكرر",
        ctaButton: "عرض باقات الرصيد الحالية"
      },
      artlist: {
        metaTitle: "DreamFace مقابل Artlist: الأسعار والخطط وفيديو الذكاء الاصطناعي (2026)",
        metaDescription: "قارن بين DreamFace وArtlist في الأسعار والرصيد وأدوات الذكاء الاصطناعي والوسائط المرخصة.",
        ogTitle: "DreamFace مقابل Artlist: أي حزمة إبداع بالذكاء الاصطناعي تناسبك؟",
        ogDescription: "مقارنة موثقة للأسعار وأدوات الذكاء الاصطناعي ومكتبة الوسائط والتراخيص.",
        h1: "DreamFace مقابل Artlist: أي حزمة إبداع بالذكاء الاصطناعي أفضل في 2026؟",
        summary: "DreamFace مساحة عمل مركزة للذكاء الاصطناعي بباقات رصيد لمرة واحدة. ويجمع Artlist بين أدوات الذكاء الاصطناعي ومكتبة ضخمة مرخصة للموسيقى والفيديو.",
        verdict: "DreamFace أوفر للإنتاج المعتمد على الذكاء الاصطناعي فقط. وArtlist أنسب للفرق التي تحتاج وسائط مرخصة تجاريًا.",
        ctaEyebrow: "ابدأ بمرونة دون اشتراك متكرر",
        ctaButton: "عرض باقات الرصيد الحالية"
      },
      heygen: {
        metaTitle: "DreamFace مقابل HeyGen: الأسعار والخطط وأفاتار الذكاء الاصطناعي (2026)",
        metaDescription: "قارن أسعار HeyGen مع باقات رصيد DreamFace، بالإضافة إلى أفاتار الذكاء الاصطناعي والفيديو والترجمة.",
        ogTitle: "DreamFace مقابل HeyGen: أي منصة أفاتار بالذكاء الاصطناعي تناسبك؟",
        ogDescription: "مقارنة موثقة للأسعار والتوائم الرقمية والأفاتار والصوت وترجمة الفيديو.",
        h1: "DreamFace مقابل HeyGen: أي منصة فيديو أفاتار بالذكاء الاصطناعي أفضل في 2026؟",
        summary: "يجمع DreamFace بين الأفاتار الناطق والصور والفيديو والصوت. ويتخصص HeyGen في التوائم الرقمية والترجمة المتزامنة مع الشفاه والتدريب المؤسسي.",
        verdict: "DreamFace أكثر مرونة للإبداع متعدد الوسائط دون اشتراك. ويتصدر HeyGen في التوائم الرقمية والترجمة متعددة اللغات.",
        ctaEyebrow: "ابدأ بمرونة دون اشتراك متكرر",
        ctaButton: "عرض باقات الرصيد الحالية"
      }
    }
  }
};

export function getCompareCopy(rawLocale?: string | null) {
  const locale = resolveCompareLocale(rawLocale);
  return {
    locale,
    dir: getCompareDir(locale),
    copy: COMPARE_COPY[locale]
  };
}
