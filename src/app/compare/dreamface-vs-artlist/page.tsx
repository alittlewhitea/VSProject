import type { Metadata } from "next";
import { headers } from "next/headers";
import { buildArtlistMetadata, DreamFaceVsArtlistPageContent } from "./page-view";

export async function generateMetadata(): Promise<Metadata> {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return buildArtlistMetadata(requestLocale);
}

export default async function DreamFaceVsArtlistPage() {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return <DreamFaceVsArtlistPageContent locale={requestLocale} />;
}
