import type { Metadata } from "next";
import { headers } from "next/headers";
import { buildSeedanceFlashMetadata, SeedanceFlashPageContent } from "./page-view";

export async function generateMetadata(): Promise<Metadata> {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return buildSeedanceFlashMetadata(requestLocale);
}

export default async function SeedanceFlashPage() {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return <SeedanceFlashPageContent locale={requestLocale} />;
}
