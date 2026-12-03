import { notFound } from "next/navigation";
import { isLocale } from "../../../../i18n/routing";
import { buildSeedAudioMetadata, SeedAudio15PageContent } from "../../../video/seed-audio-1-5/page-view";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return buildSeedAudioMetadata(locale);
}

export default async function LocalizedSeedAudio15Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <SeedAudio15PageContent locale={locale} />;
}
