import type { Metadata } from "next";
import { headers } from "next/headers";
import { buildSeedAudioMetadata, SeedAudio15PageContent } from "./page-view";

export async function generateMetadata(): Promise<Metadata> {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return buildSeedAudioMetadata(requestLocale);
}

export default async function SeedAudio15Page() {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return <SeedAudio15PageContent locale={requestLocale} />;
}
