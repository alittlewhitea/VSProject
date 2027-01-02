import type { Metadata } from "next";
import { headers } from "next/headers";
import { buildKling45Metadata, Kling45PageContent } from "./page-view";

export async function generateMetadata(): Promise<Metadata> {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return buildKling45Metadata(requestLocale);
}

export default async function Kling45Page() {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return <Kling45PageContent locale={requestLocale} />;
}
