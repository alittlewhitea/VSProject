import { defaultLocale, isLocale, type Locale } from "../../../i18n/routing";
import { buildFaqSetA, type HappyWanFaqItem } from "./faq-i18n-a";
import { buildFaqSetB } from "./faq-i18n-b";

export type { HappyWanFaqItem };

export function getHappyWanFaqs(rawLocale: string | null | undefined, entryCredits4s: number): readonly HappyWanFaqItem[] {
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const setA = buildFaqSetA(entryCredits4s);
  if (locale in setA) {
    return setA[locale as keyof typeof setA];
  }
  const setB = buildFaqSetB(entryCredits4s);
  return setB[locale as keyof typeof setB] ?? setA.en;
}
