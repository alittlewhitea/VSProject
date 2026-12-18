import { DreamfaceCreditPacks, DreamfacePricingCtaCopy, DREAMFACE_CREDIT_SUMMARY } from "../dreamface-credit-packs";
import type { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl, siteUrl } from "../../../lib/site-url";
import { ComparisonPageShell } from "../comparison-page-shell";
import { buildCompareAlternates, getCompareCopy, localizeCompareHref } from "../i18n";

const PAGE_PATH = "/compare/dreamface-vs-kling-ai";

const verifiedDate = "2026-10-27";

const faqs = [
  {
    question: "Is DreamFace a good Kling AI alternative?",
    answer:
      "DreamFace is a strong Kling AI alternative for creators who want several video model providers, talking avatars, AI voice, image tools, and marketing templates in one workspace. Kling AI is the stronger specialist choice when Kling's own video models, native audio, multi-shot control, and element consistency are the main requirements."
  },
  {
    question: "How does DreamFace billing work?",
    answer:
      DREAMFACE_CREDIT_SUMMARY
  },
  {
    question: "Can DreamFace users access Kling models?",
    answer:
      "DreamFace provides access to the video models currently listed in DreamFace Studio, which may include Kling options alongside models from other providers. Model availability and credit costs can change, so users should confirm the live Studio catalog before purchasing."
  },
  {
    question: "Do Kling AI subscription credits roll over?",
    answer:
      "Kling AI's official Credits Policy says regular membership credits are distributed monthly and remain valid for one month from distribution. Separately purchased credits are listed as valid for two years."
  },
  {
    question: "Does a DreamFace credit pack include unlimited generation?",
    answer:
      DREAMFACE_CREDIT_SUMMARY
  }
];

export function buildKlingAiMetadata(rawLocale?: string | null): Metadata {
  const { locale, copy } = getCompareCopy(rawLocale);
  const c = copy.competitors["kling-ai"];
  const alternates = buildCompareAlternates(PAGE_PATH, locale);
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates,
    openGraph: {
      title: c.ogTitle,
      description: c.ogDescription,
      type: "article",
      url: alternates.canonical,
      locale,
      modifiedTime: verifiedDate
    }
  };
}

const tableClass = "w-full min-w-[760px] border-collapse text-left text-sm";
const thClass = "border-b border-[var(--ob-line)] bg-[var(--ob-surface)] px-4 py-4 font-black text-[var(--ob-fg)]";
const tdClass = "border-b border-[var(--ob-line)] px-4 py-4 align-top font-medium leading-6 text-[var(--ob-mute)]";

export function DreamFaceVsKlingAiPageContent({ locale: rawLocale }: { locale?: string | null }) {
  const { locale, dir, copy } = getCompareCopy(rawLocale);
  const c = copy.competitors["kling-ai"];
  const ch = copy.chrome;
  const baseUrl = siteUrl();
  const pageUrl = absoluteUrl(baseUrl, localizeCompareHref(locale, PAGE_PATH));
  const compareHref = localizeCompareHref(locale, "/compare");
  const priceHref = locale === "en" ? "/price" : `/${locale}/price`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "DreamFace vs Kling AI: Which AI Video Generator Is Better in 2026?",
      url: pageUrl,
      dateModified: verifiedDate,
      description: "An objective comparison of DreamFace and Kling AI pricing, capabilities, and best-fit workflows.",
      about: [
        { "@type": "SoftwareApplication", name: "DreamFace", applicationCategory: "MultimediaApplication" },
        { "@type": "SoftwareApplication", name: "Kling AI", applicationCategory: "MultimediaApplication" }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer }
      }))
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: ch.home, item: absoluteUrl(baseUrl, `/${locale}`) },
        { "@type": "ListItem", position: 2, name: ch.comparisons, item: absoluteUrl(baseUrl, compareHref) },
        { "@type": "ListItem", position: 3, name: "DreamFace vs Kling AI", item: pageUrl }
      ]
    }
  ];

  const featureRows = [
    ["Primary focus", "Multi-model creation and marketing workflows", "Kling-native image and video generation"],
    ["Video generation", "Text-to-video and image-to-video across multiple providers", "Kling Video, Omni, Motion Control, and model-specific workflows"],
    ["Native audio", "Available through supported Studio models and dedicated audio tools", "Native audiovisual output in Kling Video 3.0"],
    ["Talking avatars", "Dedicated talking-avatar workflow", "Avatar and lip-sync tools, with model-dependent capabilities"],
    ["AI voice / TTS", "Dedicated multilingual voice generation", "Native dialogue, voice control, and model-specific audio features"],
    ["Image tools", "Generation, editing, upscaling, and background removal", "Image generation, Omni editing, references, and Canvas"],
    ["Marketing assets", "300+ reusable marketing templates", "Creative tools and templates; comparable public template count not confirmed"],
    ["Billing flexibility", "One-time credit packs; no automatic renewal", "Free access, monthly or annual memberships, and separately purchased credits"]
  ];

  const useCaseRows = [
    ["Low-commitment multi-model testing", "DreamFace", "One-time credit packs let creators top up when needed without automatic renewal."],
    ["Kling-native cinematic generation", "Kling AI", "Direct access to Kling's newest native controls, model modes, and generation interface."],
    ["Social ads and talking explainers", "DreamFace", "Templates, talking avatars, voice, images, and video are integrated as direct creation modes."],
    ["Native-audio multi-shot video", "Kling AI", "Kling Video 3.0 documents native audio, flexible multi-shot control, and clips up to 15 seconds."],
    ["Testing several model providers", "DreamFace", "A single workspace can reduce the need to maintain separate subscriptions for each supported provider."],
    ["Irregular or seasonal creation", "DreamFace", "One-time credit packs offer usage-based creation without automatic renewal."]
  ];

  return (
    <ComparisonPageShell structuredData={structuredData} dir={dir}>
        <article className="comparison-article">
          <header className="comparison-hero px-1 pb-12 pt-9 md:px-4 md:pb-16 md:pt-16">
            <nav aria-label="Breadcrumb" className="text-xs font-bold text-[var(--ob-mute)]">
              <Link href={compareHref} className="hover:text-[var(--ob-fg)]">{ch.comparisons}</Link> / {copy.hub.cards["kling-ai"].title}
            </nav>
            <p className="mt-7 text-xs font-black uppercase tracking-[0.16em] text-[var(--ob-accent-teal)]">{ch.eyebrow}</p>
            <h1 className="mt-4 max-w-5xl text-4xl font-black leading-[1.08] tracking-normal md:text-6xl">
              {c.h1}
            </h1>
            <p className="mt-6 max-w-4xl text-base font-medium leading-8 text-[var(--ob-mute)] md:text-lg">
              {c.summary}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3 text-xs font-bold text-[var(--ob-mute)]">
              <span className="rounded-full border border-[var(--ob-line)] bg-[var(--ob-chip-bg)] px-4 py-2 text-[var(--ob-fg)]">{ch.updatedLabel}</span>
              <span className="rounded-full border border-[var(--ob-line)] bg-[var(--ob-chip-bg)] px-4 py-2 text-[var(--ob-fg)]">{ch.pricesUsd}</span>
            </div>
          </header>

          <section className="comparison-verdict px-5 py-8 md:px-8">
            <p className="text-xs font-black uppercase tracking-[0.14em] text-[var(--ob-accent-teal)]">{ch.verdictLabel}</p>
            <p className="mt-3 max-w-5xl text-xl font-black leading-8 !text-[var(--ob-fg)] md:text-2xl">
              {c.verdict}
            </p>
          </section>

          <section className="comparison-section py-12 md:py-16" aria-labelledby="pricing-quick-answer">
            <h2 id="pricing-quick-answer" className="text-3xl font-black tracking-normal md:text-4xl">Kling AI pricing and plans at a glance</h2>
            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <div className="comparison-card rounded-lg border p-6">
                <h3 className="text-xl font-black">Kling AI pricing</h3>
                <p className="mt-3 text-sm font-medium leading-7 text-[var(--ob-mute)]">Kling AI offers memberships and credits. Monthly and annual prices, credit allowances, and promotions can vary by region and account; check the current in-product plan and checkout before purchasing.</p>
                <a href="https://kling.ai/app/" target="_blank" rel="noopener noreferrer nofollow" className="mt-3 inline-block text-sm font-black text-[var(--ob-accent-teal)] underline">{ch.checkOfficialPricing}</a>
              </div>
              <div className="comparison-card comparison-card-primary rounded-lg p-6">
                <h3 className="text-xl font-black">{ch.dreamfaceCreditPacksHeading}</h3>
                <p className="mt-3 text-sm font-medium leading-7 text-[var(--ob-mute)]">{DREAMFACE_CREDIT_SUMMARY}</p>
                <p className="mt-3 text-sm font-medium leading-7 text-[var(--ob-mute)]">Each platform uses its own credit system; credits and generation costs are not directly interchangeable.</p>
                <Link href={priceHref} className="mt-3 inline-block text-sm font-black text-[var(--ob-accent-teal)] underline">{ch.seeDreamfacePricing}</Link>
              </div>
            </div>
          </section>

          <section className="comparison-section py-12 md:py-16">
            <h2 className="text-3xl font-black tracking-normal md:text-4xl">{ch.productOverview}</h2>
            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <div className="comparison-card comparison-card-primary rounded-lg p-6">
                <h3 className="text-2xl font-black">DreamFace</h3>
                <p className="mt-3 text-sm font-medium leading-7 text-[var(--ob-mute)]">An all-in-one multimodal platform with text-to-video, image-to-video, talking avatars, AI voice and TTS, image creation and editing, and curated prompts and creative examples.</p>
              </div>
              <div className="comparison-card rounded-lg border p-6">
                <h3 className="text-2xl font-black">Kling AI</h3>
                <p className="mt-3 text-sm font-medium leading-7 text-[var(--ob-mute)]">A creative platform centered on Kling's image and video models, with text-to-video, image-to-video, native audio, multi-shot direction, element references, motion control, avatars, and Canvas workflows.</p>
              </div>
            </div>
          </section>

          <section className="comparison-section pb-12 md:pb-16">
            <h2 className="text-3xl font-black tracking-normal md:text-4xl">{ch.featureMatrix}</h2>
            <div className="comparison-table-frame mt-7 overflow-x-auto rounded-lg border">
              <table className={tableClass}>
                <thead><tr><th className={thClass}>{ch.featureCol}</th><th className={thClass}>DreamFace</th><th className={thClass}>Kling AI</th></tr></thead>
                <tbody>{featureRows.map(([feature, dreamface, kling]) => (
                  <tr key={feature}><td className={`${tdClass} font-black !text-[var(--ob-fg)]`}>{feature}</td><td className={tdClass}>{dreamface}</td><td className={tdClass}>{kling}</td></tr>
                ))}</tbody>
              </table>
            </div>
          </section>

          <section className="comparison-section comparison-panel py-12 md:py-16">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.14em] text-[var(--ob-accent-teal)]">{ch.purchaseComparison}</p>
                <h2 className="mt-3 text-3xl font-black tracking-normal md:text-4xl">{ch.pricingBillingHeading}</h2>
              </div>
              <p className="max-w-xl text-sm font-medium leading-6 text-[var(--ob-mute)]">Competitor pricing and available plans can change by region and account. Confirm current terms before purchasing.</p>
            </div>

            <h3 className="mt-9 text-xl font-black">{ch.dreamfaceCreditPacksHeading}</h3>
<DreamfaceCreditPacks />

            <h3 className="mt-9 text-xl font-black">Kling AI current plans</h3>
            <p className="mt-4 text-sm font-medium leading-7 text-[var(--ob-mute)]">Kling AI offers memberships and credits. Monthly and annual prices, credit allowances, and promotions can vary by region and account; check the current in-product plan and checkout before purchasing. <a href="https://kling.ai/app/" target="_blank" rel="noopener noreferrer nofollow" className="font-black underline">Check official pricing and terms</a>.</p>
          </section>

          <section className="comparison-section py-12 md:py-16">
            <h2 className="text-3xl font-black tracking-normal md:text-4xl">{ch.useCaseMatrix}</h2>
            <div className="comparison-table-frame mt-7 overflow-x-auto rounded-lg border">
              <table className={tableClass}>
                <thead><tr><th className={thClass}>{ch.scenarioCol}</th><th className={thClass}>{ch.bestFitCol}</th><th className={thClass}>{ch.reasonCol}</th></tr></thead>
                <tbody>{useCaseRows.map(([scenario, fit, reason]) => (
                  <tr key={scenario}><td className={`${tdClass} font-black !text-[var(--ob-fg)]`}>{scenario}</td><td className={tdClass}>{fit}</td><td className={tdClass}>{reason}</td></tr>
                ))}</tbody>
              </table>
            </div>
          </section>

          <section className="comparison-section comparison-panel py-12 md:py-16">
            <h2 className="text-3xl font-black tracking-normal md:text-4xl">{ch.featureAnalysis}</h2>
            <div className="comparison-analysis-grid mt-8 grid gap-9 md:grid-cols-3">
              <div><h3 className="text-xl font-black">Video generation</h3><p className="mt-3 text-sm font-medium leading-7 text-[var(--ob-mute)]">Kling AI provides the most direct route to Kling's newest native capabilities. Its Video 3.0 documentation highlights native audio, flexible multi-shot direction, element references, and up to 15-second output. DreamFace is broader: it lets creators compare supported providers from one Studio and combine video with image, avatar, and voice workflows.</p></div>
              <div><h3 className="text-xl font-black">Avatars and marketing</h3><p className="mt-3 text-sm font-medium leading-7 text-[var(--ob-mute)]">DreamFace exposes talking avatars, multilingual voice generation, and curated prompts and creative examples as dedicated creation paths. Kling AI offers avatar, lip-sync, Canvas, image, and audio capabilities, but its clearest differentiator remains the Kling model ecosystem rather than a template-led campaign workflow.</p></div>
              <div><h3 className="text-xl font-black">Pricing and credits</h3><p className="mt-3 text-sm font-medium leading-7 text-[var(--ob-mute)]">DreamFace offers one-time credit packs without automatic renewal. Kling AI offers membership options with different credit allowances; check its current prices and plan terms. Credit counts are not directly interchangeable because each platform and model uses different generation costs.</p></div>
            </div>
          </section>

          <section className="comparison-section py-12 md:py-16">
            <h2 className="text-3xl font-black tracking-normal md:text-4xl">{ch.faqHeading}</h2>
            <div className="comparison-faq-list mt-7 divide-y divide-[var(--ob-line)]">
              {faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="cursor-pointer list-none pr-6 text-lg font-black text-[var(--ob-fg)]">{faq.question}</summary>
                  <p className="mt-3 max-w-4xl text-sm font-medium leading-7 text-[var(--ob-mute)]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="comparison-cta px-6 py-9 text-[#faf3e1] md:flex md:items-center md:justify-between md:px-9">
            <div><p className="text-xs font-black uppercase tracking-[0.14em] !text-[#e9c46a]">{c.ctaEyebrow}</p><DreamfacePricingCtaCopy /></div>
            <Link href={priceHref} className="mt-6 inline-flex rounded-full bg-[#e9c46a] px-6 py-3 text-sm font-black text-[#0f1c22] md:mt-0">{c.ctaButton}</Link>
          </section>

          <section className="comparison-sources py-10 text-xs font-medium leading-6 text-[var(--ob-mute)]">
            <h2 className="font-black uppercase tracking-[0.12em] text-[var(--ob-fg)]">{ch.sourcesHeading}</h2>
            <p className="mt-3 max-w-5xl">DreamFace credit-pack prices are sourced from the product configuration. This page was updated October 27, 2026. Competitor plans, prices, availability, taxes, and features can change; confirm current terms using the official sources below. Earlier feature comparisons were checked July 10, 2026.</p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              <Link href={priceHref} className="font-bold underline">DreamFace pricing</Link>
              <a href="https://kling.ai/app/" target="_blank" rel="noopener noreferrer nofollow" className="font-bold underline">Kling AI plans</a>
              <a href="https://kling.ai/docs/point-policy" target="_blank" rel="noopener noreferrer nofollow" className="font-bold underline">Kling AI Credits Policy</a>
              <a href="https://app.klingai.com/cn/quickstart/klingai-video-3-model-user-guide" target="_blank" rel="noopener noreferrer nofollow" className="font-bold underline">Kling Video 3.0 guide</a>
            </div>
          </section>
        </article>
    </ComparisonPageShell>
  );
}
