import { defaultLocale, isLocale, type Locale } from "../../../i18n/routing";
import { buildMuseFaqSetA, type MuseVideo2FaqItem } from "./faq-i18n-a";
import { buildMuseFaqSetB } from "./faq-i18n-b";

export type { MuseVideo2FaqItem };

export function getMuseVideo2Faqs(
  rawLocale: string | null | undefined,
  entryCredits4s: number
): readonly MuseVideo2FaqItem[] {
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const setA = buildMuseFaqSetA(entryCredits4s);
  if (locale in setA) {
    return setA[locale as keyof typeof setA];
  }
  const setB = buildMuseFaqSetB(entryCredits4s);
  return setB[locale as keyof typeof setB] ?? setA.en;
}
