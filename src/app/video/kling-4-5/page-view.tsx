import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { TopNav } from "../../../components/top-nav";
import { SiteFooter } from "../../../components/site-footer";
import { MarketingStudioBar } from "../../../components/marketing-studio-bar";
import { defaultLocale, locales, type Locale } from "../../../i18n/routing";
import { KLING_45_PROVIDER, kling45StudioHref } from "../../../lib/kling-45";
import { absoluteUrl, siteUrl } from "../../../lib/site-url";
import { DemoPromptBox } from "../muse-video-2/demo-prompt-box";
import styles from "../muse-video-2/page.module.css";
import {
  ALL_KLING_45_DEMOS,
  CORE_DEMO_VIDEOS,
  DIRECTOR_DEMO_VIDEOS,
  FAL_DRAFT_TO_VIDEO_URL,
  FAL_I2V_URL,
  FAL_R2V_URL,
  FAL_T2V_URL,
  getKling45CreditExamples,
  HERO_DEMO_VIDEO,
  KLING_OFFICIAL_URL,
  PAGE_PATH,
  RELEASED_AT,
  SOCIAL_IMAGE_URL,
  SUGGESTED_PROMPT,
  UPDATED_AT,
  type Kling45DemoVideo
} from "./content";
import { getKling45Faqs, type Kling45FaqItem } from "./faq-i18n";
import { getKling45PageCopy, type Kling45PageCopy } from "./i18n";

const baseUrl = siteUrl();

export function buildKling45Metadata(rawLocale?: string | null): Metadata {
  const { locale, copy } = getKling45PageCopy(rawLocale);
  const localizedPath = locale === defaultLocale ? PAGE_PATH : `/${locale}${PAGE_PATH}`;
  const canonical = absoluteUrl(baseUrl, localizedPath);
  const languages = {
    ...Object.fromEntries(
      locales.map((code) => [code, absoluteUrl(baseUrl, code === defaultLocale ? PAGE_PATH : `/${code}${PAGE_PATH}`)])
    ),
    "x-default": absoluteUrl(baseUrl, PAGE_PATH)
  };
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
  return buildKling45Metadata(requestLocale);
}

function StructuredData({
  locale,
  pageTitle,
  pageDescription,
  faqs
}: {
  locale: Locale;
  pageTitle: string;
  pageDescription: string;
  faqs: readonly Kling45FaqItem[];
}) {
  const localizedPath = locale === defaultLocale ? PAGE_PATH : `/${locale}${PAGE_PATH}`;
  const pageUrl = absoluteUrl(baseUrl, localizedPath);
  const videoNodes = ALL_KLING_45_DEMOS.map((item) => ({
    "@type": "MediaObject",
    "@id": `${pageUrl}#demo-${item.id}`,
    name: item.titleEn,
    description: item.captionEn,
    contentUrl: item.videoUrl,
    thumbnailUrl: item.posterUrl,
    encodingFormat: "video/mp4",
    isBasedOn: KLING_OFFICIAL_URL
  }));
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl,
        url: pageUrl,
        name: pageTitle,
        description: pageDescription,
        inLanguage: locale,
        datePublished: RELEASED_AT,
        dateModified: UPDATED_AT,
        breadcrumb: { "@id": `${pageUrl}#breadcrumbs` },
        mainEntity: { "@id": `${pageUrl}#guide` }
      },
      {
        "@type": "Article",
        "@id": `${pageUrl}#guide`,
        headline: pageTitle,
        description: pageDescription,
        inLanguage: locale,
        datePublished: RELEASED_AT,
        dateModified: UPDATED_AT,
        author: { "@type": "Organization", name: "DreamFace", url: baseUrl },
        publisher: { "@type": "Organization", name: "DreamFace", url: baseUrl },
        mainEntityOfPage: pageUrl,
        image: SOCIAL_IMAGE_URL,
        citation: [KLING_OFFICIAL_URL, FAL_T2V_URL, FAL_I2V_URL, FAL_R2V_URL, FAL_DRAFT_TO_VIDEO_URL],
        associatedMedia: videoNodes.map((node) => ({ "@id": node["@id"] }))
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "DreamFace", item: absoluteUrl(baseUrl, `/${locale}`) },
          { "@type": "ListItem", position: 2, name: "AI Video", item: absoluteUrl(baseUrl, "/video/text-to-video") },
          { "@type": "ListItem", position: 3, name: "Kling 4.5 Preview", item: pageUrl }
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
      },
      ...videoNodes
    ]
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}

function DemoVideoCard({
  item,
  isChinese,
  copy
}: {
  item: Kling45DemoVideo;
  isChinese: boolean;
  copy: Kling45PageCopy;
}) {
  const title = isChinese ? item.titleZh : item.titleEn;
  const tag = isChinese ? item.tagZh : item.tagEn;
  const caption = isChinese ? item.captionZh : item.captionEn;
  return (
    <figure className={styles.demoCard} id={`demo-${item.id}`}>
      <div className={styles.demoVideoWrap}>
        <video
          controls
          playsInline
          preload="none"
          poster={item.posterUrl}
          aria-label={title}
        >
          <source src={item.videoUrl} type="video/mp4" />
        </video>
      </div>
      <figcaption className={styles.demoMeta}>
        <strong>{title}</strong>
        <span className={styles.demoTag}>{tag}</span>
      </figcaption>
      <p className={styles.demoCaption}>{caption}</p>
      <DemoPromptBox
        prompt={item.prompt}
        studioHref={kling45StudioHref(item.workflow, {
          duration: "3s",
          resolution: "480p",
          ratio: item.ratio,
          prompt: item.prompt
        })}
        viewLabel={copy.viewPrompt}
        copyLabel={copy.copyPrompt}
        copiedLabel={copy.copiedPrompt}
        tryLabel={copy.tryPromptInStudio}
      />
    </figure>
  );
}

export function Kling45PageContent({ locale: rawLocale }: { locale?: Locale | string | null }) {
  const { locale, copy } = getKling45PageCopy(rawLocale);
  const isChinese = locale === "zh-CN" || locale === "zh-TW";
  const homeHref = `/${locale}`;
  const { rows: creditRows } = getKling45CreditExamples();
  const draft3s = creditRows[0];
  const hd3s = creditRows.find((row) => row.resolution === "1080p" && row.duration === "3s") ?? creditRows[4];
  const faqs = getKling45Faqs(locale, draft3s.credits, hd3s.credits);
  const museHref = locale === defaultLocale ? "/video/muse-video-2" : `/${locale}/video/muse-video-2`;
  const happyWanHref = locale === defaultLocale ? "/video/happy-wan" : `/${locale}/video/happy-wan`;

  return (
    <main className={`${styles.page} bg-grid`}>
      <StructuredData locale={locale} pageTitle={copy.pageTitle} pageDescription={copy.pageDescription} faqs={faqs} />
      <div className={styles.shell}>
        <TopNav />

        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <Link href={homeHref}>{copy.breadcrumbHome}</Link>
          <span>/</span>
          <Link href="/video/text-to-video">{copy.breadcrumbVideo}</Link>
          <span>/</span>
          <span>Kling 4.5 Preview</span>
        </nav>

        <section className={styles.hero} aria-labelledby="kling-4-5-hero-title">
          <div className={styles.heroCopy}>
            <p className={`${styles.eyebrow} inline-flex items-center gap-2`}>
              <img
                src="/model-logos/kling.webp"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5 rounded-md bg-white/95 object-contain p-0.5 shadow-sm"
              />
              <span>{copy.eyebrow}</span>
            </p>
            <h1 id="kling-4-5-hero-title">
              {copy.heroTitlePrefix}
              <span>{copy.heroTitleAccent}</span>
            </h1>
            <p className={styles.heroLead}>{copy.heroLead}</p>
            <p className={styles.heroDescription}>{copy.heroDescription}</p>
            <p className={styles.promoPill}>{copy.promoBanner}</p>
            <div className={styles.actions}>
              <Link href={kling45StudioHref("text-to-video")} data-growth-cta="kling-4-5-t2v" className={styles.primary}>
                {copy.ctaText} <span aria-hidden="true">↗</span>
              </Link>
              <Link href={kling45StudioHref("image-to-video")} data-growth-cta="kling-4-5-i2v" className={styles.secondary}>
                {copy.ctaImage}
              </Link>
              <Link href={kling45StudioHref("reference-to-video")} data-growth-cta="kling-4-5-r2v" className={styles.secondary}>
                {copy.ctaReference}
              </Link>
            </div>
            <p className={styles.availability}>
              {copy.availability} <a href="#faq">{copy.jumpToFaq}</a>
            </p>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.visualCard}>
              <div className={styles.visualHeader}>
                <span>
                  <img
                    src="/model-logos/kling.webp"
                    alt=""
                    width={18}
                    height={18}
                    className="h-[18px] w-[18px] rounded bg-white/95 object-contain p-0.5"
                  />
                  <span className={styles.liveDot} />
                  {copy.visualHeader}
                </span>
                <span className={styles.visualBadge}>{copy.visualBadge}</span>
              </div>
              <div className={styles.heroVideoFrame}>
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={HERO_DEMO_VIDEO.posterUrl}
                  aria-label={isChinese ? HERO_DEMO_VIDEO.titleZh : HERO_DEMO_VIDEO.titleEn}
                >
                  <source src={HERO_DEMO_VIDEO.videoUrl} type="video/mp4" />
                </video>
              </div>
              <div className={styles.heroVideoCaption}>
                <span>{copy.heroDemoNote}</span>
                <a href="#examples">{copy.nav.examples} ↓</a>
              </div>
              <div className={styles.flowBox}>
                {copy.flowSteps.map((step) => (
                  <div key={step.title} className={styles.flowStep}>
                    <div>
                      <strong>{step.title}</strong>
                      <span>{step.subtitle}</span>
                    </div>
                    <span className={styles.flowTag}>{step.tag}</span>
                  </div>
                ))}
              </div>
              <div className={styles.deliverablePills}>
                {copy.visualPills.map((pill) => (
                  <span key={pill}>{pill}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.stats} aria-label="Kling 4.5 Preview highlights">
          {copy.stats.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </section>

        <nav className={styles.contents} aria-label="On this page">
          {[
            ["examples", copy.nav.examples],
            ["draft-mode", copy.nav.draftMode],
            ["capabilities", copy.nav.capabilities],
            ["specifications", copy.nav.specifications],
            ["pricing", copy.nav.pricing],
            ["prompt-guide", copy.nav.promptGuide],
            ["faq", copy.nav.faq]
          ].map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>

        <section id="examples" className={styles.section} data-kling-4-5-examples>
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>{copy.examplesEyebrow}</p>
            <h2>{copy.examplesTitle}</h2>
            <p>{copy.examplesDesc}</p>
          </div>
          <h3 className={styles.demoSubheading}>{copy.examplesCoreTitle}</h3>
          <div className={styles.demoGridThree}>
            {CORE_DEMO_VIDEOS.map((item) => (
              <DemoVideoCard key={item.id} item={item} isChinese={isChinese} copy={copy} />
            ))}
          </div>
          <h3 className={styles.demoSubheading}>{copy.examplesDirectorTitle}</h3>
          <div className={styles.demoGrid}>
            {DIRECTOR_DEMO_VIDEOS.map((item) => (
              <DemoVideoCard key={item.id} item={item} isChinese={isChinese} copy={copy} />
            ))}
          </div>
          <p className={styles.demoNote}>
            {copy.examplesSourceNote}{" "}
            <a href={KLING_OFFICIAL_URL} target="_blank" rel="noopener noreferrer">
              kling.ai/feature/kling-4-5-preview ↗
            </a>
          </p>
        </section>

        <section id="draft-mode" className={styles.section}>
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>{copy.draftEyebrow}</p>
            <h2>{copy.draftTitle}</h2>
          </div>
          <div className={styles.overview}>
            <p>{copy.draftP1}</p>
            <p>{copy.draftP2}</p>
          </div>
          <div className={styles.featureGrid}>
            {copy.features.map((feature) => (
              <article key={feature.number} className={styles.feature}>
                <span>{feature.number}</span>
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="capabilities" className={styles.section}>
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>{copy.capabilitiesEyebrow}</p>
            <h2>{copy.capabilitiesTitle}</h2>
            <p>{copy.capabilitiesDesc}</p>
          </div>
          <div className={styles.useCases}>
            {copy.useCases.map((item, index) => (
              <article key={item.title}>
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="specifications" className={styles.section}>
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>{copy.specsEyebrow}</p>
            <h2>{copy.specsTitle}</h2>
            <p>{copy.specsDesc}</p>
          </div>
          <div className={styles.tableWrap}>
            <table>
              <caption className="sr-only">{copy.specsTitle}</caption>
              <thead>
                <tr>
                  <th scope="col">{copy.specCol1}</th>
                  <th scope="col">{copy.specCol2}</th>
                </tr>
              </thead>
              <tbody>
                {copy.specs.map(([label, value]) => (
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
            <p className={styles.eyebrow}>{copy.pricingEyebrow}</p>
            <h2>{copy.pricingTitle}</h2>
            <p>{copy.pricingP1}</p>
            <p>{copy.pricingP2}</p>
            <div className={styles.actions}>
              <Link href={kling45StudioHref("text-to-video")} className={styles.primary} data-growth-cta="kling-4-5-pricing-cta">
                {copy.pricingCta} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
          <aside data-kling-4-5-pricing-card>
            <span>{copy.pricingCardTitle}</span>
            <span className={styles.pricingPromoTag}>{copy.pricingCardPromoTag}</span>
            <p>
              <strong>{draft3s.credits}</strong> {copy.creditsUnit}
            </p>
            <span>{copy.pricingCardSub}</span>
            <hr />
            <div className={styles.priceRows}>
              {creditRows.map((row) => (
                <div key={`${row.resolution}-${row.duration}`} className={styles.priceRow}>
                  <span>
                    {row.resolution} · {row.duration}
                    {row.tier === "hook"
                      ? ` (${copy.hookTierBadge})`
                      : row.tier === "entry"
                        ? ` (${copy.entryTierBadge})`
                        : row.tier === "hd"
                          ? ` (${copy.hdTierBadge})`
                          : ""}
                  </span>
                  <span>
                    {row.credits} {copy.creditsUnit}{" "}
                    <span className={styles.priceRowMuted}>(${row.falUsd.toFixed(3)} API)</span>
                  </span>
                </div>
              ))}
            </div>
          </aside>
        </section>

        <section id="prompt-guide" className={styles.section}>
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>{copy.promptEyebrow}</p>
            <h2>{copy.promptTitle}</h2>
            <p>{copy.promptDesc}</p>
          </div>
          <ol className={styles.steps}>
            {copy.steps.map((step) => (
              <li key={step.title}>
                <strong>{step.title}</strong>
                {step.body}
              </li>
            ))}
          </ol>
          <div className={styles.promptCard}>
            <span>{copy.promptCardLabel}</span>
            <h3>{copy.promptCardTitle}</h3>
            <p>“{SUGGESTED_PROMPT}”</p>
            <div className={styles.actions}>
              <Link
                href={kling45StudioHref("text-to-video", { duration: "3s", resolution: "480p", prompt: SUGGESTED_PROMPT })}
                className={styles.primary}
                data-growth-cta="kling-4-5-prompt-cta"
              >
                {copy.promptCta} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>

        <section id="faq" className={styles.section} data-kling-4-5-faq>
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>{copy.faqEyebrow}</p>
            <h2>{copy.faqTitle}</h2>
            <p>{copy.faqDesc}</p>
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

        <section className={styles.sources} aria-labelledby="kling-4-5-sources-title">
          <div>
            <p className={styles.eyebrow}>{copy.sourcesEyebrow}</p>
            <h2 id="kling-4-5-sources-title">{copy.sourcesTitle}</h2>
            <p>{copy.sourcesBody}</p>
            <p>
              <a href={KLING_OFFICIAL_URL} target="_blank" rel="noopener noreferrer">
                {copy.sourceOfficialLabel}
              </a>
              <br />
              <a href={FAL_T2V_URL} target="_blank" rel="noopener noreferrer">
                {copy.sourceFalT2v}
              </a>
              <br />
              <a href={FAL_I2V_URL} target="_blank" rel="noopener noreferrer">
                {copy.sourceFalI2v}
              </a>
              <br />
              <a href={FAL_R2V_URL} target="_blank" rel="noopener noreferrer">
                {copy.sourceFalR2v}
              </a>
              <br />
              <a href={FAL_DRAFT_TO_VIDEO_URL} target="_blank" rel="noopener noreferrer">
                {copy.sourceFalDraft}
              </a>
            </p>
          </div>
          <div className={styles.related}>
            <h3>{copy.relatedTitle}</h3>
            <p>{copy.relatedDesc}</p>
            <Link href={kling45StudioHref("text-to-video")}>
              {copy.relatedT2v} <span aria-hidden="true">↗</span>
            </Link>
            <Link href={kling45StudioHref("image-to-video")}>
              {copy.relatedI2v} <span aria-hidden="true">↗</span>
            </Link>
            <Link href={kling45StudioHref("reference-to-video")}>
              {copy.relatedR2v} <span aria-hidden="true">↗</span>
            </Link>
            <Link href={museHref}>
              {copy.relatedMuse} <span aria-hidden="true">↗</span>
            </Link>
            <Link href={happyWanHref}>
              {copy.relatedHappyWan} <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <SiteFooter />
      </div>
      <MarketingStudioBar
        locale={locale}
        provider={KLING_45_PROVIDER}
        modelName="Kling 4.5 Preview"
        defaultDuration="3s"
        defaultResolution="480p"
        promoLabel={copy.visualBadge}
      />
    </main>
  );
}

export default async function Kling45Page() {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return <Kling45PageContent locale={requestLocale} />;
}
