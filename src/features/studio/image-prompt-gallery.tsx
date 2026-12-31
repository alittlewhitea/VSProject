"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { GALLERY_CATEGORIES, type GalleryCategory, type GalleryItem } from "../../lib/gallery";
import { MUSE_IMAGE_2_GALLERY_ITEMS } from "../../lib/muse-image-showcase";
import { StudioIcon } from "./studio-navigation";
import { copyStudioText } from "./studio-clipboard";

type Translate = (key: string, values?: Record<string, string | number | null | undefined>) => string;
const CATEGORY_KEYS: Record<GalleryCategory, string> = {
  All: "all", "Ecommerce Ads": "ecommerce", "Content Creation": "content", "Product Design": "product",
  "Culture & Tourism": "travel", "Games & Film": "film", "Photo Editing": "photo", "Architecture Scenes": "architecture", "Daily Life": "life"
};

function mergeWithMuseShowcase(remoteItems: GalleryItem[]): GalleryItem[] {
  const seen = new Set<string>();
  const merged: GalleryItem[] = [];
  for (const item of [...MUSE_IMAGE_2_GALLERY_ITEMS, ...remoteItems]) {
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    merged.push(item);
  }
  return merged;
}

export function ImagePromptGallery({
  translate,
  onPromptCopied,
  onUsePrompt
}: {
  translate: Translate;
  onPromptCopied?: (item: GalleryItem) => void;
  onUsePrompt?: (item: GalleryItem) => void;
}) {
  const [items, setItems] = useState<GalleryItem[]>(() => MUSE_IMAGE_2_GALLERY_ITEMS);
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [museOnly, setMuseOnly] = useState(false);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [appliedId, setAppliedId] = useState<string | null>(null);
  const [expandedItem, setExpandedItem] = useState<GalleryItem | null>(null);
  const [manualPrompt, setManualPrompt] = useState<string | null>(null);
  const [brokenImages, setBrokenImages] = useState<Set<string>>(() => new Set());
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const appliedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mounted = useRef(true);
  const manualCopyRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      if (copyTimer.current) clearTimeout(copyTimer.current);
      if (appliedTimer.current) clearTimeout(appliedTimer.current);
    };
  }, []);

  useEffect(() => {
    if (manualPrompt !== null) {
      manualCopyRef.current?.focus();
      manualCopyRef.current?.select();
    }
  }, [manualPrompt]);

  useEffect(() => {
    if (!expandedItem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpandedItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [expandedItem]);

  const copyPrompt = async (item: GalleryItem) => {
    setManualPrompt(null);
    try {
      await copyStudioText(item.prompt);
      if (!mounted.current) return;
      setCopiedId(item.id);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopiedId((current) => (current === item.id ? null : current)), 1600);
      onPromptCopied?.(item);
    } catch {
      if (!mounted.current) return;
      setCopiedId(null);
      setManualPrompt(item.prompt);
    }
  };

  const applyPrompt = (item: GalleryItem) => {
    if (onUsePrompt) {
      onUsePrompt(item);
      setAppliedId(item.id);
      if (appliedTimer.current) clearTimeout(appliedTimer.current);
      appliedTimer.current = setTimeout(() => setAppliedId((current) => (current === item.id ? null : current)), 1600);
      setExpandedItem(null);
      return;
    }
    void copyPrompt(item);
  };

  useEffect(() => {
    const controller = new AbortController();
    const collected = new Map<string, GalleryItem>();
    const load = async () => {
      let offset = 0;
      try {
        while (!controller.signal.aborted) {
          const response = await fetch(`/api/gallery?sort=featured&limit=120&offset=${offset}`, { signal: controller.signal });
          const payload = (await response.json()) as { items?: GalleryItem[]; storageWarning?: string; hasMore?: boolean; nextOffset?: number | null };
          if (!response.ok || payload.storageWarning) throw new Error(payload.storageWarning || "Gallery unavailable");
          if (controller.signal.aborted) return;
          const previousCount = collected.size;
          for (const item of Array.isArray(payload.items) ? payload.items : []) collected.set(item.id, item);
          setItems(mergeWithMuseShowcase([...collected.values()]));
          setLoading(false);
          if (!payload.hasMore) {
            setFailed(false);
            break;
          }
          if (collected.size === previousCount || !Number.isSafeInteger(payload.nextOffset) || payload.nextOffset! <= offset) {
            throw new Error("Invalid gallery pagination");
          }
          offset = payload.nextOffset!;
        }
      } catch {
        if (!controller.signal.aborted) {
          setItems(mergeWithMuseShowcase([...collected.values()]));
          setFailed(collected.size === 0);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    void load();
    return () => controller.abort();
  }, []);

  const scopedItems = useMemo(
    () => items.filter((item) => !brokenImages.has(item.id) && (!museOnly || item.model === "Meta Muse Image 2")),
    [items, brokenImages, museOnly]
  );

  const categories = useMemo(() => {
    const available = new Set(scopedItems.map((item) => item.category));
    return GALLERY_CATEGORIES.filter((category) => category === "All" || available.has(category));
  }, [scopedItems]);

  const visibleItems = useMemo(
    () => scopedItems.filter((item) => activeCategory === "All" || item.category === activeCategory),
    [activeCategory, scopedItems]
  );

  return (
    <section
      data-studio-gallery
      className="mt-5 w-full rounded-[22px] border border-[var(--studio-border)] bg-[var(--studio-panel)] p-4 text-start shadow-none sm:p-5"
      aria-label={translate("studio.gallery.eyebrow")}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-[15px] font-bold tracking-tight text-[var(--studio-text)]">{translate("studio.gallery.title")}</h3>
            <span className="inline-flex items-center rounded-full border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 text-[10.5px] font-bold text-sky-600 dark:text-sky-300">
              Meta Muse Image 2
            </span>
          </div>
          <p className="mt-1 text-xs text-[var(--studio-muted)]">
            {onUsePrompt ? translate("studio.gallery.useHint") : translate("studio.projects.copyPrompt")}
          </p>
        </div>
        <Link
          href="/gallery"
          className="inline-flex min-h-9 items-center rounded-[10px] border border-[var(--studio-border)] bg-[var(--studio-surface)] px-3 text-xs font-semibold text-[var(--studio-text)] transition hover:border-[var(--studio-accent-border)]"
        >
          {translate("studio.gallery.browse")} <StudioIcon name="chevron-right" className="ms-1 h-4 w-4 rtl:rotate-180" />
        </Link>
      </div>

      <span role="status" className="sr-only">
        {copiedId ? translate("studio.gallery.copyDone") : appliedId ? translate("studio.gallery.promptApplied") : ""}
      </span>
      {failed && items.length === MUSE_IMAGE_2_GALLERY_ITEMS.length ? (
        <p role="status" className="mt-2 text-xs text-[var(--studio-muted)]">
          {translate("studio.status.galleryUnavailable")}
        </p>
      ) : null}

      {manualPrompt !== null ? (
        <div className="mt-4 rounded-xl border border-[var(--studio-border)] bg-[var(--studio-surface)] p-3">
          <p role="alert" className="mb-2 text-sm text-[var(--studio-text)]">{translate("studio.gallery.copyFailed")}</p>
          <textarea
            ref={manualCopyRef}
            aria-label={translate("studio.field.prompt")}
            value={manualPrompt}
            readOnly
            dir="auto"
            rows={4}
            onFocus={(event) => event.currentTarget.select()}
            className="w-full resize-y rounded-xl border border-[var(--studio-border)] bg-[var(--studio-panel)] p-3 text-sm text-[var(--studio-text)]"
          />
        </div>
      ) : null}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          data-gallery-filter-muse
          aria-pressed={museOnly}
          onClick={() => {
            setMuseOnly((current) => !current);
            setActiveCategory("All");
          }}
          className={`min-h-9 shrink-0 rounded-full border px-3 text-xs font-bold transition ${
            museOnly
              ? "border-sky-500/60 bg-sky-500/15 text-sky-700 dark:text-sky-200"
              : "border-[var(--studio-border)] bg-[var(--studio-surface)] text-[var(--studio-text)] hover:border-sky-400/50"
          }`}
        >
          Muse Image 2 ({MUSE_IMAGE_2_GALLERY_ITEMS.length})
        </button>

        {categories.length > 1 ? (
          <div className="min-w-0 flex-1 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex min-w-max gap-1.5">
              {categories.map((category) => (
                <button
                  key={category}
                  data-gallery-category={category}
                  aria-pressed={activeCategory === category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-9 rounded-full px-3 text-xs font-semibold transition ${
                    activeCategory === category
                      ? "bg-[var(--studio-accent-soft)] text-[var(--studio-accent)]"
                      : "border border-[var(--studio-border)] bg-[var(--studio-panel)] text-[var(--studio-muted)] hover:bg-[var(--studio-surface)] hover:text-[var(--studio-text)]"
                  }`}
                >
                  {translate(`studio.gallery.category.${CATEGORY_KEYS[category]}`)}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      <div className="mt-4 columns-2 gap-3 sm:columns-3 lg:columns-4">
        {loading && !visibleItems.length
          ? Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className={`mb-3 break-inside-avoid animate-pulse rounded-2xl bg-[var(--studio-surface)] ${index % 3 === 1 ? "h-72" : "h-52"}`}
              />
            ))
          : visibleItems.map((item) => {
              const isMuse = item.model === "Meta Muse Image 2";
              const ratioStyle = item.width && item.height ? { aspectRatio: `${item.width} / ${item.height}` } : undefined;
              const isApplied = appliedId === item.id;
              const isCopied = copiedId === item.id;
              return (
                <article
                  key={item.id}
                  data-gallery-item={item.id}
                  className="group relative mb-3 break-inside-avoid overflow-hidden rounded-2xl border border-[var(--studio-border)] bg-[var(--studio-surface)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--studio-accent-border)]"
                >
                  <div className="relative overflow-hidden bg-black/10" style={ratioStyle}>
                    <img
                      src={item.thumbnailUrl || item.imageUrl}
                      alt={item.title}
                      width={item.width || undefined}
                      height={item.height || undefined}
                      loading="lazy"
                      decoding="async"
                      onClick={() => setExpandedItem(item)}
                      onError={(event) => {
                        if (item.thumbnailUrl && item.thumbnailUrl !== item.imageUrl && event.currentTarget.getAttribute("src") === item.thumbnailUrl) {
                          event.currentTarget.src = item.imageUrl;
                          return;
                        }
                        setBrokenImages((current) => new Set(current).add(item.id));
                      }}
                      className="h-full w-full cursor-pointer object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-1.5 p-2">
                      {isMuse ? (
                        <span className="rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-bold tracking-wide text-sky-200 backdrop-blur-md">
                          Muse Image 2
                        </span>
                      ) : <span />}
                      {item.aspectRatio ? (
                        <span className="rounded-full bg-black/55 px-1.5 py-0.5 text-[10px] font-semibold text-white/85 opacity-0 backdrop-blur-md transition group-hover:opacity-100">
                          {item.aspectRatio}
                        </span>
                      ) : null}
                    </div>
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-2.5 pb-2.5 pt-10 opacity-100 transition duration-200 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
                      <p className="line-clamp-2 text-[11.5px] font-medium leading-4 text-white/90">{item.prompt}</p>
                      <div className="pointer-events-auto mt-2 flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => applyPrompt(item)}
                          className="inline-flex min-h-7 flex-1 items-center justify-center rounded-lg bg-white px-2.5 text-[11px] font-bold text-neutral-950 shadow-sm transition hover:bg-neutral-100"
                        >
                          {translate(isApplied ? "studio.gallery.promptApplied" : "studio.gallery.usePrompt")}
                        </button>
                        <button
                          type="button"
                          onClick={() => void copyPrompt(item)}
                          aria-label={`${translate("studio.projects.copyPrompt")}: ${item.title}`}
                          className="inline-flex min-h-7 items-center justify-center rounded-lg border border-white/25 bg-black/55 px-2 text-[11px] font-semibold text-white backdrop-blur-md transition hover:bg-black/75"
                        >
                          {translate(isCopied ? "studio.gallery.copyDone" : "studio.gallery.copyShort")}
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2 px-2.5 py-2">
                    <button
                      type="button"
                      onClick={() => setExpandedItem(item)}
                      className="min-w-0 flex-1 truncate text-start text-[12px] font-semibold text-[var(--studio-text)] hover:text-[var(--studio-accent)]"
                      title={item.title}
                    >
                      {item.title}
                    </button>
                    <button
                      type="button"
                      onClick={() => applyPrompt(item)}
                      className="shrink-0 text-[11px] font-semibold text-[var(--studio-accent)] hover:underline"
                    >
                      {translate(isApplied ? "studio.gallery.promptApplied" : "studio.gallery.tryShort")}
                    </button>
                  </div>
                </article>
              );
            })}
      </div>

      {expandedItem && typeof document !== "undefined"
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={expandedItem.title}
              onClick={() => setExpandedItem(null)}
              className="fixed inset-0 z-[380] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-4"
            >
              <div
                onClick={(event) => event.stopPropagation()}
                className="relative flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--studio-border)] bg-[var(--studio-panel)] shadow-2xl md:grid md:grid-cols-[1.2fr_1fr]"
              >
                <button
                  type="button"
                  aria-label={translate("studio.mention.close")}
                  onClick={() => setExpandedItem(null)}
                  className="absolute end-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/75 text-white shadow-lg backdrop-blur-md transition hover:bg-black/95 md:hidden"
                >
                  <StudioIcon name="x" className="h-4 w-4" />
                </button>
                <div className="flex shrink-0 items-center justify-center bg-black/80 p-3">
                  <img
                    src={expandedItem.imageUrl}
                    alt={expandedItem.title}
                    className="max-h-[42dvh] w-auto rounded-lg object-contain md:max-h-[70vh]"
                  />
                </div>
                <div className="flex min-h-0 flex-1 flex-col justify-between gap-4 overflow-y-auto p-4 sm:p-5">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="text-base font-bold text-[var(--studio-text)]">{expandedItem.title}</h4>
                        <p className="mt-1 text-xs text-[var(--studio-muted)]">
                          {expandedItem.model || "DreamFace"}
                          {expandedItem.aspectRatio ? ` · ${expandedItem.aspectRatio}` : ""}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={translate("studio.mention.close")}
                        onClick={() => setExpandedItem(null)}
                        className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--studio-border)] text-[var(--studio-muted)] hover:text-[var(--studio-text)] md:inline-flex"
                      >
                        <StudioIcon name="x" className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-3 max-h-56 overflow-y-auto whitespace-pre-wrap rounded-xl border border-[var(--studio-border)] bg-[var(--studio-surface)] p-3 text-xs leading-6 text-[var(--studio-text)] md:mt-4 md:max-h-72">
                      {expandedItem.prompt}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => applyPrompt(expandedItem)}
                      className="inline-flex min-h-10 flex-1 items-center justify-center rounded-xl bg-[var(--studio-primary)] px-4 text-xs font-bold text-white transition hover:opacity-90"
                    >
                      {translate("studio.gallery.usePrompt")}
                    </button>
                    <button
                      type="button"
                      onClick={() => void copyPrompt(expandedItem)}
                      className="inline-flex min-h-10 items-center justify-center rounded-xl border border-[var(--studio-border)] bg-[var(--studio-surface)] px-4 text-xs font-bold text-[var(--studio-text)] transition hover:border-[var(--studio-accent-border)]"
                    >
                      {translate(copiedId === expandedItem.id ? "studio.gallery.copyDone" : "studio.projects.copyPrompt")}
                    </button>
                  </div>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </section>
  );
}
