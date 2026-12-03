import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { TopNav } from "../../../components/top-nav";
import { SiteFooter } from "../../../components/site-footer";
import { defaultLocale, locales, type Locale } from "../../../i18n/routing";
import { absoluteUrl, siteUrl } from "../../../lib/site-url";
import {
  creditExamples,
  FAL_LANDING_URL,
  FAL_MODEL_URL,
  faqs,
  languageHighlights,
  PAGE_DESCRIPTION,
  PAGE_PATH,
  PAGE_TITLE,
  RELEASED_AT,
  SEED_BLOG_URL,
  SOCIAL_IMAGE_URL,
  specs,
  STUDIO_TRANSLATOR_HREF,
  UPDATED_AT
} from "./content";
import { getSeedAudioArticleCopy } from "./i18n";
import styles from "./page.module.css";

const baseUrl = siteUrl();
const pageUrl = absoluteUrl(baseUrl, PAGE_PATH);

export function buildSeedAudioMetadata(rawLocale?: string | null): Metadata {
  const { locale, copy } = getSeedAudioArticleCopy(rawLocale);
  const localizedPath = locale === defaultLocale ? PAGE_PATH : `/${locale}${PAGE_PATH}`;
  const canonical = absoluteUrl(baseUrl, localizedPath);
  const languages = Object.fromEntries(
    locales.map((code) => [code, absoluteUrl(baseUrl, code === defaultLocale ? PAGE_PATH : `/${code}${PAGE_PATH}`)])
  );
  return {
    title: { absolute: copy.pageTitle },
    description: copy.pageDescription,
    alternates: { canonical, languages },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 }
    },
    openGraph: {
      type: "article",
      publishedTime: RELEASED_AT,
      modifiedTime: UPDATED_AT,
      title: copy.pageTitle,
      description: copy.pageDescription,
      url: canonical,
      siteName: "DreamFace",
      locale,
      images: [{ url: SOCIAL_IMAGE_URL, alt: copy.pageTitle }]
    },
    twitter: {
      card: "summary_large_image",
      title: copy.pageTitle,
      description: copy.pageDescription,
      images: [SOCIAL_IMAGE_URL]
    }
  };
}

export async function generateMetadata(): Promise<Metadata> {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return buildSeedAudioMetadata(requestLocale);
}

function StructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl,
        url: pageUrl,
        name: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        inLanguage: "en",
        datePublished: RELEASED_AT,
        dateModified: UPDATED_AT,
        breadcrumb: { "@id": `${pageUrl}#breadcrumbs` },
        mainEntity: { "@id": `${pageUrl}#guide` }
      },
      {
        "@type": "Article",
        "@id": `${pageUrl}#guide`,
        headline: "Seed Audio 1.5: AI Video Translation, Dubbing in 30 Languages & DreamFace Guide",
        description: PAGE_DESCRIPTION,
        inLanguage: "en",
        datePublished: RELEASED_AT,
        dateModified: UPDATED_AT,
        author: { "@type": "Organization", name: "DreamFace", url: baseUrl },
        publisher: { "@type": "Organization", name: "DreamFace", url: baseUrl },
        mainEntityOfPage: pageUrl,
        image: SOCIAL_IMAGE_URL,
        citation: [SEED_BLOG_URL, FAL_LANDING_URL, FAL_MODEL_URL]
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "DreamFace", item: absoluteUrl(baseUrl, "/en") },
          { "@type": "ListItem", position: 2, name: "AI video", item: absoluteUrl(baseUrl, "/video/text-to-video") },
          { "@type": "ListItem", position: 3, name: "Seed Audio 1.5", item: pageUrl }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: faqs.map(([name, text]) => ({
          "@type": "Question",
          name,
          acceptedAnswer: { "@type": "Answer", text }
        }))
      }
    ]
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}

export function SeedAudio15PageContent({ locale: rawLocale }: { locale?: Locale | string | null }) {
  const { locale, copy } = getSeedAudioArticleCopy(rawLocale);
  const homeHref = `/${locale}`;
  return (
    <main className={`${styles.page} bg-grid`}>
      <StructuredData />
      <div className={styles.shell}>
        <TopNav />

        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <Link href={homeHref}>{copy.breadcrumbHome}</Link>
          <span>/</span>
          <Link href="/video/text-to-video">{copy.breadcrumbVideo}</Link>
          <span>/</span>
          <span>Seed Audio 1.5</span>
        </nav>

        <section className={styles.hero} aria-labelledby="seed-audio-hero-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{copy.eyebrow}</p>
            <h1 id="seed-audio-hero-title">
              {copy.heroTitlePrefix}
              <span>{copy.heroTitleAccent}</span>
            </h1>
            <p className={styles.heroLead}>{copy.heroLead}</p>
            <p className={styles.heroDescription}>{copy.heroDescription}</p>
            <div className={styles.actions}>
              <Link
                href={STUDIO_TRANSLATOR_HREF}
                data-growth-cta="seed-audio-hero-studio"
                className={styles.primary}
              >
                {copy.ctaPrimary} <span aria-hidden="true">↗</span>
              </Link>
              <a href="#languages" className={styles.secondary}>
                {copy.ctaSecondary} ↓
              </a>
            </div>
            <p className={styles.availability}>{copy.availability}</p>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.visualCard}>
              <div className={styles.visualHeader}>
                <span>
                  <span className={styles.liveDot} />
                  DreamFace Studio App
                </span>
                <span>ZERO-FRICTION WORKFLOW</span>
              </div>
              <div className={styles.flowBox}>
                <div className={styles.flowStep}>
                  <div>
                    <strong>1. Drop Chinese or English video</strong>
                    <span>MP4 or MOV · 4s–6 min · auto duration &amp; credit quote</span>
                  </div>
                  <span className="sr-only">Step 1</span>
                  <span className={styles.flowTag}>Auto Check</span>
                </div>
                <div className={styles.flowStep}>
                  <div>
                    <strong>2. Pick any of 30 target languages</strong>
                    <span>Optional glossary term locking or custom UTF-8 .srt</span>
                  </div>
                  <span className={styles.flowTag}>30 Languages</span>
                </div>
                <div className={styles.flowStep}>
                  <div>
                    <strong>3. Download full localized bundle</strong>
                    <span>Original voice timbre + synced cadence + clean audio</span>
                  </div>
                  <span className={styles.flowTag}>4 Files Ready</span>
                </div>
              </div>
              <div className={styles.deliverablePills}>
                <span>🎬 Dubbed MP4 Video</span>
                <span>🎵 Standalone Audio (MP3/WAV/Opus/PCM)</span>
                <span>💬 Target SRT</span>
                <span>📝 Source SRT</span>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.stats} aria-label="Seed Audio 1.5 highlights">
          {[
            ["30", "target languages & regional variants"],
            ["6 min", "maximum single video length (4–360s)"],
            ["4 files", "dubbed video, audio track & 2 SRTs"],
            [`${creditExamples[1].quote.credits}`, "DreamFace credits per 1-minute video"]
          ].map(([value, label]) => (
            <div key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </section>

        <nav className={styles.contents} aria-label="On this page">
          {[
            ["overview", copy.nav.overview],
            ["languages", copy.nav.languages],
            ["specifications", copy.nav.specifications],
            ["pricing", copy.nav.pricing],
            ["how-it-works", copy.nav.howItWorks],
            ["faq", copy.nav.faq]
          ].map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>

        <section id="overview" className={styles.section}>
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>{copy.body.overviewEyebrow}</p>
            <h2>{copy.body.overviewTitle}</h2>
          </div>
          <div className={styles.overview}>
            <p>{copy.body.overviewP1}</p>
            <p>{copy.body.overviewP2}</p>
          </div>
          <div className={styles.featureGrid}>
            {[
              [
                "01 · LIVE IN DREAMFACE",
                "30-language video dubbing in the original voice",
                "Translate Chinese or English speech into 30 target languages while preserving vocal timbre and cadence. Lock brand names with a glossary or supply your own target-language SRT script."
              ],
              [
                "02 · UP TO 6 MINUTES",
                "Long-form timing & dialogue clarity",
                "Handles clips from 4 seconds up to 6 minutes (360s) with optional dialogue enhancement (low, medium, high) to sharpen speech and suppress background noise."
              ],
              [
                "03 · POST-PRODUCTION READY",
                "Video, standalone audio & bilingual SRTs",
                "Every run exports the finished dubbed MP4 alongside a standalone MP3, WAV, PCM, or OGG Opus audio track (up to 48 kHz) plus target and source SRT subtitle files."
              ]
            ].map(([number, heading, copy]) => (
              <article key={number} className={styles.feature}>
                <span>{number}</span>
                <h3>{heading}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="languages" className={styles.section}>
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>{copy.body.languagesEyebrow}</p>
            <h2>{copy.body.languagesTitle}</h2>
            <p>{copy.body.languagesDesc}</p>
          </div>
          <div className={styles.langGrid}>
            {languageHighlights.map((lang) => (
              <div key={lang.code} className={styles.langCard}>
                <span className={styles.langFlag} aria-hidden="true">
                  {lang.flag}
                </span>
                <div>
                  <strong>{lang.label}</strong>
                  <span>
                    {lang.nativeLabel} · <code>{lang.code}</code>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="specifications" className={styles.section}>
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>{copy.body.specsEyebrow}</p>
            <h2>{copy.body.specsTitle}</h2>
            <p>{copy.body.specsDesc}</p>
          </div>
          <div className={styles.tableWrap}>
            <table>
              <caption className="sr-only">{copy.body.specsTitle}</caption>
              <thead>
                <tr>
                  <th scope="col">{copy.body.specCol1}</th>
                  <th scope="col">{copy.body.specCol2}</th>
                </tr>
              </thead>
              <tbody>
                {specs.map(([label, value]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="pricing" className={`${styles.section} ${styles.pricing}`}>
          <div>
            <p className={styles.eyebrow}>{copy.body.pricingEyebrow}</p>
            <h2>{copy.body.pricingTitle}</h2>
            <p>{copy.body.pricingP1}</p>
            <p>{copy.body.pricingP2}</p>
            <div className={styles.actions}>
              <Link
                href={STUDIO_TRANSLATOR_HREF}
                className={styles.primary}
                data-growth-cta="seed-audio-pricing-studio"
              >
                {copy.body.pricingCta} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>

          <aside data-seed-audio-credit-pricing>
            <span>{copy.body.pricingCardTitle}</span>
            <p>
              <strong>{creditExamples[1].quote.credits}</strong> {copy.body.creditsUnit}
            </p>
            <span>{copy.body.pricingCardSub}</span>
            <hr />
            <div className={styles.priceRows}>
              {creditExamples.map((item) => (
                <div key={item.seconds} className={styles.priceRow}>
                  <span>{item.label}</span>
                  <span>
                    <strong>{item.quote.credits}</strong> {copy.body.creditsUnit}
                  </span>
                </div>
              ))}
            </div>
          </aside>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>{copy.body.useCasesEyebrow}</p>
            <h2>{copy.body.useCasesTitle}</h2>
          </div>
          <div className={styles.useCases}>
            {[
              [
                "YouTube, TikTok & Reels",
                "Turn a single English or Chinese video into Spanish, Japanese, Korean, or Portuguese channels while keeping your recognizable voice."
              ],
              [
                "E-commerce & product demos",
                "Localize UGC ads and product walkthroughs for regional storefronts and lock brand names with the built-in glossary."
              ],
              [
                "Courses & tutorials",
                "Translate lectures, onboarding clips, and software guides up to 6 minutes long with clean dialogue enhancement and SRT captions."
              ],
              [
                "Post-production pipelines",
                "Export lossless WAV or 48 kHz OGG Opus stems plus source and target SRT files to drop straight into Premiere, CapCut, or DaVinci."
              ]
            ].map(([heading, copy], idx) => (
              <article key={heading}>
                <span>0{idx + 1}</span>
                <h3>{heading}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="how-it-works" className={styles.section}>
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>{copy.body.stepsEyebrow}</p>
            <h2>{copy.body.stepsTitle}</h2>
          </div>
          <ol className={styles.steps}>
            <li>
              <strong>Upload your MP4 or MOV clip</strong>
              Drop any 4-second to 6-minute video with Chinese or English speech. DreamFace automatically verifies
              duration, frame rate, and exact credit cost.
            </li>
            <li>
              <strong>Tap a target language</strong>
              Pick from quick-select popular languages or all 30 supported locales. Expand Optional Settings only if you
              want glossary terms, custom SRT, or WAV output.
            </li>
            <li>
              <strong>Compare &amp; download all files</strong>
              Toggle between Original and Dubbed playback right in the Studio App, then download your dubbed MP4,
              standalone audio track, and SRT subtitles.
            </li>
          </ol>
          <div className={styles.actions}>
            <Link
              href={STUDIO_TRANSLATOR_HREF}
              className={styles.primary}
              data-growth-cta="seed-audio-steps-studio"
            >
              {copy.body.stepsCta} <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section id="faq" className={styles.section}>
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>{copy.body.faqEyebrow}</p>
            <h2>{copy.body.faqTitle}</h2>
          </div>
          <div className={styles.faqs}>
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.sources} aria-labelledby="seed-audio-sources">
          <div>
            <p className={styles.eyebrow}>{copy.body.sourcesEyebrow}</p>
            <h2 id="seed-audio-sources">{copy.body.sourcesTitle}</h2>
            <p>
              Written by DreamFace. Updated <time dateTime={UPDATED_AT}>December 1, 2026</time>. Model overview and
              capabilities reference ByteDance Seed’s November 30, 2026 release notes and fal’s Seed Audio 1.5
              documentation.
            </p>
            <p>
              <a href={SEED_BLOG_URL} target="_blank" rel="noopener noreferrer">
                ByteDance Seed — Introducing Seed Audio 1.5 ↗
              </a>
              <br />
              <a href={FAL_LANDING_URL} target="_blank" rel="noopener noreferrer">
                fal.ai — Seed Audio 1.5 overview ↗
              </a>
              <br />
              <a href={FAL_MODEL_URL} target="_blank" rel="noopener noreferrer">
                fal.ai — Seed Audio 1.5 Video Translation API ↗
              </a>
            </p>
          </div>

          <div className={styles.related}>
            <h3>Try Seed Audio 1.5 in DreamFace</h3>
            <p>Launch the guided 3-step Video Translator directly inside Studio Apps.</p>
            <Link href={STUDIO_TRANSLATOR_HREF}>
              AI Video Translator (30 Languages) <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/studio?view=apps">
              Explore all Studio Apps <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/video/seedance-2-5-flash">
              Seedance 2.5 Flash Guide <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/video/seedance-2">
              Seedance 2.0 Examples <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <SiteFooter />
      </div>
    </main>
  );
}

export default async function SeedAudio15Page() {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return <SeedAudio15PageContent locale={requestLocale} />;
}
