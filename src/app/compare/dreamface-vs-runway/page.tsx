import type { Metadata } from "next";
import { headers } from "next/headers";
import { buildRunwayMetadata, DreamFaceVsRunwayPageContent } from "./page-view";

export async function generateMetadata(): Promise<Metadata> {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return buildRunwayMetadata(requestLocale);
}

export default async function DreamFaceVsRunwayPage() {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return <DreamFaceVsRunwayPageContent locale={requestLocale} />;
}
