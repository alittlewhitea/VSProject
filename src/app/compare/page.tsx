import type { Metadata } from "next";
import { headers } from "next/headers";
import { buildCompareHubMetadata, CompareHubPageContent } from "./page-view";

export async function generateMetadata(): Promise<Metadata> {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return buildCompareHubMetadata(requestLocale);
}

export default async function ComparePage() {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return <CompareHubPageContent locale={requestLocale} />;
}
