import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { TopNav } from "../../../components/top-nav";
import { SiteFooter } from "../../../components/site-footer";
import { MarketingStudioBar } from "../../../components/marketing-studio-bar";
import { DemoPromptBox } from "../../video/muse-video-2/demo-prompt-box";
import { defaultLocale, locales, type Locale } from "../../../i18n/routing";
import { MUSE_IMAGE_2_PROVIDER, museImage2StudioHref } from "../../../lib/muse-image";
import { museVideo2StudioHref } from "../../../lib/muse-video";
import type { MuseImage2ShowcaseItem } from "../../../lib/muse-image-showcase";
import { absoluteUrl, siteUrl } from "../../../lib/site-url";
import {
  ALL_MUSE_IMAGE_2_SHOWCASE_ITEMS,
  FAL_EDIT_URL,
  FAL_T2I_URL,
  FEATURED_SHOWCASE_ITEMS,
  GALLERY_SHOWCASE_ITEMS,
  getMuseImage2CreditExamples,
  HERO_SHOWCASE,
  META_DEV_MODEL_URL,
  META_RESEARCH_BLOG_URL,
  PAGE_PATH,
  RELEASED_AT,
  SOCIAL_IMAGE_URL,
  UPDATED_AT
} from "./content";
import { getMuseImage2Faqs, type MuseImage2FaqItem } from "./faq-i18n";
import { getMuseImage2PageCopy, type MuseImage2PageCopy } from "./i18n";
import styles from "./page.module.css";

const baseUrl = siteUrl();

export function buildMuseImage2Metadata(rawLocale?: string | null): Metadata {
  const { locale, copy } = getMuseImage2PageCopy(rawLocale);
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
  return buildMuseImage2Metadata(requestLocale);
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
  faqs: readonly MuseImage2FaqItem[];
}) {
  const localizedPath = locale === defaultLocale ? PAGE_PATH : `/${locale}${PAGE_PATH}`;
  const pageUrl = absoluteUrl(baseUrl, localizedPath);
  const imageNodes = ALL_MUSE_IMAGE_2_SHOWCASE_ITEMS.map((item) => ({
    "@type": "ImageObject",
    "@id": `${pageUrl}#showcase-${item.id}`,
    name: item.titleEn,
    description: item.captionEn,
    contentUrl: item.imageUrl,
    width: item.width,
    height: item.height,
    encodingFormat: "image/jpeg",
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
        citation: [META_RESEARCH_BLOG_URL, META_DEV_MODEL_URL, FAL_T2I_URL, FAL_EDIT_URL],
        associatedMedia: imageNodes.map((node) => ({ "@id": node["@id"] }))
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "DreamFace", item: absoluteUrl(baseUrl, `/${locale}`) },
          { "@type": "ListItem", position: 2, name: "AI Image", item: absoluteUrl(baseUrl, "/image/text-to-image") },
          { "@type": "ListItem", position: 3, name: "Muse Image 2", item: pageUrl }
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
      ...imageNodes
    ]
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}

function ShowcaseImageCard({
  item,
  isChinese,
  copy
}: {
  item: MuseImage2ShowcaseItem;
  isChinese: boolean;
  copy: MuseImage2PageCopy;
}) {
  const title = isChinese ? item.titleZh : item.titleEn;
  const tag = isChinese ? item.tagZh : item.tagEn;
  const caption = isChinese ? item.captionZh : item.captionEn;
  return (
    <figure className={styles.showcaseCard} id={`showcase-${item.id}`}>
      <div className={styles.showcaseImgWrap} style={{ aspectRatio: `${item.width} / ${item.height}` }}>
        <img
          src={item.imageUrl}
          alt={title}
          width={item.width}
          height={item.height}
          loading="lazy"
          decoding="async"
        />
      </div>
      <figcaption className={styles.showcaseMeta}>
        <strong>{title}</strong>
        <span className={styles.showcaseTag}>{tag}</span>
      </figcaption>
      <p className={styles.showcaseCaption}>{caption}</p>
      <DemoPromptBox
        prompt={item.prompt}
        studioHref={museImage2StudioHref("text-to-image", {
          ratio: item.aspectRatio,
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

export function MuseImage2PageContent({ locale: rawLocale }: { locale?: Locale | string | null }) {
  const { locale, copy } = getMuseImage2PageCopy(rawLocale);
  const isChinese = locale === "zh-CN" || locale === "zh-TW";
  const homeHref = `/${locale}`;
  const creditRows = getMuseImage2CreditExamples();
  const unitCredits = creditRows[0].credits;
  const faqs = getMuseImage2Faqs(locale, unitCredits);
  const museVideoHref = locale === defaultLocale ? "/video/muse-video-2" : `/${locale}/video/muse-video-2`;

  return (
    <main className={`${styles.page} bg-grid`}>
      <StructuredData locale={locale} pageTitle={copy.pageTitle} pageDescription={copy.pageDescription} faqs={faqs} />
      <div className={styles.shell}>
        <TopNav />

        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <Link href={homeHref}>{copy.breadcrumbHome}</Link>
          <span>/</span>
          <Link href="/image/text-to-image">{copy.breadcrumbImage}</Link>
          <span>/</span>
          <span>Muse Image 2</span>
        </nav>

        <section className={styles.hero} aria-labelledby="muse-image-2-hero-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{copy.eyebrow}</p>
            <h1 id="muse-image-2-hero-title">
              {copy.heroTitlePrefix}
              <span>{copy.heroTitleAccent}</span>
            </h1>
            <p className={styles.heroLead}>{copy.heroLead}</p>
            <p className={styles.heroDescription}>{copy.heroDescription}</p>
            <p className={styles.promoPill}>{copy.highlightPill}</p>
            <div className={styles.actions}>
              <Link href={museImage2StudioHref("text-to-image")} data-growth-cta="muse-image-2-t2i" className={styles.primary}>
                {copy.ctaText} <span aria-hidden="true">↗</span>
              </Link>
              <Link href={museImage2StudioHref("image-to-image")} data-growth-cta="muse-image-2-edit" className={styles.secondary}>
                {copy.ctaEdit}
              </Link>
              <Link href={museVideoHref} data-growth-cta="muse-image-2-video" className={styles.secondary}>
                {copy.ctaVideo}
              </Link>
            </div>
            <p className={styles.availability}>
              {copy.availabilityPrefix}
              <a href={META_RESEARCH_BLOG_URL} target="_blank" rel="noopener noreferrer">{copy.availabilityLinkLabel}</a>
              {" · "}
              <a href={META_DEV_MODEL_URL} target="_blank" rel="noopener noreferrer">{copy.availabilityDevLinkLabel}</a>
            </p>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.visualCard}>
              <div className={styles.visualHeader}>
                <span>
                  <span className={styles.liveDot} aria-hidden="true" />
                  {copy.visualHeaderLabel}
                </span>
                <span className={styles.visualBadge}>{copy.visualBadge}</span>
              </div>
              <div className={styles.heroImageFrame}>
                <img
                  src={HERO_SHOWCASE.imageUrl}
                  alt={isChinese ? HERO_SHOWCASE.titleZh : HERO_SHOWCASE.titleEn}
                  width={HERO_SHOWCASE.width}
                  height={HERO_SHOWCASE.height}
                />
              </div>
              <div className={styles.heroImageCaption}>
                <span>{isChinese ? HERO_SHOWCASE.titleZh : HERO_SHOWCASE.titleEn}</span>
                <Link
                  href={museImage2StudioHref("text-to-image", {
                    ratio: HERO_SHOWCASE.aspectRatio,
                    prompt: HERO_SHOWCASE.prompt
                  })}
                >
                  {copy.visualTryLink}
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="muse-image-2-highlights">
          <div className={styles.sectionHeader}>
            <h2 id="muse-image-2-highlights">{copy.highlightsTitle}</h2>
            <p>{copy.highlightsLead}</p>
          </div>
          <div className={styles.highlightsGrid}>
            {copy.highlights.map(([title, sub, desc]) => (
              <article key={title} className={styles.highlightCard}>
                <h3>{title}</h3>
                <p className={styles.highlightSub}>{sub}</p>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="muse-image-2-featured">
          <div className={styles.sectionHeader}>
            <h2 id="muse-image-2-featured">{copy.featuredTitle}</h2>
            <p>{copy.featuredLead}</p>
          </div>
          <div className={styles.showcaseGrid}>
            {FEATURED_SHOWCASE_ITEMS.map((item) => (
              <ShowcaseImageCard key={item.id} item={item} isChinese={isChinese} copy={copy} />
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="muse-image-2-scaffold">
          <div className={styles.sectionHeader}>
            <h2 id="muse-image-2-scaffold">{copy.promptGuideTitle}</h2>
            <p>{copy.promptGuideLead}</p>
          </div>
          <div className={styles.scaffoldGrid}>
            {copy.promptSteps.map(([heading, body]) => (
              <article key={heading} className={styles.scaffoldCard}>
                <strong>{heading}</strong>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="muse-image-2-gallery">
          <div className={styles.sectionHeader}>
            <h2 id="muse-image-2-gallery">{copy.galleryTitle}</h2>
            <p>{copy.galleryLead}</p>
          </div>
          <div className={styles.showcaseGrid}>
            {GALLERY_SHOWCASE_ITEMS.map((item) => (
              <ShowcaseImageCard key={item.id} item={item} isChinese={isChinese} copy={copy} />
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="muse-image-2-pricing">
          <div className={styles.sectionHeader}>
            <h2 id="muse-image-2-pricing">{copy.pricingTitle}</h2>
            <p>{copy.pricingLead}</p>
          </div>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>{copy.tableWorkflow}</th>
                  <th>{copy.tableCount}</th>
                  <th>{copy.tableFalPrice}</th>
                  <th>{copy.tableDreamFaceCredits}</th>
                </tr>
              </thead>
              <tbody>
                {creditRows.map((row) => (
                  <tr key={`${row.workflow}-${row.count}`}>
                    <td>{row.workflow === "text-to-image" ? copy.tableTextToImage : copy.tableImageToImage}</td>
                    <td>{row.count} {copy.tableImagesUnit}</td>
                    <td>${row.falUsd.toFixed(2)}</td>
                    <td><strong>{row.credits} {copy.tableCreditsUnit}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="muse-image-2-faq">
          <div className={styles.sectionHeader}>
            <h2 id="muse-image-2-faq">{copy.faqTitle}</h2>
            <p>{copy.faqLead}</p>
          </div>
          <div className={styles.faqGrid}>
            {faqs.map(([question, answer]) => (
              <details key={question} className={styles.faqItem} open>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.bottomCta}>
          <h2>{copy.bottomTitle}</h2>
          <p>{copy.bottomLead}</p>
          <div className={styles.bottomActions}>
            <Link href={museImage2StudioHref("text-to-image")} className={styles.primary}>
              {copy.ctaText} <span aria-hidden="true">↗</span>
            </Link>
            <Link href={museImage2StudioHref("image-to-image")} className={styles.secondary}>
              {copy.ctaEdit}
            </Link>
            <Link href={museVideo2StudioHref("image-to-video")} className={styles.secondary}>
              {copy.ctaVideo}
            </Link>
          </div>
        </section>

        <SiteFooter />
      </div>
      <MarketingStudioBar
        locale={locale}
        mode="image"
        provider={MUSE_IMAGE_2_PROVIDER}
        modelName="Meta Muse Image 2"
        promoLabel={`${unitCredits} ${copy.tableCreditsUnit} / img`}
      />
    </main>
  );
}
