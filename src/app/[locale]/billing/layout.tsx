import { NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { loadMessages, pickClientMessages } from "../../../i18n/messages";
import { isLocale } from "../../../i18n/routing";

export default async function LocalizedBillingLayout({
  children,
  params
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <NextIntlClientProvider locale={locale} messages={pickClientMessages(await loadMessages(locale))}>
      {children}
    </NextIntlClientProvider>
  );
}
