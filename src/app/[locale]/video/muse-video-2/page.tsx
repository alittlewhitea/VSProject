import { notFound } from "next/navigation";
import { isLocale } from "../../../../i18n/routing";
import { buildMuseVideo2Metadata, MuseVideo2PageContent } from "../../../video/muse-video-2/page-view";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return buildMuseVideo2Metadata(locale);
}

export default async function LocalizedMuseVideo2Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <MuseVideo2PageContent locale={locale} />;
}
