import { notFound } from "next/navigation";
import { isLocale } from "../../../../i18n/routing";
import { buildRunwayMetadata, DreamFaceVsRunwayPageContent } from "../../../compare/dreamface-vs-runway/page-view";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return buildRunwayMetadata(locale);
}

export default async function LocalizedDreamFaceVsRunwayPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <DreamFaceVsRunwayPageContent locale={locale} />;
}
