import type { Metadata } from "next";
import { headers } from "next/headers";
import { buildSeedance2Metadata, Seedance2PageContent } from "./page-view";

export async function generateMetadata(): Promise<Metadata> {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return buildSeedance2Metadata(requestLocale);
}

export default async function SeedancePage() {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return <Seedance2PageContent locale={requestLocale} />;
}
