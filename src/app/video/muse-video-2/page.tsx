import type { Metadata } from "next";
import { headers } from "next/headers";
import { buildMuseVideo2Metadata, MuseVideo2PageContent } from "./page-view";

export async function generateMetadata(): Promise<Metadata> {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return buildMuseVideo2Metadata(requestLocale);
}

export default async function MuseVideo2Page() {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return <MuseVideo2PageContent locale={requestLocale} />;
}
