import { notFound } from "next/navigation";
import { isLocale } from "../../../../i18n/routing";
import { buildArtlistMetadata, DreamFaceVsArtlistPageContent } from "../../../compare/dreamface-vs-artlist/page-view";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return buildArtlistMetadata(locale);
}

export default async function LocalizedDreamFaceVsArtlistPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <DreamFaceVsArtlistPageContent locale={locale} />;
}
