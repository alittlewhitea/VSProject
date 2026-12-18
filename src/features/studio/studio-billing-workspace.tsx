"use client";

import { useEffect, useState } from "react";
import { NextIntlClientProvider, useLocale, useMessages } from "next-intl";
import { PricingContent } from "../billing/billing-content";
import { loadMessages } from "../../i18n/messages";
import type { Locale } from "../../i18n/routing";

function hasBillingDictionaries(messages: unknown): boolean {
  return Boolean(
    messages &&
      typeof messages === "object" &&
      "billing" in messages &&
      "creditShop" in messages
  );
}

/** Reuse the existing account, checkout, capture and ledger implementation. */
export function StudioBillingWorkspace({ locale, onBalanceChange }: { locale: Locale; onBalanceChange: (balance: number) => void }) {
  const rootLocale = useLocale();
  const rootMessages = useMessages();
  const [localized, setLocalized] = useState({ locale: rootLocale, messages: rootMessages });

  useEffect(() => {
    let cancelled = false;
    loadMessages(locale)
      .then((messages) => {
        if (!cancelled) setLocalized({ locale, messages });
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [locale]);

  const ready = hasBillingDictionaries(localized.messages);

  return (
    <div aria-busy={!ready || localized.locale !== locale}>
      {ready ? (
        <NextIntlClientProvider locale={localized.locale} messages={localized.messages}>
          <PricingContent surface="billing" embedded onBalanceChange={onBalanceChange} />
        </NextIntlClientProvider>
      ) : (
        <div className="min-h-72 animate-pulse rounded-2xl bg-[var(--studio-panel)]" />
      )}
    </div>
  );
}
