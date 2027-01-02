"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  defaultLocale,
  getLocaleFromPathname,
  isLocalizedMarketingPath,
  localeLabels,
  locales,
  persistLocalePreference,
  stripLocaleFromPathname,
  withLocalePrefix
} from "../i18n/routing";

const FEATURE_LANDING_PATHS = [
  "/image/text-to-image",
  "/video/image-to-video",
  "/video/text-to-video"
] as const;

const FULL_LOCALE_LANDING_PATHS = [
  "/image/muse-image-2",
  "/video/kling-4-5",
  "/video/muse-video-2",
  "/video/happy-wan",
  "/video/seedance-2",
  "/video/seedance-2-5-flash",
  "/video/seed-audio-1-5",
  "/video/gemini-omni",
  "/video/examples",
  "/compare",
  "/compare/dreamface-vs-artlist",
  "/compare/dreamface-vs-heygen",
  "/compare/dreamface-vs-higgsfield",
  "/compare/dreamface-vs-kling-ai",
  "/compare/dreamface-vs-pika",
  "/compare/dreamface-vs-runway"
] as const;

export function LanguageSwitcher({ theme = "obsidian" }: { theme?: "default" | "obsidian" }) {
  const pathname = usePathname() || "/";
  const searchParams = useSearchParams();
  const activeLocale = getLocaleFromPathname(pathname) || defaultLocale;
  const cleanPathname = stripLocaleFromPathname(pathname);
  const isFeatureLanding = (FEATURE_LANDING_PATHS as readonly string[]).includes(cleanPathname);
  const isFullLocaleLanding = (FULL_LOCALE_LANDING_PATHS as readonly string[]).includes(cleanPathname);
  const availableLocales = isFeatureLanding ? locales.filter((locale) => locale === "en" || locale === "es" || locale === "pt-BR") : locales;
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname, searchParams]);

  useEffect(() => {
    if (!open) return;

    function closeOnOutsideClick(event: MouseEvent) {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  if (!isLocalizedMarketingPath(cleanPathname) && !isFeatureLanding && !isFullLocaleLanding) {
    return null;
  }

  const query = searchParams.toString();
  const hash = typeof window !== "undefined" ? window.location.hash : "";

  const localeHref = (locale: (typeof locales)[number]) =>
    `${(isFeatureLanding || isFullLocaleLanding) && locale === defaultLocale ? cleanPathname : withLocalePrefix(locale, cleanPathname)}${query ? `?${query}` : ""}${hash}`;

  const isObsidian = theme === "obsidian";

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        aria-label={`Language: ${localeLabels[activeLocale]}`}
        aria-expanded={open}
        aria-haspopup="menu"
        title={localeLabels[activeLocale]}
        onClick={() => setOpen((current) => !current)}
        className={`grid place-items-center rounded-full border shadow-sm transition active:scale-95 ${
          isObsidian
            ? `h-9 w-9 sm:h-10 sm:w-10 ${
                open
                  ? "border-[#e9c46a] bg-[var(--ob-surface)] text-[var(--ob-accent-gold)]"
                  : "border-[var(--ob-line)] bg-[var(--ob-chip-bg)] text-[var(--ob-fg)] hover:border-[#e9c46a]"
              }`
            : `h-10 w-10 ${
                open
                  ? "border-[#0ea5e9] bg-[#e8f7ff] text-[#202633] hover:bg-[#f3f9ff]"
                  : "border-black/10 bg-white/90 text-[#202633] hover:bg-[#f3f9ff]"
              }`
        }`}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-[18px] w-[18px]">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
        </svg>
      </button>

      {open ? (
        <div
          role="menu"
          className={`absolute end-0 top-12 z-50 max-h-[70vh] w-48 overflow-y-auto rounded-2xl border p-1.5 ${
            isObsidian
              ? "border-[var(--ob-line)] bg-[var(--ob-nav-menu-bg)] shadow-[var(--ob-shadow)]"
              : "border-black/10 bg-white shadow-[0_18px_52px_rgba(15,23,42,0.20)]"
          }`}
        >
          {availableLocales.map((locale) => {
            const href = localeHref(locale);
            const useHardNavigation = (isFeatureLanding || isFullLocaleLanding) && locale === defaultLocale && activeLocale !== defaultLocale;
            const itemClassName = `flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-bold transition ${
              isObsidian
                ? locale === activeLocale
                  ? "bg-[var(--ob-surface)] text-[var(--ob-accent-gold)]"
                  : "text-[var(--ob-mute)] hover:bg-[var(--ob-surface)] hover:text-[var(--ob-fg)]"
                : locale === activeLocale
                  ? "bg-[#e8f7ff] text-[#0284c7]"
                  : "text-[#485164] hover:bg-[#f6f9fc]"
            }`;
            const itemContent = (
              <>
                <span>{localeLabels[locale]}</span>
                {locale === activeLocale ? (
                  <span aria-hidden="true" className={`h-2 w-2 rounded-full ${isObsidian ? "bg-[#e9c46a]" : "bg-[#0ea5e9]"}`} />
                ) : null}
              </>
            );
            const handleSelect = () => {
              persistLocalePreference(locale);
              setOpen(false);
            };
            if (useHardNavigation) {
              return (
                <a key={locale} role="menuitem" href={href} onClick={handleSelect} className={itemClassName}>
                  {itemContent}
                </a>
              );
            }
            return (
              <Link key={locale} role="menuitem" href={href} onClick={handleSelect} className={itemClassName}>
                {itemContent}
              </Link>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
