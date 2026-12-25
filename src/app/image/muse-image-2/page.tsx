import type { Metadata } from "next";
import { headers } from "next/headers";
import { buildMuseImage2Metadata, MuseImage2PageContent } from "./page-view";

export async function generateMetadata(): Promise<Metadata> {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return buildMuseImage2Metadata(requestLocale);
}

export default async function MuseImage2Page() {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return <MuseImage2PageContent locale={requestLocale} />;
}
