import type { Metadata } from "next";
import Link from "next/link";
import { ShowcaseVideo } from "../../../components/showcase-video";
import { SiteFooter } from "../../../components/site-footer";
import { TopNav } from "../../../components/top-nav";
import { defaultLocale, isRtlLocale, locales } from "../../../i18n/routing";
import { absoluteUrl, siteUrl } from "../../../lib/site-url";
import { getSeedance2Copy } from "./i18n";
import { seedanceExamples, seedanceFaq, type SeedanceExample } from "./seedance-2-data";

const pagePath = "/video/seedance-2";
const generatorHref = "/studio?mode=video&workflow=text-to-video&provider=seedance-video";

export function buildSeedance2Metadata(rawLocale?: string | null): Metadata {
  const { locale, copy } = getSeedance2Copy(rawLocale);
  const baseUrl = siteUrl();
  const localizedPath = locale === defaultLocale ? pagePath : `/${locale}${pagePath}`;
  const canonical = absoluteUrl(baseUrl, localizedPath);
  const languages = Object.fromEntries(
    locales.map((code) => [code, absoluteUrl(baseUrl, code === defaultLocale ? pagePath : `/${code}${pagePath}`)])
  );

  return {
    title: { absolute: copy.pageTitle },
    description: copy.pageDescription,
    keywords: [
      "Seedance 2.0",
      "Seedance AI",
      "Seedance AI Video",
      "Seedance Examples",
      "Seedance Storytelling",
      "Seedance Meme",
      "Seedance Video Generator",
      "Cinematic AI Video",
      "AI Storytelling",
      "Movie Scene AI"
    ],
    alternates: { canonical, languages },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      url: canonical,
      title: copy.pageTitle,
      description: copy.pageDescription,
      siteName: "Dreamface",
      locale,
      images: [
        {
          url: absoluteUrl(baseUrl, "/images/seedance-2/seedance-2-storyboard-to-film-poster.webp"),
          width: 1280,
          height: 720,
          alt: "Seedance 2.0 storyboard to cinematic film example"
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: copy.pageTitle,
      description: copy.pageDescription,
      images: [absoluteUrl(baseUrl, "/images/seedance-2/seedance-2-storyboard-to-film-poster.webp")]
    }
  };
}

function Heading({
  eyebrow,
  title,
  description,
  light = false
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <p className={`text-xs font-black uppercase tracking-[0.22em] ${light ? "text-[#e9c46a]" : "text-[var(--ob-accent-teal)]"}`}>
        {eyebrow}
      </p>
      <h2 className={`mt-4 text-3xl font-black leading-tight tracking-tight sm:text-5xl ${light ? "text-[#faf3e1]" : "text-[var(--ob-fg)]"}`}>
        {title}
      </h2>
      {description ? (
        <p className={`mt-5 text-base leading-7 sm:text-lg ${light ? "text-[#faf3e1]/75" : "text-[var(--ob-mute)]"}`}>{description}</p>
      ) : null}
    </div>
  );
}

function ExampleDetails({ example, dark }: { example: SeedanceExample; dark: boolean }) {
  return (
    <details
      className={`mt-6 rounded-2xl border p-1 ${
        dark
          ? "border-[#e9c46a]/20 bg-white/5 open:bg-white/10"
          : "border-[var(--ob-line)] bg-[var(--ob-surface)] open:bg-[var(--ob-surface)]"
      }`}
    >
      <summary
        className={`cursor-pointer list-none rounded-xl px-4 py-3 text-sm font-black marker:hidden ${
          dark ? "text-[#faf3e1]" : "text-[var(--ob-fg)]"
        }`}
      >
        <span className="flex items-center justify-between gap-4">
          {example.detailsTitle}
          <span aria-hidden="true" className={`text-xl ${dark ? "text-[#e9c46a]" : "text-[var(--ob-accent-gold)]"}`}>
            +
          </span>
        </span>
      </summary>
      <div
        className={`border-t px-4 py-4 text-sm leading-6 ${
          dark ? "border-white/10 text-[#faf3e1]/75" : "border-[var(--ob-line)] text-[var(--ob-mute)]"
        }`}
      >
        {example.detailsKind === "prompt" && typeof example.details === "string" ? <p>“{example.details}”</p> : null}
        {example.detailsKind === "workflow" && Array.isArray(example.details) ? (
          <div className="grid gap-2 sm:grid-cols-4">
            {example.details.map((item, index) => (
              <div
                key={item}
                className={`relative rounded-xl px-3 py-4 text-center font-black ${
                  dark ? "bg-white/10 text-[#faf3e1]" : "border border-[var(--ob-line)] bg-[var(--ob-card)] text-[var(--ob-fg)]"
                }`}
              >
                {item}
                {index < example.details.length - 1 ? (
                  <span className="absolute -bottom-4 left-1/2 z-10 -translate-x-1/2 sm:-right-3 sm:bottom-auto sm:left-auto sm:top-1/2 sm:translate-x-0 sm:-translate-y-1/2">
                    ↓
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </details>
  );
}

function StructuredData({
  locale,
  pageTitle,
  pageDescription,
  faqItems
}: {
  locale: string;
  pageTitle: string;
  pageDescription: string;
  faqItems: readonly { question: string; answer: string }[];
}) {
  const baseUrl = siteUrl();
  const localizedPath = locale === defaultLocale ? pagePath : `/${locale}${pagePath}`;
  const canonicalUrl = absoluteUrl(baseUrl, localizedPath);
  const graph = [
    {
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: pageTitle,
      description: pageDescription,
      inLanguage: locale
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl(baseUrl, "/") },
        { "@type": "ListItem", position: 2, name: "Seedance 2.0", item: canonicalUrl }
      ]
    },
    {
      "@type": "FAQPage",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer }
      }))
    },
    ...seedanceExamples.map((example) => ({
      "@type": "VideoObject",
      name: example.title,
      description: example.description,
      thumbnailUrl: absoluteUrl(baseUrl, example.poster),
      contentUrl: example.videoUrl,
      uploadDate: example.uploadDate,
      duration: example.duration
    }))
  ];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }}
    />
  );
}

export function Seedance2PageContent({ locale: rawLocale }: { locale?: string | null }) {
  const { locale, copy } = getSeedance2Copy(rawLocale);
  const hero = seedanceExamples[2];
  const mergedFaq = seedanceFaq.map((item, idx) =>
    copy.keyFaqs[idx] ? { question: copy.keyFaqs[idx][0], answer: copy.keyFaqs[idx][1] } : item
  );
  const flashHref = locale === defaultLocale ? "/video/seedance-2-5-flash" : `/${locale}/video/seedance-2-5-flash`;

  return (
    <main dir={isRtlLocale(locale) ? "rtl" : "ltr"} className="bg-grid min-h-screen pb-14 text-[var(--ob-fg)]">
      <StructuredData
        locale={locale}
        pageTitle={copy.pageTitle}
        pageDescription={copy.pageDescription}
        faqItems={mergedFaq}
      />
      <div className="mx-auto max-w-[1540px] px-3 pb-2 pt-3 sm:px-4 sm:pb-4 sm:pt-4 md:px-8 md:pt-5">
        <TopNav />

        <section
          className="relative overflow-hidden rounded-[2rem] border border-[#e9c46a]/25 px-5 pb-7 pt-10 text-[#faf3e1] shadow-[var(--ob-shadow)] sm:px-10 sm:pb-10 sm:pt-14 lg:px-14 lg:pt-16"
          style={{ background: "var(--ob-seed-bg)" }}
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(ellipse_at_top,rgba(233,196,106,0.2),transparent_58%)]" />
          <div className="relative mx-auto max-w-5xl text-center">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#e9c46a]">{copy.heroEyebrow}</p>
            <h1 className="mt-5 text-4xl font-black leading-[0.98] tracking-tight text-[#faf3e1] sm:text-6xl lg:text-7xl">{copy.heroTitle}</h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[#faf3e1]/80 sm:text-lg">{copy.heroSubtitle}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href={generatorHref}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#e9c46a] px-6 py-3 text-sm font-black text-[#0f1c22] shadow-[0_12px_28px_rgba(233,196,106,0.28)] transition hover:bg-[#f0d285]"
              >
                {copy.ctaTryGenerator}
              </Link>
              <a
                href="#examples"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#faf3e1]/30 bg-[#0f1c22]/30 px-6 py-3 text-sm font-black text-[#faf3e1] transition hover:bg-[#faf3e1]/10"
              >
                {copy.ctaWatchExamples}
              </a>
            </div>
          </div>
          <div className="relative mx-auto mt-11 max-w-6xl">
            <ShowcaseVideo
              src={hero.videoUrl}
              poster={hero.poster}
              label="Seedance 2.0 storyboard to film example"
              priority
              className="rounded-[1.25rem] border-[#e9c46a]/25 shadow-[0_32px_100px_rgba(0,0,0,0.55)]"
            />
          </div>
          <div className="relative mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#faf3e1]/15 bg-[#faf3e1]/15 sm:grid-cols-4">
            {copy.capabilities.map((item) => (
              <div key={item} className="bg-[#0f1c22]/85 px-4 py-4 text-center text-xs font-black text-[#faf3e1]/85 sm:py-5">
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1280px] py-16 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Heading eyebrow={copy.whatEyebrow} title={copy.whatTitle} />
            <div>
              <p className="text-xl font-bold leading-9 text-[var(--ob-fg)] sm:text-2xl">{copy.whatLead}</p>
              <p className="mt-7 text-sm font-black uppercase tracking-[0.18em] text-[var(--ob-mute)]">{copy.whatUsedFor}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {copy.popularDirections.map((item) => (
                  <span key={item} className="rounded-full border border-[var(--ob-line)] bg-[var(--ob-chip-bg)] px-4 py-2 text-sm font-bold text-[var(--ob-fg)]">
                    {item}
                  </span>
                ))}
              </div>
              <p className="mt-8 border-l-2 border-[#2a9d8f] pl-5 text-sm leading-7 text-[var(--ob-mute)]">{copy.whatNote}</p>
            </div>
          </div>
        </section>

        <section id="examples" className="scroll-mt-28 space-y-5">
          {seedanceExamples.map((example, index) => {
            const dark = index % 2 === 0;
            return (
              <article
                key={example.id}
                className={`overflow-hidden rounded-[2rem] px-5 py-9 sm:px-9 sm:py-12 lg:px-12 lg:py-16 ${
                  dark ? "border border-[#e9c46a]/20 text-[#faf3e1] shadow-[var(--ob-shadow)]" : "card"
                }`}
                style={dark ? { background: "linear-gradient(145deg, #0f1c22 0%, #19303a 58%, #1e3b46 100%)" } : undefined}
              >
                <div className="grid items-center gap-9 lg:grid-cols-[1.18fr_0.82fr] lg:gap-14">
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <ShowcaseVideo
                      src={example.videoUrl}
                      poster={example.poster}
                      label={`${example.title} Seedance 2.0 example`}
                      className={dark ? "border-white/15" : "border-[var(--ob-line)]"}
                    />
                  </div>
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <p className={`text-xs font-black uppercase tracking-[0.22em] ${dark ? "text-[#e9c46a]" : "text-[var(--ob-accent-teal)]"}`}>
                      {example.eyebrow}
                    </p>
                    <h2
                      className={`mt-4 text-3xl font-black leading-tight tracking-tight sm:text-5xl ${
                        dark ? "text-[#faf3e1]" : "text-[var(--ob-fg)]"
                      }`}
                    >
                      {example.title}
                    </h2>
                    <p className={`mt-5 text-base leading-7 ${dark ? "text-[#faf3e1]/75" : "text-[var(--ob-mute)]"}`}>{example.description}</p>
                    <p
                      className={`mt-5 border-l-2 pl-4 text-sm font-bold leading-6 ${
                        dark ? "border-[#e9c46a] text-[#faf3e1]/90" : "border-[#2a9d8f] text-[var(--ob-fg)]"
                      }`}
                    >
                      {example.highlight}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {example.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-full border px-3 py-1.5 text-xs font-bold ${
                            dark
                              ? "border-white/15 bg-white/[0.08] text-[#faf3e1]/80"
                              : "border-[var(--ob-line)] bg-[var(--ob-surface)] text-[var(--ob-mute)]"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <ExampleDetails example={example} dark={dark} />
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        <section className="mx-auto max-w-[1280px] py-16 sm:py-24">
          <Heading eyebrow={copy.stepsEyebrow} title={copy.stepsTitle} description={copy.stepsDescription} />
          <div className="mt-12 grid gap-3 sm:grid-cols-4">
            {copy.creatorSteps.map((step, index) => (
              <div key={step} className="card relative rounded-2xl px-5 py-8 text-center">
                <span className="text-xs font-black text-[var(--ob-accent-gold)]">0{index + 1}</span>
                <h3 className="mt-4 text-2xl font-black text-[var(--ob-fg)]">{step}</h3>
                {index < copy.creatorSteps.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-5 left-1/2 z-10 -translate-x-1/2 text-xl font-black text-[var(--ob-accent-teal)] sm:-right-3 sm:bottom-auto sm:left-auto sm:top-1/2 sm:translate-x-0 sm:-translate-y-1/2"
                  >
                    →
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </section>

        <section
          className="rounded-[2rem] border border-[#e9c46a]/20 px-5 py-14 text-[#faf3e1] shadow-[var(--ob-shadow)] sm:px-10 sm:py-20 lg:px-14"
          style={{ background: "linear-gradient(135deg, #13232b 0%, #1d3c47 55%, #172f38 100%)" }}
        >
          <Heading eyebrow={copy.categoriesEyebrow} title={copy.categoriesTitle} description={copy.categoriesDescription} light />
          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4">
            {copy.categories.map((item, index) => (
              <article
                key={item}
                className="min-h-36 rounded-2xl border border-white/[0.12] bg-white/[0.05] p-5 transition hover:border-[#e9c46a]/60 hover:bg-white/[0.09]"
              >
                <span className="text-xs font-black text-[#e9c46a]">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-8 text-base font-black leading-6 text-[#faf3e1] sm:text-lg">{item}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-[1280px] gap-10 py-16 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Heading eyebrow={copy.workflowEyebrow} title={copy.workflowTitle} />
            <div className="mt-8 grid grid-cols-2 gap-3">
              {copy.workflowSteps.map((item, index) => (
                <div key={item} className="card rounded-2xl p-5">
                  <span className="text-xs font-black text-[var(--ob-accent-gold)]">0{index + 1}</span>
                  <p className="mt-4 font-black text-[var(--ob-fg)]">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div
            className="rounded-[2rem] border border-[#e9c46a]/20 p-5 text-[#faf3e1] shadow-[var(--ob-shadow)] sm:p-8"
            style={{ background: "linear-gradient(145deg, #0f1c22 0%, #1a333d 100%)" }}
          >
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#e9c46a]">{copy.exchangeLabel}</p>
            {[
              ["User", "Make this feel like a movie trailer."],
              ["AI", "Done."],
              ["User", "Add dramatic camera movement."],
              ["AI", "Updated Scene"]
            ].map(([speaker, text]) => (
              <div
                key={`${speaker}-${text}`}
                className={`mt-4 max-w-[88%] rounded-2xl px-5 py-4 ${
                  speaker === "AI" ? "ml-auto bg-[#e9c46a] text-[#0f1c22]" : "border border-white/10 bg-white/[0.08] text-[#faf3e1]"
                }`}
              >
                <p className="text-[11px] font-black uppercase tracking-[0.12em] opacity-70">{speaker}</p>
                <p className="mt-2 text-sm font-bold leading-6">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="card rounded-[2rem] px-5 py-14 sm:px-10 sm:py-20 lg:px-14">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <Heading eyebrow={copy.whyEyebrow} title={copy.whyTitle} description={copy.whyDescription} />
            <div className="grid gap-3 sm:grid-cols-2">
              {copy.creatorReasons.map(([title, description], index) => (
                <article key={title} className="rounded-2xl border border-[var(--ob-line)] bg-[var(--ob-surface)] p-6">
                  <span className="text-xs font-black text-[var(--ob-accent-gold)]">0{index + 1}</span>
                  <h3 className="mt-4 text-lg font-black text-[var(--ob-fg)]">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[var(--ob-mute)]">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div
            className="rounded-[2rem] border border-[#e9c46a]/30 px-6 py-14 text-center text-[#faf3e1] shadow-[var(--ob-shadow)] sm:px-12 sm:py-20"
            style={{ background: "linear-gradient(135deg, #264653 0%, #195e56 54%, #a43316 100%)" }}
          >
            <h2 className="text-3xl font-black tracking-tight text-[#faf3e1] sm:text-6xl">{copy.bottomCtaTitle}</h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#faf3e1]/85 sm:text-lg">{copy.bottomCtaDescription}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href={generatorHref}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#e9c46a] px-6 py-3 text-sm font-black text-[#0f1c22] shadow-[0_12px_28px_rgba(233,196,106,0.28)] transition hover:bg-[#f0d285]"
              >
                {copy.bottomCtaPrimary}
              </Link>
              <Link
                href="/studio?view=home"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#faf3e1]/35 bg-[#0f1c22]/25 px-6 py-3 text-sm font-black text-[#faf3e1] transition hover:bg-[#faf3e1]/15"
              >
                {copy.bottomCtaSecondary}
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[960px] border-t border-[var(--ob-line)] py-16 sm:py-20">
          <Heading eyebrow={copy.faqEyebrow} title={copy.faqTitle} />
          <div className="mt-9 divide-y divide-[var(--ob-line)] border-y border-[var(--ob-line)]">
            {mergedFaq.map((item, idx) => (
              <details key={item.question} className="group py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-base font-black text-[var(--ob-fg)] marker:hidden sm:text-lg">
                  {item.question}
                  <span aria-hidden="true" className="shrink-0 text-xl text-[var(--ob-accent-gold)] transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="max-w-3xl pb-6 pr-10 text-sm leading-7 text-[var(--ob-mute)] sm:text-base">
                  <p>{item.answer}</p>
                  {seedanceFaq[idx]?.question === "How does Dreamface support AI video creation?" ? (
                    <Link href={generatorHref} className="mt-3 inline-flex font-black text-[var(--ob-accent-gold)] hover:underline">
                      {copy.faqOpenStudio}
                    </Link>
                  ) : null}
                </div>
              </details>
            ))}
          </div>
        </section>

        <aside className="card mb-8 rounded-3xl px-6 py-7 sm:px-10">
          <p className="text-xs font-black uppercase tracking-widest text-[var(--ob-accent-teal)]">{copy.asideEyebrow}</p>
          <h2 className="mt-3 text-2xl font-bold text-[var(--ob-fg)]">{copy.asideTitle}</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--ob-mute)]">{copy.asideDescription}</p>
          <Link href={flashHref} className="mt-3 inline-flex min-h-11 items-center font-bold text-[var(--ob-accent-gold)] underline transition hover:text-[var(--ob-accent-teal)]">
            {copy.asideLink}
          </Link>
        </aside>
        <SiteFooter />
      </div>
    </main>
  );
}
