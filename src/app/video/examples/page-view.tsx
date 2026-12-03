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
    <main dir={isRtlLocale(locale) ? "rtl" : "ltr"} className="min-h-screen bg-[#f8faff] text-[#1f2430]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <TopNav />
        <section className="py-14 md:py-20">
          <p className="text-xs font-bold uppercase tracking-widest text-[#7554df]">{copy.heroEyebrow}</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight sm:text-5xl">{copy.heroTitle}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#596579]">{copy.heroSubtitle}</p>
          <p className="mt-4 text-sm leading-7 text-[#667084]">
            Reviewed {CONTENT_REVIEWED_AT}. {copy.reviewedNote}
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a href="#text-to-video-examples" className="min-h-11 py-3 font-semibold text-[#6548d0] underline">
              {copy.anchorT2v}
            </a>
            <a href="#image-to-video-examples" className="min-h-11 py-3 font-semibold text-[#6548d0] underline">
              {copy.anchorI2v}
            </a>
          </div>
        </section>
        <VideoEvidence workflow="text-to-video" />
        <VideoEvidence workflow="image-to-video" />
        <section className="border-t py-12">
          <h2 className="text-2xl font-bold">{copy.compareTitle}</h2>
          <p className="mt-4 max-w-3xl leading-8 text-[#596579]">{copy.compareBody}</p>
          <div className="mt-5 flex flex-wrap gap-5">
            <Link href="/video/text-to-video" className="min-h-11 py-3 font-semibold text-[#6548d0] underline">
              {copy.linkT2vGuide}
            </Link>
            <Link href="/video/image-to-video" className="min-h-11 py-3 font-semibold text-[#6548d0] underline">
              {copy.linkI2vGuide}
            </Link>
            <Link href="/avatar/ai-avatar-generator" className="min-h-11 py-3 font-semibold text-[#6548d0] underline">
              {copy.linkAvatarVideos}
            </Link>
          </div>
        </section>
        <SiteFooter />
      </div>
    </main>
  );
}
