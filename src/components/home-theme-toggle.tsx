"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "dreamface.studio.appearance";
type Theme = "dark" | "light";

const LABELS: Record<string, [string, string]> = {
  en: ["Switch to light appearance", "Switch to dark appearance"],
  "zh-CN": ["切换为浅色模式", "切换为深色模式"],
  "zh-TW": ["切換為淺色模式", "切換為深色模式"],
  es: ["Cambiar a modo claro", "Cambiar a modo oscuro"],
  "pt-BR": ["Mudar para modo claro", "Mudar para modo escuro"],
  fr: ["Passer en mode clair", "Passer en mode sombre"],
  de: ["Zum hellen Modus wechseln", "Zum dunklen Modus wechseln"],
  ja: ["ライトモードに切り替え", "ダークモードに切り替え"],
  ko: ["밝은 모드로 전환", "어두운 모드로 전환"],
  ar: ["التبديل إلى الوضع الفاتح", "التبديل إلى الوضع الداكن"],
  he: ["מעבר למצב בהיר", "מעבר למצב כהה"],
  it: ["Passa alla modalità chiara", "Passa alla modalità scura"],
  nl: ["Lichte modus inschakelen", "Donkere modus inschakelen"],
  ru: ["Включить светлую тему", "Включить тёмную тему"],
  th: ["เปลี่ยนเป็นโหมดสว่าง", "เปลี่ยนเป็นโหมดมืด"],
  vi: ["Chuyển sang chế độ sáng", "Chuyển sang chế độ tối"]
};

function resolveTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  const attr = document.documentElement.dataset.studioTheme;
  if (attr === "light" || attr === "dark") return attr;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    /* ignore storage errors */
  }
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

export function HomeThemeToggle({ locale }: { locale: string }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTheme(resolveTheme());

    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const onMediaChange = () => {
      if (!document.documentElement.dataset.studioTheme) {
        setTheme(mq.matches ? "light" : "dark");
      }
    };
    const onSync = () => setTheme(resolveTheme());

    mq.addEventListener("change", onMediaChange);
    window.addEventListener("storage", onSync);
    window.addEventListener("dreamface:studio-appearance", onSync);
    return () => {
      mq.removeEventListener("change", onMediaChange);
      window.removeEventListener("storage", onSync);
      window.removeEventListener("dreamface:studio-appearance", onSync);
    };
  }, []);

  const label = (LABELS[locale] || LABELS.en)[theme === "dark" ? 0 : 1];

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.studioTheme = next;
    setTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore private mode storage errors */
    }
    window.dispatchEvent(new Event("dreamface:studio-appearance"));
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      data-home-theme-toggle
      className="grid h-9 w-9 place-items-center rounded-full border border-[var(--ob-line)] bg-[var(--ob-chip-bg)] text-[var(--ob-fg)] shadow-sm transition hover:border-[#e9c46a] hover:text-[var(--ob-accent-gold)] active:scale-95 sm:h-10 sm:w-10"
    >
      {mounted && theme === "light" ? (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.5 13A8.5 8.5 0 0 1 11 3.5 8.5 8.5 0 1 0 20.5 13Z" />
        </svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
        </svg>
      )}
    </button>
  );
}
