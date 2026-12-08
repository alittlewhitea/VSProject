import { notFound } from "next/navigation";
import { isLocale } from "../../../../i18n/routing";
import { buildHappyWanMetadata, HappyWanPageContent } from "../../../video/happy-wan/page-view";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return buildHappyWanMetadata(locale);
}

export default async function LocalizedHappyWanPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <HappyWanPageContent locale={locale} />;
}
