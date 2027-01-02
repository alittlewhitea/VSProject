import { notFound } from "next/navigation";
import { isLocale } from "../../../../i18n/routing";
import { buildKling45Metadata, Kling45PageContent } from "../../../video/kling-4-5/page-view";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return buildKling45Metadata(locale);
}

export default async function LocalizedKling45Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <Kling45PageContent locale={locale} />;
}
