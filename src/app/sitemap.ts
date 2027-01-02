import type { MetadataRoute } from "next";
import { defaultLocale, locales, type Locale } from "../i18n/routing";
import { galleryItemPath, mapGalleryRow } from "../lib/gallery";
import { isCleanGalleryRow } from "../lib/gallery-health";
import { fetchPublishedGalleryItems } from "../lib/gallery-server";
import { LEGAL_DOCUMENTS } from "../lib/legal";
import { absoluteUrl, siteUrl } from "../lib/site-url";

const COMPARISON_VERIFIED_DATE = "2026-12-26";

// Only include public, canonical marketing pages. Authentication and billing
// pages are user-flow pages rather than search landing pages.
const localizedMarketingPaths = ["/", "/price"] as const;

function localizedPath(locale: Locale, path: string) {
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

function defaultRootLocalizedPath(locale: Locale, path: string) {
  return locale === defaultLocale ? path : `/${locale}${path}`;
}

function localizedAlternates(baseUrl: string, path: string) {
  return {
    languages: {
      ...Object.fromEntries(locales.map((locale) => [locale, absoluteUrl(baseUrl, localizedPath(locale, path))])),
      "x-default": absoluteUrl(baseUrl, localizedPath(defaultLocale, path))
    }
  };
}

function buildAllLocaleEntries(
  baseUrl: string,
  path: string,
  options: { lastModified: string; changeFrequency: "daily" | "weekly" | "monthly"; priority: number }
): MetadataRoute.Sitemap {
  const alternates = {
    languages: {
      ...Object.fromEntries(
        locales.map((code) => [code, absoluteUrl(baseUrl, defaultRootLocalizedPath(code, path))])
      ),
      "x-default": absoluteUrl(baseUrl, path)
    }
  };
  return locales.map((locale) => ({
    url: absoluteUrl(baseUrl, defaultRootLocalizedPath(locale, path)),
    lastModified: options.lastModified,
    changeFrequency: options.changeFrequency,
    priority: options.priority,
    alternates
  }));
}

function buildTriLocaleLandingEntries(
  baseUrl: string,
  path: string,
  enLastModified: string,
  localizedLastModified: string
): MetadataRoute.Sitemap {
  const alternates = {
    languages: {
      en: absoluteUrl(baseUrl, path),
      es: absoluteUrl(baseUrl, `/es${path}`),
      "pt-BR": absoluteUrl(baseUrl, `/pt-BR${path}`),
      "x-default": absoluteUrl(baseUrl, path)
    }
  };
  return ["", "/es", "/pt-BR"].map((prefix) => ({
    url: absoluteUrl(baseUrl, `${prefix}${path}`),
    lastModified: prefix ? localizedLastModified : enLastModified,
    changeFrequency: "monthly" as const,
    priority: 0.85,
    alternates
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteUrl();
  const rows = await fetchPublishedGalleryItems({ limit: 200, featuredFirst: false }).catch(() => []);
  const galleryUrls = rows
    .filter((row) => isCleanGalleryRow(row))
    .map((row) => {
      const item = mapGalleryRow(row);
      const lastModified = item.publishedAt || item.createdAt;
      return {
        url: absoluteUrl(baseUrl, galleryItemPath(item)),
        ...(lastModified ? { lastModified } : {}),
        changeFrequency: "weekly" as const,
        priority: item.isFeatured ? 0.8 : 0.7
      };
    });
  const legalUrls = LEGAL_DOCUMENTS.map((document) => ({
    url: absoluteUrl(baseUrl, `/legal/${document.slug}`),
    changeFrequency: "yearly" as const,
    priority: 0.3
  }));
  const localizedMarketingUrls: MetadataRoute.Sitemap = localizedMarketingPaths.flatMap((path) =>
    locales.map((locale) => ({
      url: absoluteUrl(baseUrl, localizedPath(locale, path)),
      changeFrequency: path === "/" ? ("daily" as const) : ("weekly" as const),
      priority: path === "/" ? 1 : 0.9,
      alternates: localizedAlternates(baseUrl, path)
    }))
  );

  const comparePaths = [
    "/compare",
    "/compare/dreamface-vs-higgsfield",
    "/compare/dreamface-vs-runway",
    "/compare/dreamface-vs-kling-ai",
    "/compare/dreamface-vs-pika",
    "/compare/dreamface-vs-artlist",
    "/compare/dreamface-vs-heygen"
  ];

  const staticUrls: MetadataRoute.Sitemap = [
    { url: absoluteUrl(baseUrl, "/avatar/ai-avatar-generator"), lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.85 },
    ...buildAllLocaleEntries(baseUrl, "/video/examples", { lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.85 }),
    ...buildTriLocaleLandingEntries(baseUrl, "/video/text-to-video", "2026-11-10", "2026-10-29"),
    ...buildTriLocaleLandingEntries(baseUrl, "/image/text-to-image", "2026-12-26", "2026-10-27"),
    ...buildTriLocaleLandingEntries(baseUrl, "/video/image-to-video", "2026-11-10", "2026-10-27"),
    {
      url: absoluteUrl(baseUrl, "/studio"),
      changeFrequency: "weekly",
      priority: 0.95
    },
    {
      url: absoluteUrl(baseUrl, "/gallery"),
      changeFrequency: "daily",
      priority: 0.9
    },
    ...buildAllLocaleEntries(baseUrl, "/video/gemini-omni", { lastModified: "2026-11-10", changeFrequency: "monthly", priority: 0.85 }),
    ...buildAllLocaleEntries(baseUrl, "/video/seedance-2", { lastModified: "2026-07-16", changeFrequency: "monthly", priority: 0.85 }),
    ...buildAllLocaleEntries(baseUrl, "/video/seedance-2-5-flash", { lastModified: "2026-11-16", changeFrequency: "weekly", priority: 0.85 }),
    ...buildAllLocaleEntries(baseUrl, "/video/seed-audio-1-5", { lastModified: "2026-12-01", changeFrequency: "weekly", priority: 0.85 }),
    ...buildAllLocaleEntries(baseUrl, "/video/happy-wan", { lastModified: "2026-12-22", changeFrequency: "weekly", priority: 0.88 }),
    ...buildAllLocaleEntries(baseUrl, "/video/kling-4-5", { lastModified: "2027-01-02", changeFrequency: "weekly", priority: 0.9 }),
    ...buildAllLocaleEntries(baseUrl, "/video/muse-video-2", { lastModified: "2026-12-22", changeFrequency: "weekly", priority: 0.88 }),
    ...buildAllLocaleEntries(baseUrl, "/image/muse-image-2", { lastModified: "2026-12-25", changeFrequency: "weekly", priority: 0.88 }),
    {
      url: absoluteUrl(baseUrl, "/about"),
      changeFrequency: "monthly",
      priority: 0.6
    },
    ...comparePaths.flatMap((path) =>
      buildAllLocaleEntries(baseUrl, path, {
        lastModified: COMPARISON_VERIFIED_DATE,
        changeFrequency: "monthly",
        priority: path === "/compare" ? 0.78 : 0.82
      })
    )
  ];

  return [
    ...localizedMarketingUrls,
    ...staticUrls,
    ...legalUrls,
    ...galleryUrls
  ];
}
