import { notFound } from "next/navigation";
import { isLocale } from "../../../../i18n/routing";
import { buildHeyGenMetadata, DreamFaceVsHeyGenPageContent } from "../../../compare/dreamface-vs-heygen/page-view";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return buildHeyGenMetadata(locale);
}

export default async function LocalizedDreamFaceVsHeyGenPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <DreamFaceVsHeyGenPageContent locale={locale} />;
}
