import { notFound } from "next/navigation";
import { isLocale } from "../../../../i18n/routing";
import { buildMuseImage2Metadata, MuseImage2PageContent } from "../../../image/muse-image-2/page-view";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return buildMuseImage2Metadata(locale);
}

export default async function LocalizedMuseImage2Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <MuseImage2PageContent locale={locale} />;
}
