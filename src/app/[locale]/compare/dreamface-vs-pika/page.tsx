import { notFound } from "next/navigation";
import { isLocale } from "../../../../i18n/routing";
import { buildPikaMetadata, DreamFaceVsPikaPageContent } from "../../../compare/dreamface-vs-pika/page-view";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return buildPikaMetadata(locale);
}

export default async function LocalizedDreamFaceVsPikaPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <DreamFaceVsPikaPageContent locale={locale} />;
}
