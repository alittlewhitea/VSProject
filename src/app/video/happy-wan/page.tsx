import type { Metadata } from "next";
import { headers } from "next/headers";
import { buildHappyWanMetadata, HappyWanPageContent } from "./page-view";

export async function generateMetadata(): Promise<Metadata> {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return buildHappyWanMetadata(requestLocale);
}

export default async function HappyWanPage() {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return <HappyWanPageContent locale={requestLocale} />;
}
