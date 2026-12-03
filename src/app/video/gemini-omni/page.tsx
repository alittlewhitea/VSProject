import type { Metadata } from "next";
import { headers } from "next/headers";
import { buildGeminiOmniMetadata, GeminiOmniPageContent } from "./page-view";

export async function generateMetadata(): Promise<Metadata> {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return buildGeminiOmniMetadata(requestLocale);
}

export default async function GeminiOmniPage() {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return <GeminiOmniPageContent locale={requestLocale} />;
}
