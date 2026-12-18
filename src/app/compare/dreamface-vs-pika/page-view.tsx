import { DreamfaceCreditPacks, DreamfacePricingCtaCopy, DREAMFACE_CREDIT_SUMMARY } from "../dreamface-credit-packs";
import type { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl, siteUrl } from "../../../lib/site-url";
import { ComparisonPageShell } from "../comparison-page-shell";
import { buildCompareAlternates, getCompareCopy, localizeCompareHref } from "../i18n";

const PAGE_PATH = "/compare/dreamface-vs-pika";

const verifiedDate = "2026-10-27";

const faqs = [
  {
    question: "Is DreamFace a good Pika alternative?",
    answer:
      "DreamFace is a strong Pika alternative for creators who want video generation alongside talking avatars, AI voice, image tools, and reusable marketing templates. Pika is the stronger specialist choice for creators centered on Pika 2.5 and Pika's branded video transformation tools."
  },
  {
    question: "How does DreamFace billing work?",
    answer:
      DREAMFACE_CREDIT_SUMMARY
  },
  {
    question: "Does Pika offer a free plan?",
    answer:
      "Pika offers free access, but its published pricing page and FAQ may show different allowances. Confirm the current free-plan limits and available features in your account."
  },
  {
    question: "Do unused Pika credits roll over?",
    answer:
      "Pika's subscription credits do not roll over from month to month. Additional credits purchased on paid plans are described by Pika as rollover credits that do not expire."
  },
  {
    question: "Does a DreamFace credit pack include unlimited generation?",
    answer:
      DREAMFACE_CREDIT_SUMMARY
  }
];

export function buildPikaMetadata(rawLocale?: string | null): Metadata {
  const { locale, copy } = getCompareCopy(rawLocale);
  const c = copy.competitors["pika"];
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

export function DreamFaceVsPikaPageContent({ locale: rawLocale }: { locale?: string | null }) {
  const { locale, dir, copy } = getCompareCopy(rawLocale);
  const c = copy.competitors["pika"];
  const ch = copy.chrome;
  const baseUrl = siteUrl();
  const pageUrl = absoluteUrl(baseUrl, localizeCompareHref(locale, PAGE_PATH));
  const compareHref = localizeCompareHref(locale, "/compare");
  const priceHref = locale === "en" ? "/price" : `/${locale}/price`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "DreamFace vs Pika: Which AI Video Generator Is Better in 2026?",
      url: pageUrl,
      dateModified: verifiedDate,
      description: "An objective comparison of DreamFace and Pika pricing, capabilities, and best-fit workflows.",
      about: [
        { "@type": "SoftwareApplication", name: "DreamFace", applicationCategory: "MultimediaApplication" },
        { "@type": "SoftwareApplication", name: "Pika", applicationCategory: "MultimediaApplication" }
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
        { "@type": "ListItem", position: 3, name: "DreamFace vs Pika", item: pageUrl }
      ]
    }
  ];

  const featureRows = [
    ["Primary focus", "Multimodal creation and marketing workflows", "Social-first AI video generation and transformation"],
    ["Text / image to video", "Video generation through the models available in DreamFace Studio", "Pika 2.5 at 480p, 720p, or 1080p depending on plan"],
    ["Longer frame transitions", "Model-dependent image-to-video workflows", "Pikaframes supports first-to-last-frame transitions up to 25 seconds"],
    ["Video transformation", "Model-dependent generation and editing", "Pikadditions, Pikaswaps, Pikatwists, Pikascenes, and Pikaffects"],
    ["Talking avatars", "Dedicated talking-avatar workflow", "Pikaformance animates expressions from audio; broader avatar workflow differs"],
    ["AI voice / TTS", "Dedicated multilingual voice generation", "Pikaformance uses uploaded audio; standalone TTS is not the main published workflow"],
    ["Image and marketing tools", "Image generation, editing, cleanup, and curated prompts and creative examples", "Video-first creation with effects and scene transformation"],
    ["Billing flexibility", "One-time credit packs; no automatic renewal", "Free, monthly, yearly, and weekly choices shown in Pika's subscription interface"]
  ];

  const useCaseRows = [
    ["Low-commitment paid testing", "DreamFace", "One-time credit packs let creators top up when needed without automatic renewal."],
    ["Trying AI video for free", "Pika", "Pika offers free access; check its current allowance and model availability before creating."],
    ["Social video effects and transformations", "Pika", "Pikaffects, Pikadditions, Pikaswaps, and Pikatwists are direct, branded transformation workflows."],
    ["Talking explainers and campaign assets", "DreamFace", "Talking avatars, voice, image tools, video, and marketing templates are available in one workspace."],
    ["First-to-last-frame animation", "Pika", "Pikaframes provides an explicit frame-transition workflow with durations up to 25 seconds."],
    ["Mixed image, audio, avatar, and video work", "DreamFace", "The product is structured around several media modes rather than a video-only workflow."]
  ];

  return (
    <ComparisonPageShell structuredData={structuredData} dir={dir}>
      <article className="comparison-article">
        <header className="comparison-hero px-1 pb-12 pt-9 md:px-4 md:pb-16 md:pt-16">
          <nav aria-label="Breadcrumb" className="text-xs font-bold text-[var(--ob-mute)]">
            <Link href={compareHref} className="hover:text-[var(--ob-fg)]">{ch.comparisons}</Link> / {copy.hub.cards["pika"].title}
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
            <h2 id="pricing-quick-answer" className="text-3xl font-black tracking-normal md:text-4xl">Pika pricing and plans at a glance</h2>
            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <div className="comparison-card rounded-lg border p-6">
                <h3 className="text-xl font-black">Pika pricing</h3>
                <p className="mt-3 text-sm font-medium leading-7 text-[var(--ob-mute)]">Pika offers plans and credit-based video generation. Pricing and free-plan allowances can vary across the current pricing page and FAQ, so confirm the current amount, annual billing, and generation limits directly with Pika.</p>
                <a href="https://pika.art/pricing" target="_blank" rel="noopener noreferrer nofollow" className="mt-3 inline-block text-sm font-black text-[var(--ob-accent-teal)] underline">{ch.checkOfficialPricing}</a>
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
              <h3 className="text-2xl font-black">Pika</h3>
              <p className="mt-3 text-sm font-medium leading-7 text-[var(--ob-mute)]">A social-first AI video platform built around Pika's own models and recognizable effects, scene composition, object insertion and swapping, action transformation, frame transitions, and audio-driven performance.</p>
            </div>
          </div>
        </section>

        <section className="comparison-section pb-12 md:pb-16">
          <h2 className="text-3xl font-black tracking-normal md:text-4xl">{ch.featureMatrix}</h2>
          <div className="comparison-table-frame mt-7 overflow-x-auto rounded-lg border">
            <table className={tableClass}>
              <thead><tr><th className={thClass}>{ch.featureCol}</th><th className={thClass}>DreamFace</th><th className={thClass}>Pika</th></tr></thead>
              <tbody>{featureRows.map(([feature, dreamface, pika]) => (
                <tr key={feature}><td className={`${tdClass} font-black !text-[var(--ob-fg)]`}>{feature}</td><td className={tdClass}>{dreamface}</td><td className={tdClass}>{pika}</td></tr>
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

          <h3 className="mt-9 text-xl font-black">Pika current plans</h3>
            <p className="mt-4 text-sm font-medium leading-7 text-[var(--ob-mute)]">Pika offers plans and credit-based video generation. Pricing and free-plan allowances can vary across the current pricing page and FAQ, so confirm the current amount, annual billing, and generation limits directly with Pika. <a href="https://pika.art/pricing" target="_blank" rel="noopener noreferrer nofollow" className="font-black underline">Check official pricing and terms</a>.</p>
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
            <div><h3 className="text-xl font-black">Video generation</h3><p className="mt-3 text-sm font-medium leading-7 text-[var(--ob-mute)]">Pika offers a focused Pika 2.5 workflow with transparent per-resolution credit costs. DreamFace approaches video as one part of a larger creative workspace. Choose Pika for direct access to its native video model and effects; choose DreamFace when video needs to sit beside avatars, voice, images, and campaign assets.</p></div>
            <div><h3 className="text-xl font-black">Effects and frame control</h3><p className="mt-3 text-sm font-medium leading-7 text-[var(--ob-mute)]">Pika's clearest advantage is its named transformation toolkit. Pikadditions inserts subjects, Pikaswaps replaces elements, Pikatwists changes actions, Pikascenes combines scene inputs, and Pikaframes controls transitions between frames. These are easier to discover than model-dependent editing features in a multi-provider workspace.</p></div>
            <div><h3 className="text-xl font-black">Avatars and marketing</h3><p className="mt-3 text-sm font-medium leading-7 text-[var(--ob-mute)]">Pikaformance creates expressive video from audio, but DreamFace provides a more explicit talking-avatar and multilingual voice workflow. DreamFace also adds image utilities and curated prompts and creative examples, making it better suited to repeatable campaign production rather than one-off social video effects.</p></div>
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
            <a href="https://pika.art/pricing?interval=month" target="_blank" rel="noopener noreferrer nofollow" className="font-bold underline">Pika pricing</a>
            <a href="https://pika.art/faq" target="_blank" rel="noopener noreferrer nofollow" className="font-bold underline">Pika FAQ</a>
          </div>
        </section>
      </article>
    </ComparisonPageShell>
  );
}
