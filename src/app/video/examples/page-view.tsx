import type { Metadata } from "next";
import Link from "next/link";
import { TopNav } from "../../../components/top-nav";
import { SiteFooter } from "../../../components/site-footer";
import { VideoEvidence, CONTENT_REVIEWED_AT } from "../../../features/landing-pages/video-evidence";
import { defaultLocale, isRtlLocale, locales } from "../../../i18n/routing";
import { absoluteUrl, siteUrl } from "../../../lib/site-url";
import { getVideoExamplesCopy } from "./i18n";

const pagePath = "/video/examples";

export function buildVideoExamplesMetadata(rawLocale?: string | null): Metadata {
  const { locale, copy } = getVideoExamplesCopy(rawLocale);
  const baseUrl = siteUrl();
  const localizedPath = locale === defaultLocale ? pagePath : `/${locale}${pagePath}`;
  const canonical = absoluteUrl(baseUrl, localizedPath);
  const languages = Object.fromEntries(
    locales.map((code) => [code, absoluteUrl(baseUrl, code === defaultLocale ? pagePath : `/${code}${pagePath}`)])
  );

  return {
    title: { absolute: copy.pageTitle },
    description: copy.pageDescription,
    alternates: { canonical, languages },
    robots: { index: true, follow: true },
    openGraph: {
      title: copy.pageTitle,
      description: copy.pageDescription,
      url: canonical,
      type: "website",
      locale
    }
  };
}

export function VideoExamplesPageContent({ locale: rawLocale }: { locale?: string | null }) {
  const { locale, copy } = getVideoExamplesCopy(rawLocale);
  const baseUrl = siteUrl();
  const localizedPath = locale === defaultLocale ? pagePath : `/${locale}${pagePath}`;
  const canonicalUrl = absoluteUrl(baseUrl, localizedPath);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: copy.pageTitle,
      description: copy.pageDescription,
      url: canonicalUrl,
      inLanguage: locale,
      dateModified: CONTENT_REVIEWED_AT
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "DreamFace", item: absoluteUrl(baseUrl, `/${locale}`) },
        { "@type": "ListItem", position: 2, name: copy.breadcrumbName, item: canonicalUrl }
      ]
    }
  ];

  return (
    <main dir={isRtlLocale(locale) ? "rtl" : "ltr"} className="bg-grid min-h-screen pb-14 text-[var(--ob-fg)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <div className="mx-auto max-w-7xl px-5 pt-4 sm:px-8 md:pt-5">
        <TopNav />
        <section
          className="rounded-[2rem] border border-[var(--ob-line)] px-6 py-12 shadow-[var(--ob-shadow)] md:px-10 md:py-16"
          style={{ background: "var(--ob-hero-bg)" }}
        >
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--ob-accent-teal)]">{copy.heroEyebrow}</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight text-[var(--ob-fg)] sm:text-5xl">{copy.heroTitle}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[var(--ob-mute)]">{copy.heroSubtitle}</p>
          <p className="mt-4 text-sm leading-7 text-[var(--ob-mute)]">
            Reviewed {CONTENT_REVIEWED_AT}. {copy.reviewedNote}
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a href="#text-to-video-examples" className="min-h-11 py-3 font-semibold text-[var(--ob-accent-gold)] underline transition hover:text-[var(--ob-accent-teal)]">
              {copy.anchorT2v}
            </a>
            <a href="#image-to-video-examples" className="min-h-11 py-3 font-semibold text-[var(--ob-accent-gold)] underline transition hover:text-[var(--ob-accent-teal)]">
              {copy.anchorI2v}
            </a>
          </div>
        </section>
        <VideoEvidence workflow="text-to-video" />
        <VideoEvidence workflow="image-to-video" />
        <section className="border-t border-[var(--ob-line)] py-12">
          <h2 className="text-2xl font-bold text-[var(--ob-fg)]">{copy.compareTitle}</h2>
          <p className="mt-4 max-w-3xl leading-8 text-[var(--ob-mute)]">{copy.compareBody}</p>
          <div className="mt-5 flex flex-wrap gap-5">
            <Link href="/video/text-to-video" className="min-h-11 py-3 font-semibold text-[var(--ob-accent-gold)] underline transition hover:text-[var(--ob-accent-teal)]">
              {copy.linkT2vGuide}
            </Link>
            <Link href="/video/image-to-video" className="min-h-11 py-3 font-semibold text-[var(--ob-accent-gold)] underline transition hover:text-[var(--ob-accent-teal)]">
              {copy.linkI2vGuide}
            </Link>
            <Link href="/avatar/ai-avatar-generator" className="min-h-11 py-3 font-semibold text-[var(--ob-accent-gold)] underline transition hover:text-[var(--ob-accent-teal)]">
              {copy.linkAvatarVideos}
            </Link>
          </div>
        </section>
        <SiteFooter />
      </div>
    </main>
  );
}
