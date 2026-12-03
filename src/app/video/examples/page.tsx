import type { Metadata } from "next";
import { headers } from "next/headers";
import { buildVideoExamplesMetadata, VideoExamplesPageContent } from "./page-view";

export async function generateMetadata(): Promise<Metadata> {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return buildVideoExamplesMetadata(requestLocale);
}

export default async function VideoExamplesPage() {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  return <VideoExamplesPageContent locale={requestLocale} />;
}
