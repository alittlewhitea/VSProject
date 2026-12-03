import type { Metadata } from "next";
import { headers } from "next/headers";
import { buildHeyGenMetadata, DreamFaceVsHeyGenPageContent } from "./page-view";

export async function generateMetadata(): Promise<Metadata> {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return buildHeyGenMetadata(requestLocale);
}

export default async function DreamFaceVsHeyGenPage() {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return <DreamFaceVsHeyGenPageContent locale={requestLocale} />;
}
