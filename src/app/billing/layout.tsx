import { headers } from "next/headers";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { loadMessages, pickClientMessages } from "../../i18n/messages";
import { defaultLocale, isLocale } from "../../i18n/routing";

export default async function BillingLayout({ children }: { children: ReactNode }) {
  const requestLocale = (await headers()).get("x-dreamface-locale");
  const locale = isLocale(requestLocale) ? requestLocale : defaultLocale;

  return (
    <NextIntlClientProvider locale={locale} messages={pickClientMessages(await loadMessages(locale))}>
      {children}
    </NextIntlClientProvider>
  );
}
