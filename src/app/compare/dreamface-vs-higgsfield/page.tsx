import type { Metadata } from "next";
import { headers } from "next/headers";
import { buildHiggsfieldMetadata, DreamFaceVsHiggsfieldPageContent } from "./page-view";

export async function generateMetadata(): Promise<Metadata> {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return buildHiggsfieldMetadata(requestLocale);
}

export default async function DreamFaceVsHiggsfieldPage() {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return <DreamFaceVsHiggsfieldPageContent locale={requestLocale} />;
}
