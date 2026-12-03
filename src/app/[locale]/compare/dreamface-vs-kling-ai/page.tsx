import { notFound } from "next/navigation";
import { isLocale } from "../../../../i18n/routing";
import { buildKlingAiMetadata, DreamFaceVsKlingAiPageContent } from "../../../compare/dreamface-vs-kling-ai/page-view";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return buildKlingAiMetadata(locale);
}

export default async function LocalizedDreamFaceVsKlingAiPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <DreamFaceVsKlingAiPageContent locale={locale} />;
}
