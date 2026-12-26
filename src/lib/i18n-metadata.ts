import type { Metadata } from "next";
import { loadMessages } from "../i18n/messages";
import { defaultLocale, isLocale, locales, type Locale } from "../i18n/routing";
import { siteUrl } from "./site-url";

export type MarketingPage = "home" | "price" | "auth" | "billing";

type MetadataCopy = {
  title: string;
  description: string;
};

const pagePath: Record<MarketingPage, string> = {
  home: "/",
  price: "/price",
  auth: "/auth",
  billing: "/billing"
};

const openGraphLocales: Record<Locale, string> = {
  en: "en_US",
  "zh-CN": "zh_CN",
  "zh-TW": "zh_TW",
  "pt-BR": "pt_BR",
  ru: "ru_RU",
  vi: "vi_VN",
  de: "de_DE",
  fr: "fr_FR",
  ja: "ja_JP",
  th: "th_TH",
  nl: "nl_NL",
  he: "he_IL",
  ko: "ko_KR",
  es: "es_ES",
  it: "it_IT",
  ar: "ar_AR"
};

function localizedPath(locale: Locale, page: MarketingPage) {
  const path = pagePath[page];
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

export async function createLocalizedMetadata(rawLocale: string, page: MarketingPage): Promise<Metadata> {
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const messages = await loadMessages(locale);
  const metadataMessages = messages.metadata as Record<MarketingPage, MetadataCopy>;
  const copy = metadataMessages[page] || metadataMessages.home;
  const baseUrl = siteUrl();
  const canonicalPath = localizedPath(locale, page);
  const languages = Object.fromEntries(locales.map((item) => [item, localizedPath(item, page)]));
  const ogImageUrl = `${baseUrl}/images/home-hero-poster.webp`;

  return {
    metadataBase: new URL(baseUrl),
    title: page === "home" ? { absolute: copy.title } : copy.title,
    description: copy.description,
    ...(page === "billing" ? { robots: { index: false, follow: true } } : {}),
    alternates: {
      canonical: canonicalPath,
      languages: {
        ...languages,
        "x-default": localizedPath(defaultLocale, page)
      }
    },
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: canonicalPath,
      type: "website",
      siteName: "DreamFace",
      locale: openGraphLocales[locale],
      alternateLocale: locales.filter((item) => item !== locale).map((item) => openGraphLocales[item]),
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 675,
          alt: copy.title
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
      images: [ogImageUrl]
    }
  };
}
