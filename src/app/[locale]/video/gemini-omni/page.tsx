import { notFound } from "next/navigation";
import { isLocale } from "../../../../i18n/routing";
import { buildGeminiOmniMetadata, GeminiOmniPageContent } from "../../../video/gemini-omni/page-view";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return buildGeminiOmniMetadata(locale);
}

export default async function LocalizedGeminiOmniPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <GeminiOmniPageContent locale={locale} />;
}
