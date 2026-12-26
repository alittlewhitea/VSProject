import { headers } from "next/headers";
import type { Metadata } from "next";
import { resolveRequestLocale } from "../../i18n/locale-preference";
import { shouldNoIndexStudioParams, type SearchParameters } from "../../lib/search-url-policy";
import { absoluteUrl, siteUrl } from "../../lib/site-url";
import { StudioPageClient } from "./studio-client";
import {loadStudioMessages} from "../../lib/studio-message-loader";

export const dynamic = "force-dynamic";

export async function generateMetadata({ searchParams }: { searchParams: Promise<SearchParameters> }): Promise<Metadata> {
  const params = await searchParams;
  const title = "AI Creative Studio";
  const description = "Create AI images, videos, avatars, voiceovers, and music in the DreamFace creative workspace.";
  return {
    title,
    description,
    ...(shouldNoIndexStudioParams(params) ? { robots: { index: false, follow: true } } : {}),
    alternates: { canonical: absoluteUrl(siteUrl(), "/studio") },
    openGraph: { title: `${title} | DreamFace`, description, type: "website" }
  };
}

export default async function StudioPage() {
  const locale = resolveRequestLocale(await headers());
  return <StudioPageClient initialLocale={locale} initialMessages={await loadStudioMessages(locale)} initialPricingTime={Date.now()} />;
}
