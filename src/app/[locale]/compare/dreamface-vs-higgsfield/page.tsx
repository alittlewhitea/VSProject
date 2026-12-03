import { notFound } from "next/navigation";
import { isLocale } from "../../../../i18n/routing";
import { buildHiggsfieldMetadata, DreamFaceVsHiggsfieldPageContent } from "../../../compare/dreamface-vs-higgsfield/page-view";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return buildHiggsfieldMetadata(locale);
}

export default async function LocalizedDreamFaceVsHiggsfieldPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <DreamFaceVsHiggsfieldPageContent locale={locale} />;
}
