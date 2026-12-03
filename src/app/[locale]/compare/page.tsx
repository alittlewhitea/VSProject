import { notFound } from "next/navigation";
import { isLocale } from "../../../i18n/routing";
import { buildCompareHubMetadata, CompareHubPageContent } from "../../compare/page-view";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return buildCompareHubMetadata(locale);
}

export default async function LocalizedComparePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <CompareHubPageContent locale={locale} />;
}
