import { DreamfaceCreditPacks, DreamfacePricingCtaCopy, DREAMFACE_CREDIT_SUMMARY } from "../dreamface-credit-packs";
import type { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl, siteUrl } from "../../../lib/site-url";
import { ComparisonPageShell } from "../comparison-page-shell";
import { buildCompareAlternates, getCompareCopy, localizeCompareHref } from "../i18n";

const PAGE_PATH = "/compare/dreamface-vs-artlist";

const verifiedDate = "2026-10-27";

const faqs = [
  {
    question: "Is DreamFace a good Artlist alternative?",
    answer:
      "DreamFace is a strong Artlist alternative for creators who mainly need AI video, images, talking avatars, voice, and marketing templates at a lower starting commitment. Artlist is the stronger fit when AI generation must sit alongside licensed stock music, sound effects, footage, templates, plugins, and production-oriented team workflows."
  },
  {
    question: "How does DreamFace billing work?",
    answer:
      DREAMFACE_CREDIT_SUMMARY
  },
  {
    question: "What is the difference between Artlist AI Suite and Artlist Max?",
    answer:
      "Artlist AI Suite focuses on AI video, image, music, voiceover, avatars, and Artlist Studio. Artlist Max combines AI access with Artlist's stock catalog, including music, sound effects, footage, templates, plugins, and LUTs."
  },
  {
    question: "Do unused Artlist AI credits roll over?",
    answer:
      "No. Artlist states that subscription credits and fast generations reset each month and do not carry over. Annual plans at eligible tiers can include unlimited generation on selected models, subject to Artlist's usage rules and model availability."
  },
  {
    question: "Does a DreamFace credit pack include unlimited generation?",
    answer:
      DREAMFACE_CREDIT_SUMMARY
  }
];

export function buildArtlistMetadata(rawLocale?: string | null): Metadata {
  const { locale, copy } = getCompareCopy(rawLocale);
  const c = copy.competitors["artlist"];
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

export function DreamFaceVsArtlistPageContent({ locale: rawLocale }: { locale?: string | null }) {
  const { locale, dir, copy } = getCompareCopy(rawLocale);
  const c = copy.competitors["artlist"];
  const ch = copy.chrome;
  const baseUrl = siteUrl();
  const pageUrl = absoluteUrl(baseUrl, localizeCompareHref(locale, PAGE_PATH));
  const compareHref = localizeCompareHref(locale, "/compare");
  const priceHref = locale === "en" ? "/price" : `/${locale}/price`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "DreamFace vs Artlist: Which AI Creative Suite Is Better in 2026?",
      url: pageUrl,
      dateModified: verifiedDate,
      description: "An objective comparison of DreamFace and Artlist pricing, capabilities, licensing, and best-fit workflows.",
      about: [
        { "@type": "SoftwareApplication", name: "DreamFace", applicationCategory: "MultimediaApplication" },
        { "@type": "SoftwareApplication", name: "Artlist", applicationCategory: "MultimediaApplication" }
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
        { "@type": "ListItem", position: 3, name: "DreamFace vs Artlist", item: pageUrl }
      ]
    }
  ];

  const featureRows = [
    ["Primary focus", "Accessible multimodal generation and marketing workflows", "AI production combined with professional stock media and licensing"],
    ["AI video and images", "Multiple creation workflows through the current Studio catalog", "AI Toolkit and Studio with multiple leading image and video models"],
    ["Talking avatars", "Dedicated talking-avatar workflow", "AI avatars are included in current AI Suite documentation"],
    ["Voice and music", "Dedicated multilingual voice and TTS generation", "AI voiceover, voice-to-voice, AI music, languages, accents, and voice controls"],
    ["End-to-end production", "Direct generators plus projects and creation history", "Artlist Studio supports characters, locations, shot framing, and project consistency"],
    ["Marketing templates", "300+ reusable marketing templates", "Video templates through Artlist Max plus AI production tools"],
    ["Stock media", "Generated media and user projects; no comparable stock catalog", "Music, SFX, footage, templates, plugins, LUTs, and additional formats with Max"],
    ["Commercial license", "Commercial usage subject to DreamFace plan and service terms", "AI Suite includes Artlist's Pro license for commercial and client work"]
  ];

  const useCaseRows = [
    ["Low-commitment AI creation", "DreamFace", "One-time credit packs let creators top up when needed without automatic renewal."],
    ["AI plus licensed stock assets", "Artlist Max", "Max combines AI tools with music, SFX, footage, templates, plugins, and LUTs."],
    ["Talking explainers and campaign assets", "DreamFace", "Talking avatars, voice, image tools, video, and marketing templates are direct creation modes."],
    ["Film and production asset sourcing", "Artlist", "Its stock catalog and Pro license are designed around professional distribution and client work."],
    ["High-volume multi-model generation", "Artlist AI Suite", "Higher credit tiers, priority processing, parallel jobs, teams, and selected unlimited models support larger workloads."],
    ["Short or seasonal projects", "DreamFace", "One-time credit packs let you top up when needed without automatic renewal."]
  ];

  return (
    <ComparisonPageShell structuredData={structuredData} dir={dir}>
      <article className="comparison-article">
        <header className="comparison-hero px-1 pb-12 pt-9 md:px-4 md:pb-16 md:pt-16">
          <nav aria-label="Breadcrumb" className="text-xs font-bold text-[var(--ob-mute)]">
            <Link href={compareHref} className="hover:text-[var(--ob-fg)]">{ch.comparisons}</Link> / {copy.hub.cards["artlist"].title}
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
            <span className="rounded-full border border-[var(--ob-line)] bg-[var(--ob-chip-bg)] px-4 py-2 text-[var(--ob-fg)]">{ch.pricesUsdBeforeVat}</span>
          </div>
        </header>

        <section className="comparison-verdict px-5 py-8 md:px-8">
          <p className="text-xs font-black uppercase tracking-[0.14em] text-[var(--ob-accent-teal)]">{ch.verdictLabel}</p>
          <p className="mt-3 max-w-5xl text-xl font-black leading-8 !text-[var(--ob-fg)] md:text-2xl">
            {c.verdict}
          </p>
        </section>

        <section className="comparison-section py-12 md:py-16" aria-labelledby="pricing-quick-answer">
            <h2 id="pricing-quick-answer" className="text-3xl font-black tracking-normal md:text-4xl">Artlist pricing and plans at a glance</h2>
            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <div className="comparison-card rounded-lg border p-6">
                <h3 className="text-xl font-black">Artlist pricing</h3>
                <p className="mt-3 text-sm font-medium leading-7 text-[var(--ob-mute)]">Artlist offers AI plans with monthly or annual billing. Subscription credits reset monthly and do not roll over. Plan names, prices, credit allowances, and selected-model unlimited terms can vary; confirm the current offer at checkout.</p>
                <a href="https://artlist.io/pricing" target="_blank" rel="noopener noreferrer nofollow" className="mt-3 inline-block text-sm font-black text-[var(--ob-accent-teal)] underline">{ch.checkOfficialPricing}</a>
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
              <p className="mt-3 text-sm font-medium leading-7 text-[var(--ob-mute)]">An all-in-one multimodal creation platform with video generation, talking avatars, AI voice and TTS, image creation and editing, and curated prompts and creative examples.</p>
            </div>
            <div className="comparison-card rounded-lg border p-6">
              <h3 className="text-2xl font-black">Artlist</h3>
              <p className="mt-3 text-sm font-medium leading-7 text-[var(--ob-mute)]">A professional creative platform combining AI video, image, music, voiceover, avatars, and Studio workflows with commercial licensing and an optional stock catalog spanning music, footage, SFX, templates, plugins, and LUTs.</p>
            </div>
          </div>
        </section>

        <section className="comparison-section pb-12 md:pb-16">
          <h2 className="text-3xl font-black tracking-normal md:text-4xl">{ch.featureMatrix}</h2>
          <div className="comparison-table-frame mt-7 overflow-x-auto rounded-lg border">
            <table className={tableClass}>
              <thead><tr><th className={thClass}>{ch.featureCol}</th><th className={thClass}>DreamFace</th><th className={thClass}>Artlist</th></tr></thead>
              <tbody>{featureRows.map(([feature, dreamface, artlist]) => (
                <tr key={feature}><td className={`${tdClass} font-black !text-[var(--ob-fg)]`}>{feature}</td><td className={tdClass}>{dreamface}</td><td className={tdClass}>{artlist}</td></tr>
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

          <h3 className="mt-9 text-xl font-black">Artlist current plans</h3>
            <p className="mt-4 text-sm font-medium leading-7 text-[var(--ob-mute)]">Artlist offers AI plans with monthly or annual billing. Subscription credits reset monthly and do not roll over. Plan names, prices, credit allowances, and selected-model unlimited terms can vary; confirm the current offer at checkout. <a href="https://artlist.io/pricing" target="_blank" rel="noopener noreferrer nofollow" className="font-black underline">Check official pricing and terms</a>.</p>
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
            <div><h3 className="text-xl font-black">AI creation workflow</h3><p className="mt-3 text-sm font-medium leading-7 text-[var(--ob-mute)]">Both platforms bring several generative media types into one account. DreamFace keeps the experience direct and accessible across image, video, avatar, and voice modes. Artlist adds a deeper production layer through Studio, shared AI credits, character and location consistency, shot planning, priority processing, and larger team-ready tiers.</p></div>
            <div><h3 className="text-xl font-black">Stock assets and licensing</h3><p className="mt-3 text-sm font-medium leading-7 text-[var(--ob-mute)]">Artlist's largest structural advantage is its stock ecosystem. Max can bundle generated media with licensed music, sound effects, footage, templates, plugins, and LUTs under a professional production workflow. DreamFace is not a stock marketplace; its advantage is lower-cost access to focused generation and reusable marketing formats.</p></div>
            <div><h3 className="text-xl font-black">Pricing flexibility</h3><p className="mt-3 text-sm font-medium leading-7 text-[var(--ob-mute)]">DreamFace provides one-time credit packs without automatic renewal. Artlist AI Suite offers monthly and annual billing across many configurable credit tiers, with substantial annual discounts and selected unlimited models at eligible levels. DreamFace is easier to start briefly; Artlist offers more room to scale a recurring production operation.</p></div>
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
            <a href="https://artlist.io/page/pricing/max" target="_blank" rel="noopener noreferrer nofollow" className="font-bold underline">Artlist pricing</a>
            <a href="https://help.artlist.io/hc/en-us/articles/29558520864541-The-AI-Suite-plans-explained" target="_blank" rel="noopener noreferrer nofollow" className="font-bold underline">Artlist AI Suite plans</a>
            <a href="https://artlist.io/blog/artlist-pricing-and-plans-explained/" target="_blank" rel="noopener noreferrer nofollow" className="font-bold underline">Artlist pricing guide</a>
          </div>
        </section>
      </article>
    </ComparisonPageShell>
  );
}
