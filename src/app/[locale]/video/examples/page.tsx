import { notFound } from "next/navigation";
import { isLocale } from "../../../../i18n/routing";
import { buildVideoExamplesMetadata, VideoExamplesPageContent } from "../../../video/examples/page-view";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return buildVideoExamplesMetadata(locale);
}

export default async function LocalizedVideoExamplesPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <VideoExamplesPageContent locale={locale} />;
}
