import Link from "next/link";
import { HomeGalleryGrid } from "../components/home-gallery-grid";
import { headers } from "next/headers";
import { getTranslations } from "next-intl/server";
import { HomeHeroCarousel } from "../components/home-hero-carousel";
import { HomeStudioShowcase } from "../components/home-studio-showcase";
import { homeStudioShowcaseCopy } from "../components/home-studio-showcase-i18n";
import { ViewportVideo } from "../components/viewport-video";
import { PageAnalytics } from "../components/page-analytics";
import { Reveal } from "../components/reveal";
import { SiteFooter } from "../components/site-footer";
import { TopNav } from "../components/top-nav";
import { AppButton } from "../components/ui/button";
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
  const plans = [
    {
      name: t("home.pricing.trial.name"),
      price: t("home.pricing.trial.price"),
      note: t("home.pricing.trial.note"),
      credits: t("home.pricing.trial.credits"),
      href: "/studio?mode=image&workflow=text-to-image"
    },
    ...CREDIT_PACKS.map((pack) => ({
      name: t(`pricing.creditPack.${pack.id === "pro-topup" ? "proTopup" : pack.id}.name`),
      price: formatUsd(pack.amountCents),
      note: pack.id === "studio" ? t("home.pricing.bestValue") : t("home.pricing.topUpWhenNeeded"),
      credits: `${pack.credits.toLocaleString()} ${t("pricing.credits")} - ${t(`pricing.creditPack.${pack.id === "pro-topup" ? "proTopup" : pack.id}.idealFor`)}`,
      href: "/billing"
    }))
  ];
  const faqs = homeFaqKeys.map((key) => ({
    q: t(`home.faq.${key}.question`),
    a: t(`home.faq.${key}.answer`)
  }));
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
        alternateName: "DreamFace AI",
        url: `${baseUrl}/`,
        logo: {
          "@type": "ImageObject",
          url: `${baseUrl}/icons/icon-512x512.png`,
          contentUrl: `${baseUrl}/icons/icon-512x512.png`,
          width: 512,
          height: 512
        },
        sameAs: [
          "https://www.youtube.com/@DreamfaceLTD",
          "https://www.linkedin.com/company/dreamface/"
        ]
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

  return (
    <main className="bg-grid pb-16">
      <link rel="preload" as="image" href="/images/home-hero-poster.webp" type="image/webp" fetchPriority="high" />
      <PageAnalytics eventName="home_view" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData).replace(/</g, "\\u003c") }}
      />
      <div className="mx-auto max-w-[1540px] px-3 pt-3 sm:px-4 sm:pt-4 md:px-8 md:pt-5">
        <TopNav />

        <HomeHeroCarousel />

        <HomeStudioShowcase locale={locale} copy={homeStudioShowcaseCopy(locale)} />

        <section className="section-shell mt-14 border-t border-black/10 pt-14 md:mt-20 md:pt-20" aria-labelledby="home-seed-audio-title">
          <div className="relative overflow-hidden rounded-[2rem] border border-[#08bdf2]/25 bg-[linear-gradient(135deg,#0d1720_0%,#132531_52%,#163947_100%)] p-6 text-white shadow-[0_26px_70px_rgba(15,23,42,0.16)] sm:p-9 lg:p-11">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(16,191,243,0.34),transparent_70%)] blur-2xl" />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#10bff3]/40 bg-[#10bff3]/15 px-3.5 py-1 text-[11px] font-black uppercase tracking-[0.14em] text-[#8ee7ff]">
                  NEW · ByteDance Seed Audio 1.5
                </span>
                <h2 id="home-seed-audio-title" className="mt-4 text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
                  {locale === "zh-CN"
                    ? "AI 视频一键翻译配音 · 30 种语言"
                    : locale === "zh-TW"
                      ? "AI 影片一鍵翻譯配音 · 30 種語言"
                      : "Translate & Dub Videos into 30 Languages"}
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
                  {locale === "zh-CN"
                    ? "上传 4 秒至 6 分钟的中/英文视频，保留原说话人音色与节奏，一键输出译制视频、独立配音音轨与双语 SRT 字幕，支持术语表和自定义字幕。"
                    : locale === "zh-TW"
                      ? "上傳 4 秒至 6 分鐘的中/英文影片，保留原說話人音色與節奏，一鍵匯出譯製影片、獨立音軌與雙語 SRT 字幕，支援術語表與自訂字幕。"
                      : "Upload any 4s–6m Chinese or English video and dub it into 30 languages while preserving the speaker's voice and timing — with dubbed MP4, standalone audio track, and SRT subtitles."}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href="/studio?view=apps&app=video-translation"
                    data-growth-cta="home-seed-audio-translator"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10bff3] px-6 py-3.5 text-sm font-black text-[#071920] shadow-[0_14px_30px_rgba(16,191,243,0.28)] transition hover:-translate-y-0.5 hover:bg-[#19c9fa] sm:text-base"
                  >
                    {locale === "zh-CN" ? "立即免费体验翻译工作台" : locale === "zh-TW" ? "立即體驗翻譯工作台" : "Try Video Translator"}
                    <span aria-hidden="true">→</span>
                  </Link>
                  <Link
                    href="/video/seed-audio-1-5"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/15 sm:text-base"
                  >
                    {locale === "zh-CN" ? "了解 Seed Audio 1.5" : locale === "zh-TW" ? "了解 Seed Audio 1.5" : "Explore Seed Audio 1.5"}
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ["30", locale === "zh-CN" ? "种目标语言与地区变体" : locale === "zh-TW" ? "種目標語言與地區變體" : "Target languages & variants"],
                  ["4s–6m", locale === "zh-CN" ? "支持最长达 6 分钟视频" : locale === "zh-TW" ? "支援最長達 6 分鐘影片" : "Supports clips up to 6 min"],
                  ["4 files", locale === "zh-CN" ? "译制视频 + 音轨 + 双语 SRT" : locale === "zh-TW" ? "譯製影片 + 音軌 + 雙語 SRT" : "Video + audio track + 2 SRTs"],
                  ["0 prompts", locale === "zh-CN" ? "上传即选语言，零学习成本" : locale === "zh-TW" ? "上傳即選語言，零學習成本" : "Upload & pick language only"]
                ].map(([stat, desc]) => (
                  <div key={stat} className="rounded-2xl border border-white/12 bg-white/[0.06] p-4">
                    <strong className="block text-2xl font-black tracking-tight text-[#8ee7ff]">{stat}</strong>
                    <span className="mt-1 block text-xs leading-5 text-white/75">{desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {galleryItems.length ? (
          <Reveal>
            <section className="section-shell mt-14 border-t border-black/10 pt-14 md:mt-24 md:pt-24">
              <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between md:mb-10">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#637084]">{t("home.gallery.eyebrow")}</p>
                  <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#171719] sm:text-4xl md:text-5xl">
                    {t("home.gallery.title")}
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-[#5c6374] sm:text-base">
                    {t("home.gallery.description")}
                  </p>
                </div>
                <Link
                  href="/gallery"
                  className="inline-flex shrink-0 items-center justify-center rounded-xl bg-[#1d1d1f] px-5 py-3 text-sm font-black tracking-[-0.02em] text-white shadow-[0_14px_30px_rgba(13,18,35,0.16)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#343438]"
                >
                  {t("home.gallery.cta")} <span className="ml-2">-&gt;</span>
                </Link>
              </div>

              <HomeGalleryGrid items={galleryItems} maxVisible={8} />
            </section>
          </Reveal>
        ) : null}

        <Reveal>
          <section id="platform" className="section-shell mt-14 border-t border-black/10 pt-14 md:mt-24 md:pt-24">
            <div className="mx-auto max-w-5xl text-center">
              <h2 className="text-[clamp(2.55rem,12vw,4.8rem)] font-black leading-[0.96] tracking-[-0.055em] text-[#171719] md:text-[clamp(3rem,5.7vw,6.8rem)]">
                {t("home.platform.titleLine1")}
                <span className="block">{t("home.platform.titleLine2")}</span>
              </h2>
              <p className="mx-auto mt-5 max-w-3xl text-base font-medium leading-7 text-[#5c5f66] sm:text-lg md:mt-8 md:text-xl md:leading-8">
                {t("home.platform.description")}
              </p>
            </div>

            <div className="mx-auto mt-10 grid max-w-[1260px] grid-cols-2 gap-3 sm:mt-16 sm:gap-5 lg:mt-24 lg:grid-cols-5">
              {[
                { title: t("home.platform.card.textToVideo"), href: "/studio?mode=video&workflow=text-to-video" },
                { title: t("home.platform.card.photoToVideo"), href: "/studio?mode=video&workflow=image-to-video" },
                { title: t("home.platform.card.productAds"), href: "/studio?mode=image&workflow=text-to-image" },
                { title: t("home.platform.card.ugcAds"), href: "/studio?mode=video&workflow=text-to-video" },
                { title: t("home.platform.card.aiModels"), href: "/studio?view=home" }
              ].map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex min-h-[112px] flex-col items-center justify-center rounded-[1.25rem] bg-[#f1f1f1] px-4 py-5 text-center transition duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-[0_22px_55px_rgba(18,22,33,0.1)] sm:min-h-[138px] sm:rounded-[1.7rem] sm:px-5 sm:py-7"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="mb-4 h-6 w-6 text-[#121214]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 5.5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-10a2 2 0 0 1 2-2Z" />
                    <path d="m7 3 1.4 2.5M12 3l1.4 2.5M17 3l1.4 2.5" />
                  </svg>
                  <span className="text-base font-black tracking-[-0.04em] text-[#171719] sm:text-xl">{item.title}</span>
                </Link>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="section-shell mt-16 border-t border-black/10 pt-16 md:mt-28 md:pt-28">
            <div className="grid items-center gap-9 lg:grid-cols-[0.86fr_1.14fr] lg:gap-14">
              <div className="max-w-xl">
                <p className="inline-flex items-center gap-2 text-xl font-black tracking-[-0.04em] text-[#11bff3] sm:text-2xl">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 5.5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-10a2 2 0 0 1 2-2Z" />
                    <path d="m7 3 1.4 2.5M12 3l1.4 2.5M17 3l1.4 2.5" />
                  </svg>
                  {t("home.textToVideo.eyebrow")}
                </p>
                <h3 className="mt-4 text-[clamp(2.35rem,10vw,3.8rem)] font-black leading-[1.02] tracking-[-0.055em] text-[#141416] md:text-[clamp(2.3rem,3.7vw,4.6rem)]">
                  {t("home.textToVideo.title")}
                </h3>
                <p className="mt-5 text-base font-medium leading-7 text-[#292d35] sm:text-lg sm:leading-8 md:text-xl md:leading-9">
                  {t("home.textToVideo.description")}
                </p>
                <Link
                  href="/studio?mode=video&workflow=text-to-video"
                  className="mt-7 inline-flex w-full items-center justify-center rounded-xl bg-[#10bff3] px-6 py-4 text-base font-black tracking-[-0.04em] text-[#071116] shadow-[0_18px_36px_rgba(16,191,243,0.24)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#00afe6] sm:w-auto sm:text-xl md:mt-10"
                >
                  {t("home.textToVideo.cta")} <span className="ml-3">-&gt;</span>
                </Link>
              </div>

              <div className="relative">
                <div className="overflow-hidden rounded-[1.4rem] bg-white shadow-[0_22px_55px_rgba(16,27,48,0.14)] sm:rounded-[2rem] sm:shadow-[0_28px_80px_rgba(16,27,48,0.16)]">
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
        </Reveal>

        <Reveal>
          <section className="section-shell mt-16 border-t border-black/10 pt-16 md:mt-28 md:pt-28">
            <div className="grid items-center gap-9 lg:grid-cols-[0.86fr_1.14fr] lg:gap-14">
              <div className="max-w-xl">
                <p className="inline-flex items-center gap-2 text-xl font-black tracking-[-0.04em] text-[#11bff3] sm:text-2xl">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 5.5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-10a2 2 0 0 1 2-2Z" />
                    <path d="m7 3 1.4 2.5M12 3l1.4 2.5M17 3l1.4 2.5" />
                  </svg>
                  {t("home.photoToVideo.eyebrow")}
                </p>
                <h3 className="mt-4 text-[clamp(2.35rem,10vw,3.8rem)] font-black leading-[1.02] tracking-[-0.055em] text-[#141416] md:text-[clamp(2.3rem,3.7vw,4.6rem)]">
                  {t("home.photoToVideo.title")}
                </h3>
                <p className="mt-5 text-base font-medium leading-7 text-[#292d35] sm:text-lg sm:leading-8 md:text-xl md:leading-9">
                  {t("home.photoToVideo.description")}
                </p>
                <Link
                  href="/studio?mode=video&workflow=image-to-video"
                  className="mt-7 inline-flex w-full items-center justify-center rounded-xl bg-[#10bff3] px-6 py-4 text-base font-black tracking-[-0.04em] text-[#071116] shadow-[0_18px_36px_rgba(16,191,243,0.24)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#00afe6] sm:w-auto sm:text-xl md:mt-10"
                >
                  {t("home.photoToVideo.cta")} <span className="ml-3">-&gt;</span>
                </Link>
              </div>

              <div className="relative">
                <div className="overflow-hidden rounded-[1.4rem] bg-white shadow-[0_22px_55px_rgba(16,27,48,0.14)] sm:rounded-[2rem] sm:shadow-[0_28px_80px_rgba(16,27,48,0.16)]">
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
            </div>
          </section>
        </Reveal>
        <section className="section-shell mt-14 md:mt-20" id="pricing">
          <Reveal>
            <div className="mb-6 flex items-end justify-between">
              <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">{t("home.pricing.title")}</h3>
              <Link href="/price" className="text-sm font-semibold text-[#1d1d1f]">{t("home.pricing.cta")} -&gt;</Link>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {plans.map((p, i) => (
                <article key={p.name} className={`card motion-smooth lift-soft rounded-2xl p-7 ${i === 0 ? "tone-blue" : i === 1 ? "tone-violet" : "tone-pink"}`}>
                  <p className="text-sm text-[#6e6e73]">{p.note}</p>
                  <h4 className="mt-2 text-3xl font-semibold tracking-tight">{p.name}</h4>
                  <p className="mt-4 text-4xl font-semibold tracking-tight">{p.price}</p>
                  <p className="mt-2 text-sm text-[#5a6070]">{p.credits}</p>
                  <div className="mt-6">
                    <AppButton href={p.href} variant="dark" size="md">{t("home.pricing.getCredits")}</AppButton>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </section>

        <section className="section-shell mt-14 md:mt-20" id="faq">
          <Reveal>
            <div className="max-w-4xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#637084]">{t("home.faq.eyebrow")}</p>
              <h3 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">{t("home.faq.title")}</h3>
              <p className="mt-4 text-base leading-8 text-[#586579]">
                {t("home.faq.description")}
              </p>
            </div>
            <div className="mt-7 grid gap-3 lg:grid-cols-2">
              {faqs.map((f, i) => (
                <article key={f.q} className={`card motion-smooth lift-soft h-full rounded-2xl p-6 ${i % 3 === 0 ? "tone-blue" : i % 3 === 1 ? "tone-peach" : "tone-mint"}`}>
                  <h4 className="text-lg font-semibold tracking-tight">{f.q}</h4>
                  <p className="mt-2 text-sm leading-7 text-[#606676]">{f.a}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </section>

        <section className="mt-14 md:mt-20">
          <Reveal>
            <div className="card hero-sheen relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#f3f7ff] via-white to-[#f5f0ff] px-7 py-10 text-center md:px-12">
              <div className="orb -left-8 bottom-2 h-24 w-24 bg-[#ffd5b6]" />
              <div className="orb right-0 top-0 h-28 w-28 bg-[#c6dbff]" />
              <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-6xl">{t("home.finalCta.title")}</h3>
              <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-[#6e6e73]">
                {t("home.finalCta.description")}
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <AppButton href="/studio?mode=image&workflow=text-to-image" variant="primary">{t("home.finalCta.primary")}</AppButton>
                <AppButton href="/about#contact" variant="secondary">{t("home.finalCta.secondary")}</AppButton>
              </div>
            </div>
          </Reveal>
        </section>

        <SiteFooter />
      </div>
      <LandingAssistantPreview locale={locale} />
    </main>
  );
}

