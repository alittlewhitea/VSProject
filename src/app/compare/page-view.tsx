import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "../../components/site-footer";
import { TopNav } from "../../components/top-nav";
import { absoluteUrl, siteUrl } from "../../lib/site-url";
import {
  buildCompareAlternates,
  getCompareCopy,
  localizeCompareHref,
  type CompetitorKey
} from "./i18n";

const HUB_PATH = "/compare";

const COMPETITOR_SLUGS: { key: CompetitorKey; path: string }[] = [
  { key: "higgsfield", path: "/compare/dreamface-vs-higgsfield" },
  { key: "runway", path: "/compare/dreamface-vs-runway" },
  { key: "kling-ai", path: "/compare/dreamface-vs-kling-ai" },
  { key: "pika", path: "/compare/dreamface-vs-pika" },
  { key: "artlist", path: "/compare/dreamface-vs-artlist" },
  { key: "heygen", path: "/compare/dreamface-vs-heygen" }
];

export function buildCompareHubMetadata(rawLocale?: string | null): Metadata {
  const { locale, copy } = getCompareCopy(rawLocale);
  const alternates = buildCompareAlternates(HUB_PATH, locale);

  return {
    title: copy.hub.pageTitle,
    description: copy.hub.pageDescription,
    alternates,
    openGraph: {
      title: copy.hub.ogTitle,
      description: copy.hub.ogDescription,
      type: "website",
      url: alternates.canonical,
      locale
    }
  };
}

export function CompareHubPageContent({ locale: rawLocale }: { locale?: string | null }) {
  const { locale, dir, copy } = getCompareCopy(rawLocale);
  const baseUrl = siteUrl();
  const hubUrl = absoluteUrl(baseUrl, localizeCompareHref(locale, HUB_PATH));

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: copy.hub.pageTitle,
    url: hubUrl,
    description: copy.hub.pageDescription,
    hasPart: COMPETITOR_SLUGS.map(({ key, path }) => ({
      "@type": "WebPage",
      name: copy.hub.cards[key].title,
      url: absoluteUrl(baseUrl, localizeCompareHref(locale, path))
    }))
  };

  return (
    <main dir={dir} className="bg-grid min-h-screen pb-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <div className="mx-auto max-w-6xl px-4 pt-4 md:px-8 md:pt-5">
        <TopNav />

        <section className="px-1 py-12 md:px-4 md:py-20">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-[var(--ob-accent-teal)]">{copy.hub.eyebrow}</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight tracking-normal text-[var(--ob-fg)] md:text-6xl">
            {copy.hub.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base font-medium leading-8 text-[var(--ob-mute)] md:text-lg">
            {copy.hub.subtitle}
          </p>
        </section>

        <section className="border-y border-[var(--ob-line)] py-8">
          <div className="grid gap-5">
            {COMPETITOR_SLUGS.map(({ key, path }) => {
              const card = copy.hub.cards[key];
              const href = localizeCompareHref(locale, path);
              return (
                <Link
                  key={key}
                  href={href}
                  className="card grid gap-6 rounded-2xl p-6 transition hover:-translate-y-0.5 hover:border-[#e9c46a]/55 md:grid-cols-[1fr_auto] md:items-center md:p-8"
                >
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.14em] text-[var(--ob-accent-teal)]">{copy.hub.categoryLabel}</p>
                    <h2 className="mt-3 text-2xl font-black tracking-normal text-[var(--ob-fg)] md:text-3xl">{card.title}</h2>
                    <p className="mt-3 max-w-3xl text-sm font-medium leading-7 text-[var(--ob-mute)]">{card.description}</p>
                  </div>
                  <span className="text-sm font-black text-[var(--ob-accent-gold)]">{copy.hub.readComparison}</span>
                </Link>
              );
            })}
          </div>
        </section>

        <SiteFooter />
      </div>
    </main>
  );
}
