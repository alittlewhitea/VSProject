import type { Metadata } from "next";
import { headers } from "next/headers";
import { buildPikaMetadata, DreamFaceVsPikaPageContent } from "./page-view";

export async function generateMetadata(): Promise<Metadata> {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return buildPikaMetadata(requestLocale);
}

export default async function DreamFaceVsPikaPage() {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return <DreamFaceVsPikaPageContent locale={requestLocale} />;
}
