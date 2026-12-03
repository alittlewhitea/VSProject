import { notFound } from "next/navigation";
import { isLocale } from "../../../../i18n/routing";
import { buildSeedanceFlashMetadata, SeedanceFlashPageContent } from "../../../video/seedance-2-5-flash/page-view";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return buildSeedanceFlashMetadata(locale);
}

export default async function LocalizedSeedanceFlashPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <SeedanceFlashPageContent locale={locale} />;
}
