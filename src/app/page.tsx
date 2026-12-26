import Link from "next/link";
import "../components/obsidian-home.css";
import { HomeFaqAccordion } from "../components/home-faq-accordion";
import { HomeGalleryGrid } from "../components/home-gallery-grid";
import { headers } from "next/headers";
import { getTranslations } from "next-intl/server";
import { HomeHeroCarousel } from "../components/home-hero-carousel";
import { HomeStudioShowcase } from "../components/home-studio-showcase";
import { homeStudioShowcaseCopy } from "../components/home-studio-showcase-i18n";
import { ObsidianHomeEffects } from "../components/obsidian-home-effects";
import { ViewportVideo } from "../components/viewport-video";
import { PageAnalytics } from "../components/page-analytics";
import { SiteFooter } from "../components/site-footer";
import { TopNav } from "../components/top-nav";
import { defaultLocale, isLocale } from "../i18n/routing";
import { CREDIT_PACKS, formatUsd } from "../lib/billing";
import { mapGalleryRow } from "../lib/gallery";
import { fetchHealthyHomeGalleryItems } from "../lib/home-gallery-server";
import { siteUrl } from "../lib/site-url";
import { LandingAssistantPreview } from "../components/landing-assistant-preview";

const homeFaqKeys = [
  "whatIsDreamFace",
  "videoGenerators",
  "bestVideoGenerator",
  "availableTools",
  "textImageSupport",
  "videoSupport",
  "videoInputs",
  "referenceImage",
  "videoOfMyself",
  "socialMedia",
  "models",
  "videoTiming",
  "noEditing",
  "costBeforeCreate",
  "freeTrial",
  "failedTask",
  "promptGallery",
  "audioSupport",
  "replaceProduction",
  "securityEthics",
  "commercialUse"
];

export default async function HomePage() {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  const locale = isLocale(requestLocale) ? requestLocale : defaultLocale;
  const t = await getTranslations({ locale });
  const galleryItems = await fetchHealthyHomeGalleryItems()
    .then((rows) => rows.map(mapGalleryRow))
    .catch(() => []);
  const priceHref = locale === defaultLocale ? "/price" : `/${locale}/price`;
  const trialPlan = {
    name: t("home.pricing.trial.name"),
    price: t("home.pricing.trial.price"),
    note: t("home.pricing.trial.note"),
    credits: t("home.pricing.trial.credits"),
    href: "/studio?mode=image&workflow=text-to-image"
  };
  const paidPlans = CREDIT_PACKS.map((pack) => ({
    id: pack.id,
    recommended: pack.id === "creator",
    name: t(`pricing.creditPack.${pack.id === "pro-topup" ? "proTopup" : pack.id}.name`),
    price: formatUsd(pack.amountCents),
    note:
      pack.id === "creator"
        ? t("creditShop.recommended")
        : pack.id === "pro-topup"
          ? t("home.pricing.bestValue")
          : t("home.pricing.topUpWhenNeeded"),
    credits: `${pack.credits.toLocaleString()} ${t("pricing.credits")} - ${t(`pricing.creditPack.${pack.id === "pro-topup" ? "proTopup" : pack.id}.idealFor`)}`,
    href: priceHref
  }));
  const faqs = homeFaqKeys.map((key) => ({
    q: t(`home.faq.${key}.question`),
    a: t(`home.faq.${key}.answer`)
  }));
  const marqueeLabels = [
    t("nav.textToImage"),
    t("nav.textToVideo"),
    t("nav.imageToVideo"),
    t("nav.imageEnhance"),
    t("nav.backgroundRemove"),
    t("nav.textToAudio"),
    t("home.platform.card.productAds"),
    t("home.platform.card.ugcAds")
  ];
  const platformCards = [
    {
      title: t("home.platform.card.textToVideo"),
      href: "/studio?mode=video&workflow=text-to-video",
      accent: "text-[var(--ob-accent-gold)] bg-[#e9c46a]/18 border-[#e9c46a]/40"
    },
    {
      title: t("home.platform.card.photoToVideo"),
      href: "/studio?mode=video&workflow=image-to-video",
      accent: "text-[var(--ob-accent-teal)] bg-[#2a9d8f]/18 border-[#2a9d8f]/40"
    },
    {
      title: t("home.platform.card.productAds"),
      href: "/studio?mode=image&workflow=text-to-image",
      accent: "text-[var(--ob-accent-sand)] bg-[#f4a261]/18 border-[#f4a261]/40"
    },
    {
      title: t("home.platform.card.ugcAds"),
      href: "/studio?mode=video&workflow=text-to-video",
      accent: "text-[var(--ob-accent-peach)] bg-[#e76f51]/18 border-[#e76f51]/40"
    },
    {
      title: t("home.platform.card.aiModels"),
      href: "/studio?view=home",
      accent: "text-[var(--ob-fg)] bg-[var(--ob-surface)] border-[var(--ob-line)]"
    }
  ];
  const baseUrl = siteUrl();
  const homeStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: `${baseUrl}/`,
        name: "DreamFace",
        alternateName: ["DreamFace AI", "dreamface.io"]
      },
      {
        "@type": "Organization",
        "@id": `${baseUrl}/#organization`,
        name: "DreamFace",
        legalName: "Dreamface LTD",
        alternateName: "DreamFace AI",
        url: `${baseUrl}/`,
        email: "support@dreamface.io",
        address: {
          "@type": "PostalAddress",
          streetAddress: "82A James Carter Road",
          addressLocality: "Mildenhall",
          postalCode: "IP28 7DE",
          addressCountry: "GB"
        },
        logo: {
          "@type": "ImageObject",
          url: `${baseUrl}/icons/icon-512x512.png`,
          contentUrl: `${baseUrl}/icons/icon-512x512.png`,
          width: 512,
          height: 512
        },
        sameAs: [
          "https://www.youtube.com/@DreamfaceLTD",
          "https://www.instagram.com/dreamface_ltd/",
          "https://www.facebook.com/profile.php?id=61598275911660",
          "https://www.linkedin.com/company/dreamface/",
          "https://github.com/DreamFace-ai"
        ]
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${baseUrl}/#software`,
        name: "DreamFace AI Creative Studio",
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Web",
        url: `${baseUrl}/studio`,
        publisher: { "@id": `${baseUrl}/#organization` },
        description:
          "All-in-one pay-as-you-go AI creative studio for video, image, talking avatar, and voice generation across Meta Muse Video 2, Meta Muse Image 2, Happy Wan, Seedance 2.5 Flash, Kling, and HeyGen. One-time credit packs with no subscription.",
        featureList: [
          "Meta Muse Image 2 — photorealistic & typography image generation and 10-reference editing (3 credits/image)",
          "Meta Muse Video 2 — 4–30s 720p AI video with native audio across text, image, and reference workflows",
          "Happy Wan — 45s multimodal AI video with first/last frame control and up to 70 references",
          "Seed Audio 1.5 — 30-language AI video translation with voice cloning and lip sync",
          "Pet Sing & Dance — one-click pet scene swap and singing/dancing short videos",
          "Pay-as-you-go one-time credit packs — no subscription, non-expiring purchased credits, automatic refund on failed generations"
        ],
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "USD",
          lowPrice: (CREDIT_PACKS[0].amountCents / 100).toFixed(2),
          highPrice: (CREDIT_PACKS[CREDIT_PACKS.length - 1].amountCents / 100).toFixed(2),
          offerCount: CREDIT_PACKS.length
        }
      },
      {
        "@type": "FAQPage",
        "@id": `${baseUrl}/${locale}#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a
          }
        }))
      }
    ]
  };

  const isZhCn = locale === "zh-CN";
  const isZhTw = locale === "zh-TW";
  const localePrefix = locale === defaultLocale ? "" : `/${locale}`;
  const modelLabLogos = [
    { name: "Meta", logo: "/model-logos/meta.webp", href: "/studio?mode=image&workflow=text-to-image&provider=muse-image-2", filled: true },
    { name: "OpenAI", logo: "/model-logos/openai.webp", href: "/studio?mode=image&workflow=text-to-image&provider=chatgpt-image", filled: false },
    { name: "Google", logo: "/model-logos/google.webp", href: "/studio?mode=image&workflow=text-to-image&provider=nano-banana-image", filled: false },
    { name: "ByteDance", logo: "/model-logos/bytedance.webp", href: "/studio?mode=video&workflow=text-to-video&provider=seedance-2.5-flash-video", filled: false },
    { name: "Alibaba", logo: "/model-logos/alibaba.webp", href: "/studio?mode=video&workflow=text-to-video&provider=happy-wan-video", filled: false },
    { name: "Kling", logo: "/model-logos/kling.webp", href: "/studio?mode=video&workflow=text-to-video&provider=kling-video", filled: false },
    { name: "xAI", logo: "/model-logos/xai.webp", href: "/studio?mode=video&workflow=text-to-video&provider=grok-video", filled: false },
    { name: "HeyGen", logo: "/model-logos/heygen.webp", href: "/studio?mode=video&workflow=text-to-video&provider=heygen-video", filled: false },
    { name: "ElevenLabs", logo: "/model-logos/elevenlabs.webp", href: "/studio?mode=audio&workflow=text-to-audio&provider=elevenlabs-tts", filled: false }
  ];
  const launchSpotlights = [
    {
      id: "muse-image-2",
      badge: isZhCn ? "NEW · 3 积分/张" : isZhTw ? "NEW · 3 積分/張" : "NEW · 3 cr / image",
      title: "Meta Muse Image 2",
      description: isZhCn
        ? "精准文字排版、写实摄影与最多 10 张参考图融合编辑，11 种比例自由切换。"
        : isZhTw
          ? "精準文字排版、寫實攝影與最多 10 張參考圖融合編輯，11 種比例自由切換。"
          : "Crisp typography, editorial photography & up to 10-image reference editing across 11 ratios.",
      href: `${localePrefix}/image/muse-image-2`,
      studioHref: "/studio?mode=image&workflow=text-to-image&provider=muse-image-2",
      logo: "/model-logos/meta.webp",
      logoFilled: true,
      accent: "border-[#e9c46a]/55 bg-[#e9c46a]/18 text-[var(--ob-accent-gold)]"
    },
    {
      id: "muse-video-2",
      badge: isZhCn ? "限时 5 折 · 原生音频" : isZhTw ? "限時 5 折 · 原生音訊" : "50% OFF · Native Audio",
      title: "Meta Muse Video 2",
      description: isZhCn
        ? "支持文生视频、图生视频与参考图生视频，4–30 秒 720p 原生声画同步输出。"
        : isZhTw
          ? "支援文生影片、圖生影片與參考圖生影片，4–30 秒 720p 原生聲畫同步輸出。"
          : "4–30s 720p video with synchronized native audio across text, image, and multi-ref workflows.",
      href: `${localePrefix}/video/muse-video-2`,
      studioHref: "/studio?mode=video&workflow=text-to-video&provider=muse-video-2",
      logo: "/model-logos/meta.webp",
      logoFilled: true,
      accent: "border-[#2a9d8f]/45 bg-[#2a9d8f]/14 text-[var(--ob-accent-teal)]"
    },
    {
      id: "pet-sing-dance",
      badge: isZhCn ? "热门应用 · 一键出片" : isZhTw ? "熱門應用 · 一鍵出片" : "Popular App · 1-Click",
      title: isZhCn ? "宠物唱跳视频" : isZhTw ? "寵物唱跳影片" : "Pet Sing & Dance",
      description: isZhCn
        ? "上传宠物照片即可一键换场景并生成对口型唱跳短视频，支持 Muse 2 高清换景。"
        : isZhTw
          ? "上傳寵物照片即可一鍵換場景並生成對口型唱跳短影片，支援 Muse 2 高清換景。"
          : "Turn any pet photo into a singing or dancing clip with Muse Image 2 scene-swapping built in.",
      href: "/studio?view=apps&app=pet-sing-dance",
      studioHref: "/studio?view=apps&app=pet-sing-dance",
      logo: "/model-logos/bytedance.webp",
      logoFilled: false,
      accent: "border-[#f4a261]/50 bg-[#f4a261]/16 text-[var(--ob-accent-sand)]"
    }
  ];
  const seedAudioStats: Array<[string, string]> = [
    ["30", t("home.seedAudio.statLanguages")],
    ["4s–6m", t("home.seedAudio.statDuration")],
    [isZhCn ? "4 个文件" : isZhTw ? "4 個檔案" : "4 files", t("home.seedAudio.statOutputs")],
    [isZhCn ? "0 提示词" : isZhTw ? "0 提示詞" : "0 prompts", t("home.seedAudio.statZeroPrompts")]
  ];

  return (
    <main className="obsidian-home relative pb-16">
      <div className="ob-grain" aria-hidden="true" />
      <link rel="preload" as="image" href="/images/home-hero-poster.webp" type="image/webp" fetchPriority="high" />
      <PageAnalytics eventName="home_view" />
      <ObsidianHomeEffects />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData).replace(/</g, "\\u003c") }}
      />
      <div className="relative mx-auto max-w-[1440px] px-3 pt-3 sm:px-5 sm:pt-4 md:px-8 md:pt-5">
        <TopNav theme="obsidian" />

        <HomeHeroCarousel />

        <div className="ob-marquee-wrap mt-6 py-3 md:mt-14 md:py-4" dir="ltr" aria-hidden="true">
          <div className="ob-marquee-track text-xs font-bold tracking-[0.06em] text-[var(--ob-mute)] uppercase sm:text-base">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center">
                {marqueeLabels.map((label) => (
                  <span key={`${dup}-${label}`} className="flex items-center whitespace-nowrap px-4 sm:px-7">
                    <span>{label}</span>
                    <span className="ml-8 inline-block h-1.5 w-1.5 rounded-full bg-[#e9c46a] sm:ml-14 sm:h-2 sm:w-2" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="mt-6 md:mt-10" aria-label={isZhCn ? "接入模型与热门新品" : isZhTw ? "接入模型與熱門新品" : "Integrated AI Labs and Featured Releases"}>
          <div className="ob-card flex flex-col gap-3.5 px-4 py-4 sm:px-6 sm:py-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#2a9d8f]" aria-hidden="true" />
                <span className="text-xs font-extrabold tracking-[0.06em] text-[var(--ob-fg)]">
                  {isZhCn ? "一站式直连全球一线模型" : isZhTw ? "一站式直連全球一線模型" : "Powered by Leading AI Labs"}
                </span>
              </div>
              <span className="rounded-full border border-[var(--ob-line)] bg-[var(--ob-surface)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--ob-mute)]">
                {isZhCn ? "9 大实验室 · 25+ 模型" : isZhTw ? "9 大實驗室 · 25+ 模型" : "9 AI Labs · 25+ Models"}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9">
              {modelLabLogos.map((lab) => (
                <Link
                  key={lab.name}
                  href={lab.href}
                  className="group flex items-center gap-2 rounded-xl border border-[var(--ob-line)] bg-[var(--ob-surface)]/70 px-2.5 py-2 transition duration-200 hover:-translate-y-0.5 hover:border-[#e9c46a] hover:bg-[var(--ob-card)]"
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center overflow-hidden rounded-lg bg-white shadow-[0_1px_2px_rgba(15,28,34,0.1)] ring-1 ring-black/8">
                    <img
                      src={lab.logo}
                      alt=""
                      width={24}
                      height={24}
                      loading="lazy"
                      decoding="async"
                      className={lab.filled ? "h-5 w-5 rounded-[4px] object-contain" : "h-6 w-6 object-contain"}
                    />
                  </span>
                  <span className="truncate text-xs font-bold tracking-[-0.01em] text-[var(--ob-fg)] transition-colors group-hover:text-[var(--ob-accent-gold)]">
                    {lab.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-3.5 grid gap-3.5 md:grid-cols-3">
            {launchSpotlights.map((item) => (
              <article key={item.id} className="ob-card ob-card-lift flex flex-col justify-between p-4 sm:p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${item.accent}`}>
                      {item.badge}
                    </span>
                    <span className="grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-xl bg-white shadow-[0_2px_6px_rgba(15,28,34,0.08)] ring-1 ring-black/8">
                      <img
                        src={item.logo}
                        alt=""
                        width={26}
                        height={26}
                        loading="lazy"
                        decoding="async"
                        className={item.logoFilled ? "h-6 w-6 rounded-[5px] object-contain" : "h-7 w-7 object-contain"}
                      />
                    </span>
                  </div>
                  <h2 className="mt-3 text-lg font-black tracking-tight text-[var(--ob-fg)]">{item.title}</h2>
                  <p className="mt-1.5 text-xs leading-5 text-[var(--ob-mute)] sm:text-sm sm:leading-6">{item.description}</p>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <Link
                    href={item.studioHref}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#e9c46a] px-4 py-2 text-xs font-black text-[#0f1c22] transition hover:bg-[#edd086]"
                  >
                    {isZhCn ? "立即体验" : isZhTw ? "立即體驗" : "Try in Studio"}
                    <span aria-hidden="true">→</span>
                  </Link>
                  {item.href !== item.studioHref ? (
                    <Link
                      href={item.href}
                      className="inline-flex items-center justify-center gap-1 rounded-full border border-[var(--ob-line)] bg-[var(--ob-surface)] px-3.5 py-2 text-xs font-bold text-[var(--ob-fg)] transition hover:border-[#e9c46a]"
                    >
                      {isZhCn ? "查看详情" : isZhTw ? "查看詳情" : "Learn more"}
                    </Link>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>

        <HomeStudioShowcase locale={locale} copy={homeStudioShowcaseCopy(locale)} />

        <section className="ob-section-divider mt-10 pt-10 md:mt-20 md:pt-20" aria-labelledby="home-seed-audio-title">
          <div
            style={{ background: "var(--ob-seed-bg)" }}
            className="ob-card relative overflow-hidden rounded-[1.6rem] border-[rgba(233,196,106,0.28)] p-5 text-[#faf3e1] shadow-[var(--ob-shadow)] sm:rounded-[2rem] sm:p-9 lg:p-11"
          >
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(231,111,81,0.34),transparent_70%)] blur-2xl" />
            <div className="relative grid items-center gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#e9c46a]/45 bg-[#e9c46a]/18 px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-[#e9c46a] sm:px-3.5 sm:text-[11px]">
                  {t("home.seedAudio.badge")}
                </span>
                <h2 id="home-seed-audio-title" className="mt-3.5 text-2xl font-black leading-tight tracking-[-0.04em] text-[#faf3e1] sm:mt-4 sm:text-4xl md:text-5xl">
                  {t("home.seedAudio.title")}
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#faf3e1]/86 sm:mt-4 sm:text-base sm:leading-7">
                  {t("home.seedAudio.description")}
                </p>
                <div className="mt-5 grid gap-2.5 sm:mt-6 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                  <Link
                    href="/studio?view=apps&app=video-translation"
                    data-growth-cta="home-seed-audio-translator"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#e9c46a] px-6 py-3 text-sm font-black text-[#0f1c22] shadow-[0_14px_30px_rgba(233,196,106,0.28)] transition hover:-translate-y-0.5 hover:bg-[#edd086] sm:w-auto sm:py-3.5 sm:text-base"
                  >
                    {t("home.seedAudio.ctaTry")}
                    <span aria-hidden="true">→</span>
                  </Link>
                  <Link
                    href={locale === defaultLocale ? "/video/seed-audio-1-5" : `/${locale}/video/seed-audio-1-5`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[rgba(250,243,225,0.32)] bg-[#0f1c22]/38 px-5 py-3 text-sm font-bold text-[#faf3e1] transition hover:border-[#e9c46a] hover:bg-[#0f1c22]/60 sm:w-auto sm:py-3.5 sm:text-base"
                  >
                    {t("home.seedAudio.ctaExplore")}
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                {seedAudioStats.map(([stat, desc]) => (
                  <div key={stat} className="rounded-2xl border border-[rgba(250,243,225,0.16)] bg-[#0f1c22]/38 p-3.5 backdrop-blur sm:p-4">
                    <strong className="ob-grad-light block text-xl font-black tracking-tight sm:text-3xl">{stat}</strong>
                    <span className="mt-1 block text-[11px] leading-4 text-[#cadee7] sm:text-xs sm:leading-5">{desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {galleryItems.length ? (
          <section className="ob-section-divider mt-10 pt-10 md:mt-24 md:pt-24">
            <div className="mb-6 flex flex-col gap-3.5 sm:mb-8 sm:flex-row sm:items-end sm:justify-between md:mb-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--ob-accent-gold)]">{t("home.gallery.eyebrow")}</p>
                <h2 className="mt-2.5 text-2xl font-black tracking-tight text-[var(--ob-fg)] sm:mt-3 sm:text-4xl md:text-5xl">
                  {t("home.gallery.title")}
                </h2>
                <p className="mt-2.5 max-w-2xl text-sm leading-6 text-[var(--ob-mute)] sm:mt-3 sm:text-base sm:leading-7">
                  {t("home.gallery.description")}
                </p>
              </div>
              <Link
                href="/gallery"
                className="inline-flex w-full shrink-0 items-center justify-center rounded-full bg-[#e9c46a] px-6 py-3 text-sm font-black tracking-[-0.02em] text-[#0f1c22] shadow-[0_14px_30px_rgba(233,196,106,0.24)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#edd086] sm:w-auto"
              >
                {t("home.gallery.cta")} <span className="ml-2">-&gt;</span>
              </Link>
            </div>

            <HomeGalleryGrid items={galleryItems} maxVisible={8} />
          </section>
        ) : null}

        <section id="platform" className="ob-section-divider mt-10 pt-10 md:mt-24 md:pt-24">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="text-[clamp(1.95rem,8.4vw,3.6rem)] font-black leading-[1.05] tracking-[-0.04em] text-[var(--ob-fg)] md:text-[clamp(2.9rem,5.2vw,5.4rem)] md:leading-[1.02] md:tracking-[-0.045em]">
              {t("home.platform.titleLine1")}
              <span className="ob-grad block">{t("home.platform.titleLine2")}</span>
            </h2>
            <p className="mx-auto mt-3.5 max-w-3xl text-sm font-medium leading-6 text-[var(--ob-mute)] sm:mt-5 sm:text-lg sm:leading-7 md:mt-7 md:text-xl md:leading-8">
              {t("home.platform.description")}
            </p>
          </div>

          <div
            data-ob-stack-grid
            className="mx-auto mt-7 grid max-w-[1260px] grid-cols-2 gap-3 sm:mt-14 sm:gap-5 lg:mt-16 lg:grid-cols-5"
          >
            {platformCards.map((item, idx) => {
              const isLast = idx === platformCards.length - 1;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className={`ob-card ob-card-lift ob-stack-card group flex items-center justify-center px-3.5 py-5 text-center sm:px-5 sm:py-8 ${
                    isLast
                      ? "col-span-2 min-h-[82px] flex-row gap-3.5 lg:col-span-1 lg:min-h-[160px] lg:flex-col lg:gap-0"
                      : "min-h-[116px] flex-col sm:min-h-[160px]"
                  }`}
                  style={{ zIndex: 10 - idx }}
                >
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-2xl border sm:h-12 sm:w-12 ${item.accent} ${
                      isLast ? "mb-0 lg:mb-4" : "mb-3 sm:mb-4"
                    }`}
                  >
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 5.5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-10a2 2 0 0 1 2-2Z" />
                      <path d="m7 3 1.4 2.5M12 3l1.4 2.5M17 3l1.4 2.5" />
                    </svg>
                  </span>
                  <span className="text-sm font-black tracking-[-0.03em] text-[var(--ob-fg)] transition-colors group-hover:text-[var(--ob-accent-gold)] sm:text-lg">
                    {item.title}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <div id="providers" className="ob-section-divider mt-10 space-y-5 pt-10 md:mt-24 md:space-y-10 md:pt-24">
          <section className="ob-card p-4 sm:p-9 lg:p-11">
            <div className="grid items-center gap-5 sm:gap-9 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12">
              <div className="min-w-0 max-w-xl">
                <p className="inline-flex items-center gap-2 rounded-full border border-[#2a9d8f]/40 bg-[#2a9d8f]/15 px-3 py-1 text-xs font-black tracking-wide text-[var(--ob-accent-teal)] sm:px-3.5 sm:text-sm">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 5.5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-10a2 2 0 0 1 2-2Z" />
                    <path d="m7 3 1.4 2.5M12 3l1.4 2.5M17 3l1.4 2.5" />
                  </svg>
                  {t("home.textToVideo.eyebrow")}
                </p>
                <h3 className="mt-3.5 text-[clamp(1.7rem,7.2vw,3.4rem)] font-black leading-[1.06] tracking-[-0.04em] text-[var(--ob-fg)] sm:mt-5">
                  {t("home.textToVideo.title")}
                </h3>
                <p className="mt-3 text-sm font-medium leading-6 text-[var(--ob-mute)] sm:mt-4 sm:text-lg sm:leading-8">
                  {t("home.textToVideo.description")}
                </p>
                <Link
                  href="/studio?mode=video&workflow=text-to-video"
                  className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-[#e9c46a] px-6 py-3 text-sm font-black text-[#0f1c22] shadow-[0_16px_34px_rgba(233,196,106,0.24)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#edd086] sm:mt-7 sm:w-auto sm:px-7 sm:py-3.5 sm:text-lg md:mt-9"
                >
                  {t("home.textToVideo.cta")} <span className="ml-3">-&gt;</span>
                </Link>
              </div>

              <div className="relative">
                <div className="overflow-hidden rounded-[1.2rem] border border-[var(--ob-line)] bg-[var(--ob-media-bg)] shadow-[var(--ob-shadow)] sm:rounded-[1.75rem]">
                  <ViewportVideo
                    src="https://media.dreamface.io/videos/Text_to_Video.webm"
                    poster="/images/home-t2v-poster.webp"
                    deferUntilIdle
                    className="aspect-[16/9] w-full object-contain"
                    muted
                    loop
                    playsInline
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="ob-card p-4 sm:p-9 lg:p-11">
            <div className="grid items-center gap-5 sm:gap-9 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
              <div className="relative order-2 lg:order-1">
                <div className="overflow-hidden rounded-[1.2rem] border border-[var(--ob-line)] bg-[var(--ob-media-bg)] shadow-[var(--ob-shadow)] sm:rounded-[1.75rem]">
                  <ViewportVideo
                    src="https://media.dreamface.io/videos/Image_to_Video.mp4"
                    poster="/images/home-i2v-poster.webp"
                    deferUntilIdle
                    className="aspect-[16/9] w-full object-cover"
                    muted
                    loop
                    playsInline
                  />
                </div>
              </div>

              <div className="order-1 min-w-0 max-w-xl lg:order-2">
                <p className="inline-flex items-center gap-2 rounded-full border border-[#f4a261]/45 bg-[#f4a261]/15 px-3 py-1 text-xs font-black tracking-wide text-[var(--ob-accent-sand)] sm:px-3.5 sm:text-sm">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 5.5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-10a2 2 0 0 1 2-2Z" />
                    <path d="m7 3 1.4 2.5M12 3l1.4 2.5M17 3l1.4 2.5" />
                  </svg>
                  {t("home.photoToVideo.eyebrow")}
                </p>
                <h3 className="mt-3.5 text-[clamp(1.7rem,7.2vw,3.4rem)] font-black leading-[1.06] tracking-[-0.04em] text-[var(--ob-fg)] sm:mt-5">
                  {t("home.photoToVideo.title")}
                </h3>
                <p className="mt-3 text-sm font-medium leading-6 text-[var(--ob-mute)] sm:mt-4 sm:text-lg sm:leading-8">
                  {t("home.photoToVideo.description")}
                </p>
                <Link
                  href="/studio?mode=video&workflow=image-to-video"
                  className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-[#e9c46a] px-6 py-3 text-sm font-black text-[#0f1c22] shadow-[0_16px_34px_rgba(233,196,106,0.24)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#edd086] sm:mt-7 sm:w-auto sm:px-7 sm:py-3.5 sm:text-lg md:mt-9"
                >
                  {t("home.photoToVideo.cta")} <span className="ml-3">-&gt;</span>
                </Link>
              </div>
            </div>
          </section>
        </div>

        <section className="ob-section-divider mt-10 pt-10 md:mt-24 md:pt-24" id="pricing">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3 sm:mb-8 sm:gap-4">
            <h3 className="text-2xl font-black tracking-tight text-[var(--ob-fg)] sm:text-4xl md:text-5xl">
              {t("home.pricing.title")}
            </h3>
            <Link
              href={priceHref}
              className="ob-chip inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-[var(--ob-fg)] sm:text-sm"
            >
              {t("home.pricing.cta")} <span aria-hidden="true">-&gt;</span>
            </Link>
          </div>

          <article
            style={{ background: "var(--ob-trial-bg)" }}
            className="ob-card mb-4 flex flex-col justify-between gap-4 border-[#2a9d8f]/40 p-5 sm:mb-6 sm:flex-row sm:items-center sm:p-7"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--ob-accent-teal)]">{trialPlan.note}</p>
              <div className="mt-2 flex flex-wrap items-baseline gap-2.5 sm:gap-3">
                <h4 className="text-xl font-black tracking-tight text-[var(--ob-fg)] sm:text-3xl">{trialPlan.name}</h4>
                <span className="ob-grad text-xl font-black tracking-tight sm:text-3xl">{trialPlan.price}</span>
              </div>
              <p className="mt-1.5 text-sm text-[var(--ob-mute)]">{trialPlan.credits}</p>
            </div>
            <div className="shrink-0">
              <Link
                href={trialPlan.href}
                className="inline-flex w-full items-center justify-center rounded-full bg-[#2a9d8f] px-6 py-3 text-sm font-black text-[#081f1d] transition hover:-translate-y-0.5 hover:bg-[#3acbba] sm:w-auto"
              >
                {t("home.pricing.getCredits")}
              </Link>
            </div>
          </article>

          <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {paidPlans.map((p) => (
              <article
                key={p.id}
                className={`ob-card ob-card-lift flex flex-col justify-between p-5 sm:p-7 ${p.recommended ? "ob-plan-hot" : ""}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
                        p.recommended
                          ? "bg-[#e9c46a] text-[#0f1c22]"
                          : "border border-[var(--ob-line)] bg-[var(--ob-chip-bg)] text-[var(--ob-mute)]"
                      }`}
                    >
                      {p.note}
                    </span>
                  </div>
                  <h4 className="mt-3.5 text-xl font-black tracking-tight text-[var(--ob-fg)] sm:mt-4 sm:text-2xl">{p.name}</h4>
                  <p className={`mt-3 text-3xl font-black tracking-tight sm:mt-4 sm:text-4xl ${p.recommended ? "ob-grad" : "text-[var(--ob-fg)]"}`}>
                    {p.price}
                  </p>
                  <p className="mt-2.5 text-sm leading-6 text-[var(--ob-mute)] sm:mt-3">{p.credits}</p>
                </div>
                <div className="mt-5 sm:mt-7">
                  <Link
                    href={p.href}
                    className={`inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-black transition ${
                      p.recommended
                        ? "bg-[#e9c46a] text-[#0f1c22] shadow-[0_12px_28px_rgba(233,196,106,0.28)] hover:bg-[#edd086]"
                        : "ob-chip text-[var(--ob-fg)] hover:border-[#e9c46a] hover:text-[var(--ob-accent-gold)]"
                    }`}
                  >
                    {t("home.pricing.getCredits")}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="ob-section-divider mt-10 pt-10 md:mt-24 md:pt-24" id="faq">
          <div className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--ob-accent-gold)]">{t("home.faq.eyebrow")}</p>
            <h3 className="mt-2.5 text-2xl font-black tracking-tight text-[var(--ob-fg)] sm:mt-3 sm:text-4xl md:text-5xl">
              {t("home.faq.title")}
            </h3>
            <p className="mt-3 text-sm leading-6 text-[var(--ob-mute)] sm:mt-4 sm:text-base sm:leading-8">{t("home.faq.description")}</p>
          </div>
          <HomeFaqAccordion faqs={faqs} />
        </section>

        <section className="mt-10 md:mt-24">
          <div className="relative overflow-hidden rounded-[1.6rem] border border-[rgba(233,196,106,0.26)] bg-gradient-to-br from-[#264653] via-[#195e56] to-[#a43316] px-5 py-9 text-center shadow-[0_30px_80px_rgba(8,14,17,0.45)] sm:rounded-[2rem] sm:px-12 sm:py-16">
            <div className="ob-sheen opacity-60" aria-hidden="true" />
            <h3 className="relative mx-auto max-w-3xl text-2xl font-black leading-tight tracking-tight text-[#faf3e1] sm:text-4xl md:text-6xl">
              {t("home.finalCta.title")}
            </h3>
            <p className="relative mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#faf3e1]/86 sm:mt-4 sm:text-lg sm:leading-8">
              {t("home.finalCta.description")}
            </p>
            <div className="relative mt-6 grid gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:justify-center sm:gap-3">
              <Link
                href="/studio?mode=image&workflow=text-to-image"
                className="inline-flex w-full items-center justify-center rounded-full bg-[#e9c46a] px-7 py-3.5 text-sm font-black text-[#0f1c22] shadow-[0_16px_34px_rgba(8,14,17,0.3)] transition hover:-translate-y-0.5 hover:bg-[#edd086] sm:w-auto sm:px-8 sm:text-base"
              >
                {t("home.finalCta.primary")}
              </Link>
              <Link
                href="/about#contact"
                className="inline-flex w-full items-center justify-center rounded-full border border-[rgba(250,243,225,0.34)] bg-[#0f1c22]/45 px-7 py-3.5 text-sm font-bold text-[#faf3e1] backdrop-blur transition hover:border-[#e9c46a] hover:bg-[#0f1c22]/65 sm:w-auto sm:text-base"
              >
                {t("home.finalCta.secondary")}
              </Link>
            </div>
          </div>
        </section>

        <SiteFooter theme="obsidian" />
      </div>
      <LandingAssistantPreview locale={locale} />
    </main>
  );
}
