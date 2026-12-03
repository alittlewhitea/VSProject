import type { Metadata } from "next";
import { headers } from "next/headers";
import { buildKlingAiMetadata, DreamFaceVsKlingAiPageContent } from "./page-view";

export async function generateMetadata(): Promise<Metadata> {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return buildKlingAiMetadata(requestLocale);
}

export default async function DreamFaceVsKlingAiPage() {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return <DreamFaceVsKlingAiPageContent locale={requestLocale} />;
}
