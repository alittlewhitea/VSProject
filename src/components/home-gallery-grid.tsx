"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { defaultLocale, getLocaleFromPathname, type Locale } from "../i18n/routing";
import { galleryItemPath, type GalleryItem } from "../lib/gallery";
import { GalleryImage } from "./gallery-image";

const MASONRY_RATIOS = [
  "aspect-[4/5]",
  "aspect-[4/3]",
  "aspect-square",
  "aspect-[3/4]",
  "aspect-[4/3]",
  "aspect-[5/6]",
  "aspect-square",
  "aspect-[4/5]"
] as const;

type LightboxCopy = {
  close: string;
  prev: string;
  next: string;
  copy: string;
  copied: string;
};

const LIGHTBOX_COPY: Record<Locale, LightboxCopy> = {
  en: { close: "Close", prev: "Previous", next: "Next", copy: "Copy prompt", copied: "Copied" },
  "zh-CN": { close: "关闭", prev: "上一张", next: "下一张", copy: "复制提示词", copied: "已复制" },
  "zh-TW": { close: "關閉", prev: "上一張", next: "下一張", copy: "複製提示詞", copied: "已複製" },
  "pt-BR": { close: "Fechar", prev: "Anterior", next: "Próxima", copy: "Copiar prompt", copied: "Copiado" },
  ru: { close: "Закрыть", prev: "Назад", next: "Далее", copy: "Копировать промпт", copied: "Скопировано" },
  vi: { close: "Đóng", prev: "Trước", next: "Tiếp", copy: "Sao chép prompt", copied: "Đã sao chép" },
  de: { close: "Schließen", prev: "Zurück", next: "Weiter", copy: "Prompt kopieren", copied: "Kopiert" },
  fr: { close: "Fermer", prev: "Précédent", next: "Suivant", copy: "Copier le prompt", copied: "Copié" },
  ja: { close: "閉じる", prev: "前へ", next: "次へ", copy: "プロンプトをコピー", copied: "コピーしました" },
  th: { close: "ปิด", prev: "ก่อนหน้า", next: "ถัดไป", copy: "คัดลอกพรอมต์", copied: "คัดลอกแล้ว" },
  nl: { close: "Sluiten", prev: "Vorige", next: "Volgende", copy: "Prompt kopiëren", copied: "Gekopieerd" },
  he: { close: "סגור", prev: "הקודם", next: "הבא", copy: "העתק פרומפט", copied: "הועתק" },
  ko: { close: "닫기", prev: "이전", next: "다음", copy: "프롬프트 복사", copied: "복사됨" },
  es: { close: "Cerrar", prev: "Anterior", next: "Siguiente", copy: "Copiar prompt", copied: "Copiado" },
  it: { close: "Chiudi", prev: "Precedente", next: "Successivo", copy: "Copia prompt", copied: "Copiato" },
  ar: { close: "إغلاق", prev: "السابق", next: "التالي", copy: "نسخ الوصف", copied: "تم النسخ" }
};

export function HomeGalleryGrid({ items, maxVisible = 8 }: { items: GalleryItem[]; maxVisible?: number }) {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname || "") || defaultLocale;
  const copy = LIGHTBOX_COPY[locale];

  const [brokenIds, setBrokenIds] = useState<string[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const visibleItems = items
    .filter((item) => !brokenIds.includes(item.id))
    .slice(0, maxVisible);

  const activeItem = activeIndex !== null ? visibleItems[activeIndex] ?? null : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeItem) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeItem]);

  useEffect(() => {
    setCopied(false);
  }, [activeIndex]);

  if (!visibleItems.length) return null;

  function openPreview(index: number, trigger: HTMLButtonElement) {
    lastTriggerRef.current = trigger;
    setActiveIndex(index);
  }

  function closePreview() {
    setActiveIndex(null);
    lastTriggerRef.current?.focus();
  }

  function stepPreview(delta: number) {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current + delta + visibleItems.length) % visibleItems.length;
    });
  }

  async function copyPrompt(prompt: string) {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      <div className="columns-2 gap-3 sm:gap-4 lg:columns-4">
        {visibleItems.map((item, index) => (
          <article key={item.id} className="ob-card ob-card-lift ob-gallery-item group">
            <button
              type="button"
              onClick={(event) => openPreview(index, event.currentTarget)}
              aria-label={item.title}
              className="block w-full text-start"
            >
              <div className={`relative ${MASONRY_RATIOS[index % MASONRY_RATIOS.length]} overflow-hidden bg-[#0f1c22]`}>
                <GalleryImage
                  src={item.thumbnailUrl || item.imageUrl}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                  fill
                  sizes="(min-width: 1540px) 350px, (min-width: 1024px) 25vw, 50vw"
                  onError={() =>
                    setBrokenIds((current) => (current.includes(item.id) ? current : [...current, item.id]))
                  }
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute end-2 top-2 grid h-7 w-7 place-items-center rounded-full border border-white/20 bg-[#0f1c22]/70 text-[11px] font-bold text-[#faf3e1] opacity-85 backdrop-blur transition sm:end-3 sm:top-3 sm:h-8 sm:w-8 sm:text-xs sm:opacity-0 sm:group-hover:opacity-100"
                >
                  ⤢
                </span>
              </div>
            </button>
            <div className="p-2.5 sm:p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="min-w-0 truncate rounded-full bg-[#2a9d8f]/[0.18] px-2 py-0.5 text-[10px] font-bold text-[var(--ob-accent-teal)] sm:px-2.5 sm:py-1 sm:text-[11px]">
                  {item.category}
                </span>
                <span className="hidden shrink-0 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--ob-mute)] sm:inline">
                  {item.model}
                </span>
              </div>
              <Link href={galleryItemPath(item)} className="mt-2 block sm:mt-2.5">
                <h3 className="line-clamp-1 text-xs font-bold tracking-tight text-[var(--ob-fg)] transition hover:text-[var(--ob-accent-gold)] sm:text-base">
                  {item.title}
                </h3>
              </Link>
              <p className="mt-1 line-clamp-2 text-[11px] leading-4 text-[var(--ob-mute)] sm:mt-1.5 sm:text-xs sm:leading-5">{item.prompt}</p>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="ob-lb"
        aria-labelledby="ob-gallery-lb-title"
        onCancel={(event) => {
          event.preventDefault();
          closePreview();
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) closePreview();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            stepPreview(-1);
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            stepPreview(1);
          }
        }}
      >
        {activeItem ? (
          <div className="p-4 sm:p-7">
            <div className="sticky top-0 z-10 -mx-4 -mt-4 mb-3.5 flex items-start justify-between gap-3 border-b border-[var(--ob-line)] bg-[var(--ob-card)] px-4 py-3 sm:static sm:m-0 sm:border-0 sm:bg-transparent sm:p-0">
              <div className="min-w-0">
                <span className="inline-block rounded-full bg-[#2a9d8f] px-3 py-0.5 text-xs font-bold text-[#0f1c22]">
                  {activeItem.category}
                </span>
                <h3 id="ob-gallery-lb-title" className="mt-1.5 line-clamp-2 text-lg font-black text-[var(--ob-fg)] sm:mt-2 sm:text-2xl">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closePreview}
                aria-label={copy.close}
                className="ob-chip inline-flex min-h-10 shrink-0 items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold sm:min-h-9"
              >
                <span aria-hidden="true" className="text-sm leading-none">×</span>
                <span>{copy.close}</span>
              </button>
            </div>

            <div className="relative mt-3.5 aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--ob-line)] bg-[var(--ob-media-bg)] sm:mt-4 sm:aspect-[16/10]">
              <GalleryImage
                src={activeItem.imageUrl || activeItem.thumbnailUrl || ""}
                alt={activeItem.title}
                className="h-full w-full object-contain"
                fill
                sizes="(min-width: 900px) 840px, 94vw"
              />
            </div>

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5 sm:mt-4 sm:gap-3">
              <p className="min-w-0 flex-1 text-xs leading-5 text-[var(--ob-mute)] sm:min-w-[14rem] sm:text-sm sm:leading-6">{activeItem.prompt}</p>
              <span className="shrink-0 rounded-full border border-[var(--ob-line)] px-3 py-1 text-[11px] font-bold text-[var(--ob-accent-gold)] sm:text-xs">
                {activeItem.model}
              </span>
            </div>

            <div className="mt-4 flex flex-col gap-2.5 border-t border-[var(--ob-line)] pt-3.5 sm:mt-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:pt-4">
              <div className="grid grid-cols-2 gap-2 sm:flex">
                <button
                  type="button"
                  onClick={() => stepPreview(-1)}
                  aria-label={copy.prev}
                  className="ob-chip px-3.5 py-2 text-center text-xs font-bold"
                >
                  {copy.prev}
                </button>
                <button
                  type="button"
                  onClick={() => stepPreview(1)}
                  aria-label={copy.next}
                  className="ob-chip px-3.5 py-2 text-center text-xs font-bold"
                >
                  {copy.next}
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5">
                <button
                  type="button"
                  onClick={() => copyPrompt(activeItem.prompt)}
                  className="ob-chip px-3.5 py-2 text-center text-xs font-bold sm:px-4"
                >
                  {copied ? copy.copied : copy.copy}
                </button>
                <Link
                  href={galleryItemPath(activeItem)}
                  onClick={closePreview}
                  className="inline-flex min-w-0 items-center justify-center gap-1.5 rounded-full bg-[#e9c46a] px-4 py-2 text-xs font-black text-[#0f1c22] transition hover:bg-[#edd086] sm:px-5"
                >
                  <span aria-hidden="true">↗</span>
                  <span className="truncate">{activeItem.title}</span>
                </Link>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
