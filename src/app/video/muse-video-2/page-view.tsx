import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { TopNav } from "../../../components/top-nav";
import { SiteFooter } from "../../../components/site-footer";
import { MarketingStudioBar } from "../../../components/marketing-studio-bar";
import { defaultLocale, locales, type Locale } from "../../../i18n/routing";
import { MUSE_VIDEO_2_PROVIDER, museVideo2StudioHref } from "../../../lib/muse-video";
import { absoluteUrl, siteUrl } from "../../../lib/site-url";
import {
  ALL_MUSE_VIDEO_2_DEMOS,
  FAL_I2V_URL,
  FAL_R2V_URL,
  FAL_T2V_URL,
  getMuseVideo2CreditExamples,
  HERO_DEMO_VIDEO,
  META_RESEARCH_BLOG_URL,
  PAGE_PATH,
  RELEASED_AT,
  RESEARCH_DEMO_VIDEOS,
  SOCIAL_IMAGE_URL,
  SUGGESTED_PROMPT,
  UPDATED_AT,
  WORKFLOW_DEMO_VIDEOS,
  type MuseVideo2DemoVideo
} from "./content";
import { DemoPromptBox } from "./demo-prompt-box";
import { getMuseVideo2Faqs, type MuseVideo2FaqItem } from "./faq-i18n";
import { getMuseVideo2PageCopy, type MuseVideo2PageCopy } from "./i18n";
import styles from "./page.module.css";

const baseUrl = siteUrl();

export function buildMuseVideo2Metadata(rawLocale?: string | null): Metadata {
  const { locale, copy } = getMuseVideo2PageCopy(rawLocale);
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
  return buildMuseVideo2Metadata(requestLocale);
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
  faqs: readonly MuseVideo2FaqItem[];
}) {
  const localizedPath = locale === defaultLocale ? PAGE_PATH : `/${locale}${PAGE_PATH}`;
  const pageUrl = absoluteUrl(baseUrl, localizedPath);
  const videoNodes = ALL_MUSE_VIDEO_2_DEMOS.map((item) => ({
    "@type": "MediaObject",
    "@id": `${pageUrl}#demo-${item.id}`,
    name: item.titleEn,
    description: item.captionEn,
    contentUrl: item.videoUrl,
    thumbnailUrl: item.posterUrl,
    encodingFormat: "video/mp4",
    isBasedOn: META_RESEARCH_BLOG_URL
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
        citation: [META_RESEARCH_BLOG_URL, FAL_T2V_URL, FAL_I2V_URL, FAL_R2V_URL],
        associatedMedia: videoNodes.map((node) => ({ "@id": node["@id"] }))
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "DreamFace", item: absoluteUrl(baseUrl, `/${locale}`) },
          { "@type": "ListItem", position: 2, name: "AI Video", item: absoluteUrl(baseUrl, "/video/text-to-video") },
          { "@type": "ListItem", position: 3, name: "Muse Video 2", item: pageUrl }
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
  item: MuseVideo2DemoVideo;
  isChinese: boolean;
  copy: MuseVideo2PageCopy;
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
      {item.prompt ? (
        <DemoPromptBox
          prompt={item.prompt}
          studioHref={museVideo2StudioHref(item.workflow || "text-to-video", {
            duration: "4s",
            resolution: "720p",
            prompt: item.prompt
          })}
          viewLabel={copy.viewPrompt}
          copyLabel={copy.copyPrompt}
          copiedLabel={copy.copiedPrompt}
          tryLabel={copy.tryPromptInStudio}
        />
      ) : null}
    </figure>
  );
}

export function MuseVideo2PageContent({ locale: rawLocale }: { locale?: Locale | string | null }) {
  const { locale, copy } = getMuseVideo2PageCopy(rawLocale);
  const isChinese = locale === "zh-CN" || locale === "zh-TW";
  const homeHref = `/${locale}`;
  const { promoActive, rows: creditRows } = getMuseVideo2CreditExamples();
  const entry4s = creditRows[0];
  const faqs = getMuseVideo2Faqs(locale, entry4s.credits);
  const happyWanHref = locale === defaultLocale ? "/video/happy-wan" : `/${locale}/video/happy-wan`;
  const examplesHref = locale === defaultLocale ? "/video/examples" : `/${locale}/video/examples`;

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
          <span>Muse Video 2</span>
        </nav>

        <section className={styles.hero} aria-labelledby="muse-video-2-hero-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{copy.eyebrow}</p>
            <h1 id="muse-video-2-hero-title">
              {copy.heroTitlePrefix}
              <span>{copy.heroTitleAccent}</span>
            </h1>
            <p className={styles.heroLead}>{copy.heroLead}</p>
            <p className={styles.heroDescription}>{copy.heroDescription}</p>
            <p className={styles.promoPill}>{copy.promoBanner}</p>
            <div className={styles.actions}>
              <Link href={museVideo2StudioHref("text-to-video")} data-growth-cta="muse-video-2-t2v" className={styles.primary}>
                {copy.ctaText} <span aria-hidden="true">↗</span>
              </Link>
              <Link href={museVideo2StudioHref("image-to-video")} data-growth-cta="muse-video-2-i2v" className={styles.secondary}>
                {copy.ctaImage}
              </Link>
              <Link href={museVideo2StudioHref("reference-to-video")} data-growth-cta="muse-video-2-r2v" className={styles.secondary}>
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

        <section className={styles.stats} aria-label="Muse Video 2 highlights">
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
            ["overview", copy.nav.overview],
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

        <section id="examples" className={styles.section} data-muse-video-2-examples>
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>{copy.examplesEyebrow}</p>
            <h2>{copy.examplesTitle}</h2>
            <p>{copy.examplesDesc}</p>
          </div>
          <h3 className={styles.demoSubheading}>{copy.examplesWorkflowTitle}</h3>
          <div className={styles.demoGridThree}>
            {WORKFLOW_DEMO_VIDEOS.map((item) => (
              <DemoVideoCard key={item.id} item={item} isChinese={isChinese} copy={copy} />
            ))}
          </div>
          <h3 className={styles.demoSubheading}>{copy.examplesResearchTitle}</h3>
          <div className={styles.demoGrid}>
            {RESEARCH_DEMO_VIDEOS.map((item) => (
              <DemoVideoCard key={item.id} item={item} isChinese={isChinese} copy={copy} />
            ))}
          </div>
          <p className={styles.demoNote}>
            {copy.examplesSourceNote}{" "}
            <a href={META_RESEARCH_BLOG_URL} target="_blank" rel="noopener noreferrer">
              research.meta.ai/blog/muse-video2-and-image2 ↗
            </a>
          </p>
        </section>

        <section id="overview" className={styles.section}>
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>{copy.overviewEyebrow}</p>
            <h2>{copy.overviewTitle}</h2>
          </div>
          <div className={styles.overview}>
            <p>{copy.overviewP1}</p>
            <p>{copy.overviewP2}</p>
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
              <Link href={museVideo2StudioHref("text-to-video")} className={styles.primary} data-growth-cta="muse-video-2-pricing-cta">
                {copy.pricingCta} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
          <aside data-muse-video-2-pricing-card>
            <span>{copy.pricingCardTitle}</span>
            <span className={styles.pricingPromoTag}>{copy.pricingCardPromoTag}</span>
            <p>
              <strong>{entry4s.credits}</strong> {copy.creditsUnit}
            </p>
            <span>{copy.pricingCardSub}</span>
            <hr />
            <div className={styles.priceRows}>
              {creditRows.map((row) => (
                <div key={`${row.resolution}-${row.duration}`} className={styles.priceRow}>
                  <span>
                    {row.resolution} · {row.duration}
                    {row.tier === "entry" ? ` (${copy.entryTierBadge})` : ""}
                  </span>
                  <span>
                    {row.credits} {copy.creditsUnit}{" "}
                    <span className={styles.priceRowMuted}>(${row.falUsd.toFixed(2)} API)</span>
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
                href={museVideo2StudioHref("text-to-video", { duration: "4s", resolution: "720p", prompt: SUGGESTED_PROMPT })}
                className={styles.primary}
                data-growth-cta="muse-video-2-prompt-cta"
              >
                {copy.promptCta} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>

        <section id="faq" className={styles.section} data-muse-video-2-faq>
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

        <section className={styles.sources} aria-labelledby="muse-video-2-sources-title">
          <div>
            <p className={styles.eyebrow}>{copy.sourcesEyebrow}</p>
            <h2 id="muse-video-2-sources-title">{copy.sourcesTitle}</h2>
            <p>{copy.sourcesBody}</p>
            <p>
              <a href={META_RESEARCH_BLOG_URL} target="_blank" rel="noopener noreferrer">
                {copy.sourceBlogLabel}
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
            </p>
          </div>
          <div className={styles.related}>
            <h3>{copy.relatedTitle}</h3>
            <p>{copy.relatedDesc}</p>
            <Link href={museVideo2StudioHref("text-to-video")}>
              {copy.relatedT2v} <span aria-hidden="true">↗</span>
            </Link>
            <Link href={museVideo2StudioHref("image-to-video")}>
              {copy.relatedI2v} <span aria-hidden="true">↗</span>
            </Link>
            <Link href={museVideo2StudioHref("reference-to-video")}>
              {copy.relatedR2v} <span aria-hidden="true">↗</span>
            </Link>
            <Link href={happyWanHref}>
              {copy.relatedHappyWan} <span aria-hidden="true">↗</span>
            </Link>
            <Link href={examplesHref}>
              {copy.relatedExamples} <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <SiteFooter />
      </div>
      <MarketingStudioBar
        locale={locale}
        provider={MUSE_VIDEO_2_PROVIDER}
        modelName="Meta Muse Video 2"
        defaultResolution="720p"
        promoLabel={promoActive ? `${copy.visualBadge} · ${entry4s.credits} ${copy.creditsUnit}` : `${entry4s.credits} ${copy.creditsUnit}`}
      />
    </main>
  );
}

export default async function MuseVideo2Page() {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return <MuseVideo2PageContent locale={requestLocale} />;
}
