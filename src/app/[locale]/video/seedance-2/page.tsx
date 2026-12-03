import { notFound } from "next/navigation";
import { isLocale } from "../../../../i18n/routing";
import { buildSeedance2Metadata, Seedance2PageContent } from "../../../video/seedance-2/page-view";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return buildSeedance2Metadata(locale);
}

export default async function LocalizedSeedancePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <Seedance2PageContent locale={locale} />;
}
