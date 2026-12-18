import { DreamfaceCreditPacks, DreamfacePricingCtaCopy, DREAMFACE_CREDIT_SUMMARY } from "../dreamface-credit-packs";
import type { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl, siteUrl } from "../../../lib/site-url";
import { ComparisonPageShell } from "../comparison-page-shell";
import { buildCompareAlternates, getCompareCopy, localizeCompareHref } from "../i18n";

const PAGE_PATH = "/compare/dreamface-vs-higgsfield";
const verifiedDate = "2026-10-27";

const faqs = [
  {
    question: "Is DreamFace a suitable Higgsfield alternative for marketing teams?",
    answer:
      "DreamFace is a suitable alternative for teams that want video generation, talking avatars, text-to-speech, image tools, and curated prompts and creative examples in one workflow. Higgsfield is a stronger fit when Cinema Studio camera control and Soul ID character consistency are central requirements."
  },
  {
    question: "Does Higgsfield support talking avatars and audio tools?",
    answer:
      "Yes. Higgsfield publicly documents Soul ID, lip-sync workflows, text-to-speech, voice tools, and multilingual video translation. DreamFace also provides dedicated talking-avatar and AI voice workflows."
  },
  {
    question: "How does DreamFace billing work?",
    answer: DREAMFACE_CREDIT_SUMMARY
  },
  {
    question: "How does Higgsfield annual billing compare with DreamFace credit packs?",
    answer:
      "Higgsfield offers annual subscriptions; confirm current annual rates and terms at checkout. DreamFace offers one-time credit packs without automatic renewal."
  },
  {
    question: "Does a DreamFace credit pack provide unlimited generation?",
    answer:
      "No. One-time credit packs let creators top up when needed without automatic renewal."
  }
];

export function buildHiggsfieldMetadata(rawLocale?: string | null): Metadata {
  const { locale, copy } = getCompareCopy(rawLocale);
  const c = copy.competitors.higgsfield;
  const alternates = buildCompareAlternates(PAGE_PATH, locale);
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    keywords: [
      "DreamFace vs Higgsfield",
      "Higgsfield alternative",
      "Higgsfield pricing",
      "AI video generator comparison",
      "AI video generator pricing"
    ],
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

export function DreamFaceVsHiggsfieldPageContent({ locale: rawLocale }: { locale?: string | null }) {
  const { locale, dir, copy } = getCompareCopy(rawLocale);
  const c = copy.competitors.higgsfield;
  const ch = copy.chrome;
  const baseUrl = siteUrl();
  const pageUrl = absoluteUrl(baseUrl, localizeCompareHref(locale, PAGE_PATH));
  const compareHref = localizeCompareHref(locale, "/compare");
  const priceHref = locale === "en" ? "/price" : `/${locale}/price`;

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: c.h1,
      url: pageUrl,
      dateModified: verifiedDate,
      description: c.metaDescription,
      about: [
        { "@type": "SoftwareApplication", name: "DreamFace", applicationCategory: "MultimediaApplication" },
        { "@type": "SoftwareApplication", name: "Higgsfield", applicationCategory: "MultimediaApplication" }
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
        { "@type": "ListItem", position: 3, name: copy.hub.cards.higgsfield.title, item: pageUrl }
      ]
    }
  ];

  return (
    <ComparisonPageShell structuredData={structuredData} dir={dir}>
      <article className="comparison-article">
        <header className="comparison-hero px-1 pb-12 pt-9 md:px-4 md:pb-16 md:pt-16">
          <nav aria-label="Breadcrumb" className="text-xs font-bold text-[var(--ob-mute)]">
            <Link href={compareHref} className="hover:text-[var(--ob-fg)]">{ch.comparisons}</Link> / {copy.hub.cards.higgsfield.title}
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
          <p className="text-xs font-black uppercase tracking-[0.14em] text-[var(--ob-accent-gold)]">{ch.verdictLabel}</p>
          <p className="mt-3 max-w-5xl text-xl font-black leading-8 !text-[var(--ob-fg)] md:text-2xl">
            {c.verdict}
          </p>
        </section>

        <section className="comparison-section py-12 md:py-16" aria-labelledby="pricing-quick-answer">
          <h2 id="pricing-quick-answer" className="text-3xl font-black tracking-normal md:text-4xl">Higgsfield — {ch.pricingAtAGlance}</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            <div className="comparison-card rounded-lg border p-6">
              <h3 className="text-xl font-black">Higgsfield pricing</h3>
              <p className="mt-3 text-sm font-medium leading-7 text-[var(--ob-mute)]">Higgsfield lists Starter at $15/month for 200 credits, Plus at $49/month for 1,000 credits, and Ultra at $129/month for 3,000 credits in its October 2026 pricing guide. Annual plans and offers vary; check the current pricing page before purchasing.</p>
              <a href="https://higgsfield.ai/blog/higgsfield-pricing-explained" target="_blank" rel="noopener noreferrer nofollow" className="mt-3 inline-block text-sm font-black text-[var(--ob-accent-gold)] underline">{ch.checkOfficialPricing}</a>
            </div>
            <div className="comparison-card comparison-card-primary rounded-lg p-6">
              <h3 className="text-xl font-black">{ch.dreamfaceCreditPacksHeading}</h3>
              <p className="mt-3 text-sm font-medium leading-7 text-[var(--ob-mute)]">{DREAMFACE_CREDIT_SUMMARY}</p>
              <p className="mt-3 text-sm font-medium leading-7 text-[var(--ob-mute)]">Each platform uses its own credit system; credits and generation costs are not directly interchangeable.</p>
              <Link href={priceHref} className="mt-3 inline-block text-sm font-black text-[var(--ob-accent-gold)] underline">{ch.seeDreamfacePricing}</Link>
            </div>
          </div>
        </section>

        <section className="comparison-section py-12 md:py-16">
          <h2 className="text-3xl font-black tracking-normal md:text-4xl">{ch.productOverview}</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            <div className="comparison-card comparison-card-primary rounded-lg p-6">
              <h3 className="text-2xl font-black">DreamFace</h3>
              <p className="mt-3 text-sm font-medium leading-7 text-[var(--ob-mute)]">
                An all-in-one multimodal creation platform with text-to-video, image-to-video, talking avatars, AI voice and TTS, image generation and editing, and curated prompts and creative examples.
              </p>
            </div>
            <div className="comparison-card rounded-lg border p-6">
              <h3 className="text-2xl font-black">Higgsfield</h3>
              <p className="mt-3 text-sm font-medium leading-7 text-[var(--ob-mute)]">
                An AI-native creative suite with multi-model image and video generation, Cinema Studio camera controls, Soul ID character consistency, Marketing Studio, audio tools, and lip-sync workflows.
              </p>
            </div>
          </div>
        </section>

        <section className="comparison-section pb-12 md:pb-16">
          <h2 className="text-3xl font-black tracking-normal md:text-4xl">{ch.featureMatrix}</h2>
          <div className="comparison-table-frame mt-7 overflow-x-auto rounded-lg border">
            <table className={tableClass}>
              <thead><tr><th className={thClass}>{ch.featureCol}</th><th className={thClass}>DreamFace</th><th className={thClass}>Higgsfield</th></tr></thead>
              <tbody>
                {[
                  ["Primary focus", "Accessible multimodal creation and marketing workflows", "Cinematic production controls and character consistency"],
                  ["Video generation", "Text-to-video and image-to-video", "Text/image/reference-driven multi-model video generation"],
                  ["Talking avatars", "Dedicated talking-avatar workflow", "Soul ID and documented lip-sync workflows"],
                  ["AI voice / TTS", "Dedicated multilingual voice generation", "Documented TTS, voice, audio, and translation tools"],
                  ["Image tools", "Generation, editing, upscaling, and background removal", "Generation, editing, character, and production tools"],
                  ["Marketing assets", "Curated prompts and creative examples", "Marketing Studio and viral presets; public preset count not confirmed"],
                  ["Cinematic control", "Model-dependent prompt and reference controls", "Cinema Studio with explicit camera and lens workflows"],
                  ["Billing model", "One-time credit packs; no automatic renewal", "Credits through monthly and annual subscriptions; promotional unlimited terms may vary"]
                ].map(([feature, dreamface, higgsfield]) => (
                  <tr key={feature}><td className={`${tdClass} font-black !text-[var(--ob-fg)]`}>{feature}</td><td className={tdClass}>{dreamface}</td><td className={tdClass}>{higgsfield}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="comparison-section comparison-panel py-12 md:py-16">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.14em] text-[var(--ob-accent-teal)]">{ch.purchaseComparison}</p>
              <h2 className="mt-3 text-3xl font-black tracking-normal md:text-4xl">{ch.pricingBillingHeading}</h2>
            </div>
            <p className="max-w-xl text-sm font-medium leading-6 text-[var(--ob-mute)]">DreamFace credit packs are one-time purchases with no automatic renewal. Competitor annual equivalents are shown for comparison; annual plans are billed upfront.</p>
          </div>

          <h3 className="mt-9 text-xl font-black">{ch.dreamfaceCreditPacksHeading}</h3>
          <DreamfaceCreditPacks />

          <h3 className="mt-9 text-xl font-black">Higgsfield individual plans</h3>
          <div className="comparison-table-frame mt-4 overflow-x-auto rounded-lg border">
            <table className={tableClass}>
              <thead><tr><th className={thClass}>{ch.planCol}</th><th className={thClass}>{ch.monthlyCol}</th><th className={thClass}>{ch.annualCol}</th><th className={thClass}>{ch.creditsCol}</th></tr></thead>
              <tbody>
                <tr><td className={`${tdClass} font-black !text-[var(--ob-fg)]`}>Starter</td><td className={tdClass}>$15 / month</td><td className={tdClass}>Check current annual checkout</td><td className={tdClass}>200 credits per month</td></tr>
                <tr><td className={`${tdClass} font-black !text-[var(--ob-fg)]`}>Plus</td><td className={tdClass}>$49 / month</td><td className={tdClass}>Check current annual checkout</td><td className={tdClass}>1,000 credits per month</td></tr>
                <tr><td className={`${tdClass} font-black !text-[var(--ob-fg)]`}>Ultra</td><td className={tdClass}>$129 / month</td><td className={tdClass}>Check current annual checkout</td><td className={tdClass}>3,000 credits per month for the base Ultra configuration</td></tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs font-medium leading-6 text-[var(--ob-mute)]">
            Monthly prices are from Higgsfield&apos;s October 2026 official pricing guide; regional, account, or cohort offers can differ. Promotional unlimited access can be model-specific, time-limited, resolution-limited, and queue-dependent, so it is not treated as a permanent platform-wide entitlement in this comparison.
          </p>
        </section>

        <section className="comparison-section py-12 md:py-16">
          <h2 className="text-3xl font-black tracking-normal md:text-4xl">{ch.useCaseMatrix}</h2>
          <div className="comparison-table-frame mt-7 overflow-x-auto rounded-lg border">
            <table className={tableClass}>
              <thead><tr><th className={thClass}>{ch.scenarioCol}</th><th className={thClass}>{ch.bestFitCol}</th><th className={thClass}>{ch.reasonCol}</th></tr></thead>
              <tbody>
                <tr><td className={`${tdClass} font-black !text-[var(--ob-fg)]`}>Low-commitment multi-model testing</td><td className={tdClass}>DreamFace</td><td className={tdClass}>One-time credit packs support testing the available Studio models with per-generation credit use.</td></tr>
                <tr><td className={`${tdClass} font-black !text-[var(--ob-fg)]`}>Social ads and product explainers</td><td className={tdClass}>DreamFace</td><td className={tdClass}>Templates, talking avatars, voice, images, and video are available in one workflow.</td></tr>
                <tr><td className={`${tdClass} font-black !text-[var(--ob-fg)]`}>Cinematic shot direction</td><td className={tdClass}>Higgsfield</td><td className={tdClass}>Cinema Studio documents explicit camera, lens, and shot-control workflows.</td></tr>
                <tr><td className={`${tdClass} font-black !text-[var(--ob-fg)]`}>Persistent character production</td><td className={tdClass}>Higgsfield</td><td className={tdClass}>Soul ID is designed to maintain a reusable character identity across outputs.</td></tr>
                <tr><td className={`${tdClass} font-black !text-[var(--ob-fg)]`}>Irregular or seasonal creation</td><td className={tdClass}>DreamFace</td><td className={tdClass}>One-time credit packs avoid a recurring commitment.</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="comparison-section comparison-panel py-12 md:py-16">
          <h2 className="text-3xl font-black tracking-normal md:text-4xl">{ch.featureAnalysis}</h2>
          <div className="comparison-analysis-grid mt-8 grid gap-9 md:grid-cols-3">
            <div><h3 className="text-xl font-black">Video synthesis and motion</h3><p className="mt-3 text-sm font-medium leading-7 text-[var(--ob-mute)]">Both platforms route creators to multiple video models. DreamFace keeps text-to-video and image-to-video inside a direct Studio workflow. Higgsfield adds a production layer through Cinema Studio, camera controls, and reference-based character tooling. Higgsfield is the more specialized choice for shot planning. DreamFace is the more accessible choice when the same account also needs images, voice, avatars, and occasional video across different model providers.</p></div>
            <div><h3 className="text-xl font-black">Avatars and audio</h3><p className="mt-3 text-sm font-medium leading-7 text-[var(--ob-mute)]">DreamFace exposes dedicated talking-avatar and AI voice workspaces alongside image and video tools. Higgsfield publicly documents Soul ID, lip sync, text-to-speech, voice features, and multilingual video translation. The distinction is workflow emphasis: DreamFace packages avatar and voice generation as direct creation modes, while Higgsfield connects identity and audio tools to a broader cinematic production system.</p></div>
            <div><h3 className="text-xl font-black">Operational flexibility</h3><p className="mt-3 text-sm font-medium leading-7 text-[var(--ob-mute)]">DreamFace supports one-time credit purchases without automatic renewal. This structure suits creators whose workload changes from week to week. Higgsfield&apos;s published individual structure centers on monthly and annual subscriptions, with materially lower equivalent monthly prices on Plus and Ultra when billed annually. Higgsfield better rewards annual commitment; DreamFace provides more ways to start without one.</p></div>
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
            <Link href={priceHref} className="font-bold underline">{ch.seeDreamfacePricing}</Link>
            <a href="https://higgsfield.ai/pricing" target="_blank" rel="noopener noreferrer nofollow" className="font-bold underline">Higgsfield pricing</a>
            <a href="https://higgsfield.ai/" target="_blank" rel="noopener noreferrer nofollow" className="font-bold underline">Higgsfield product overview</a>
            <a href="https://higgsfield.ai/blog/5-Best-AI-Video-Models-2026-Tested-Compared" target="_blank" rel="noopener noreferrer nofollow" className="font-bold underline">Higgsfield model documentation</a>
          </div>
        </section>
      </article>
    </ComparisonPageShell>
  );
}
