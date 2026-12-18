"use client";

import Link from "next/link";
import {GalleryImage} from "../../components/gallery-image";
import { useRouter, useSearchParams } from "next/navigation";
import type { FormEvent, MouseEvent, ReactNode } from "react";
import { Suspense, useEffect, useMemo, useState } from "react";
import { TopNav } from "../../components/top-nav";
import { AppButton } from "../../components/ui/button";
import { GALLERY_CATEGORIES, galleryItemPath, isGalleryCategory, type GalleryCategory, type GalleryItem } from "../../lib/gallery";
import { filterFallbackGalleryItems } from "../../lib/gallery-fallback";

type GallerySort = "featured" | "latest";

function sourceLabel(item: GalleryItem) {
  const handle = item.authorHandle ? `@${item.authorHandle.replace(/^@/, "")}` : item.authorName;
  return [item.sourcePlatform || (handle ? "Source" : "DreamFace"), handle].filter(Boolean).join(" / ");
}

type InitialGallery = { initialItems?: GalleryItem[]; initialLoaded?: boolean; initialKey?: string; footer?: ReactNode };
function GalleryContent({ initialItems = [], initialLoaded = false, initialKey, footer }: InitialGallery) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category") || "All";
  const sortParam = searchParams.get("sort") === "latest" ? "latest" : "featured";
  const queryParam = searchParams.get("q") || "";
  const activeCategory: GalleryCategory = isGalleryCategory(categoryParam) ? categoryParam : "All";
  const activeSort: GallerySort = sortParam;
  const activeQuery = queryParam.trim().slice(0, 300);
  const [items, setItems] = useState<GalleryItem[]>(initialItems);
  const [brokenIds, setBrokenIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(!initialLoaded);
  const [note, setNote] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [searchInput, setSearchInput] = useState(activeQuery);

  useEffect(() => {
    setSearchInput(activeQuery);
  }, [activeQuery]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setNote("");

    const params = new URLSearchParams({
      category: activeCategory,
      sort: activeSort,
      limit: "80"
    });
    if (activeQuery) params.set("q", activeQuery);
    const fallbackItems = filterFallbackGalleryItems(activeCategory, activeQuery);
    const publishedSnapshot = JSON.stringify([activeCategory, activeSort, activeQuery]) === initialKey ? initialItems : [];

    fetch(`/api/gallery?${params.toString()}`)
      .then(async (response) => {
        const payload = (await response.json()) as { items?: GalleryItem[]; storageWarning?: string };
        if (!response.ok) throw new Error(payload.storageWarning || "Gallery could not be loaded.");
        if (!cancelled) {
          const apiItems = Array.isArray(payload.items) ? payload.items : [];
          setItems(apiItems.length ? apiItems : payload.storageWarning && publishedSnapshot.length ? publishedSnapshot : fallbackItems);
          setNote(payload.storageWarning ? "Showing built-in examples while the live gallery reconnects." : !apiItems.length && fallbackItems.length ? "Showing built-in examples while the live gallery reconnects." : "");
        }
      })
      .catch(() => {
        if (!cancelled) {
          setItems(publishedSnapshot.length ? publishedSnapshot : fallbackItems);
          setNote(fallbackItems.length ? "Showing built-in examples while the live gallery reconnects." : "Gallery could not be loaded.");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [activeCategory, activeSort, activeQuery]);

  const visibleItems = useMemo(
    () => items.filter((item) => !brokenIds.includes(item.id)),
    [items, brokenIds]
  );
  const featuredCount = useMemo(() => visibleItems.filter((item) => item.isFeatured).length, [visibleItems]);

  function galleryHref(category: GalleryCategory, sort: GallerySort, search = activeQuery) {
    const params = new URLSearchParams();
    if (category !== "All") params.set("category", category);
    if (sort !== "featured") params.set("sort", sort);
    if (search.trim()) params.set("q", search.trim());
    const queryString = params.toString();
    return queryString ? `/gallery?${queryString}` : "/gallery";
  }

  function setCategory(category: GalleryCategory) {
    router.push(galleryHref(category, activeSort));
  }

  function setSort(sort: GallerySort) {
    router.push(galleryHref(activeCategory, sort));
  }

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push(galleryHref(activeCategory, activeSort, searchInput));
  }

  function clearSearch() {
    setSearchInput("");
    router.push(galleryHref(activeCategory, activeSort, ""));
  }

  async function copyPrompt(event: MouseEvent, item: GalleryItem) {
    event.preventDefault();
    event.stopPropagation();
    await navigator.clipboard.writeText(item.prompt);
    setCopiedId(item.id);
    window.setTimeout(() => setCopiedId((current) => (current === item.id ? null : current)), 1600);
  }

  function openSource(event: MouseEvent, sourceUrl: string) {
    event.preventDefault();
    event.stopPropagation();
    window.open(sourceUrl, "_blank", "noreferrer");
  }

  function viewPromptLabel(item: GalleryItem) {
    if (copiedId === item.id) return "Copied";
    return "Copy Prompt";
  }

  function displayDate(value: string | null) {
    if (!value) return "";
    return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(value));
  }

  return (
    <main className="bg-grid min-h-screen pb-14">
      <div className="mx-auto max-w-[1540px] px-4 pt-4 md:px-8 md:pt-5">
        <TopNav />

        <section
          className="hero-sheen rounded-[2rem] border border-[var(--ob-line)] p-6 shadow-[var(--ob-shadow)] md:p-8"
          style={{ background: "var(--ob-hero-bg)" }}
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ob-accent-teal)]">Curated GPT-image-2 Library</p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--ob-fg)] md:text-5xl">Gallery</h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--ob-mute)]">
                Hand-picked visual references with original source links, author attribution, model notes, and reusable prompts.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[var(--ob-line)] bg-[var(--ob-surface)] p-4 text-sm">
              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-[var(--ob-mute)]">Items</p>
                <p className="mt-1 text-2xl font-semibold text-[var(--ob-fg)]">{visibleItems.length}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-[var(--ob-mute)]">Featured</p>
                <p className="mt-1 text-2xl font-semibold text-[var(--ob-accent-gold)]">{featuredCount}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="ob-no-scrollbar mt-5 overflow-x-auto pb-1">
          <div className="flex min-w-max gap-2">
            {GALLERY_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setCategory(category)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  activeCategory === category
                    ? "border-[#e9c46a] bg-[#e9c46a] text-[#0f1c22]"
                    : "border-[var(--ob-line)] bg-[var(--ob-chip-bg)] text-[var(--ob-mute)] hover:border-[#2a9d8f]/50 hover:text-[var(--ob-fg)]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        <section className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-full border border-[var(--ob-line)] bg-[var(--ob-card)] p-1 shadow-sm">
            {(["featured", "latest"] as const).map((sort) => (
              <button
                key={sort}
                type="button"
                onClick={() => setSort(sort)}
                className={`rounded-full px-4 py-2 text-sm font-semibold capitalize transition ${
                  activeSort === sort
                    ? "bg-[#e9c46a] text-[#0f1c22]"
                    : "text-[var(--ob-mute)] hover:text-[var(--ob-fg)]"
                }`}
              >
                {sort === "featured" ? "Editor Picks" : "Latest"}
              </button>
            ))}
          </div>
          <p className="text-xs text-[var(--ob-mute)]">
            Original source and creator attribution are kept on every detail page.
          </p>
        </section>

        <form onSubmit={submitSearch} className="mt-4 grid gap-3 rounded-2xl border border-[var(--ob-line)] bg-[var(--ob-card)] p-3 shadow-sm md:grid-cols-[1fr_auto_auto]">
          <label className="block">
            <span className="sr-only">Search gallery</span>
            <input
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              className="w-full rounded-xl border border-[var(--ob-line)] bg-[var(--ob-surface)] px-4 py-3 text-sm text-[var(--ob-fg)] placeholder:text-[var(--ob-placeholder)] outline-none focus:border-[#e9c46a]"
              placeholder="Search prompts, titles, creators, models..."
            />
          </label>
          <button
            type="submit"
            className="rounded-xl bg-[#e9c46a] px-5 py-3 text-sm font-semibold text-[#0f1c22] transition hover:bg-[#f0d285] active:scale-[0.98]"
          >
            Search
          </button>
          {activeQuery ? (
            <button
              type="button"
              onClick={clearSearch}
              className="rounded-xl border border-[var(--ob-line)] bg-[var(--ob-surface)] px-5 py-3 text-sm font-semibold text-[var(--ob-fg)] transition hover:border-[#e9c46a]/50"
            >
              Clear
            </button>
          ) : null}
        </form>

        {activeQuery ? (
          <p className="mt-3 text-sm text-[var(--ob-mute)]">
            Showing results for <span className="font-semibold text-[var(--ob-fg)]">{activeQuery}</span>.
          </p>
        ) : null}

        {note ? (
          <p className="mt-5 rounded-xl border border-[#e9c46a]/40 bg-[#e9c46a]/15 px-4 py-3 text-sm text-[var(--ob-accent-gold)]">
            {note}
          </p>
        ) : null}

        {loading && !items.length ? (
          <section className="mt-6 columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
            {Array.from({ length: 12 }).map((_, index) => (
              <div
                key={index}
                className="mb-4 h-72 break-inside-avoid rounded-2xl border border-[var(--ob-line)] bg-[var(--ob-card)] shadow-[var(--ob-shadow)]"
              />
            ))}
          </section>
        ) : visibleItems.length ? (
          <section className="mt-6 columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
            {visibleItems.map((item) => (
              <Link
                key={item.id}
                href={item.id.startsWith("sample-") ? `/studio?mode=image&workflow=text-to-image&prompt=${encodeURIComponent(item.prompt)}` : galleryItemPath(item)}
                className="card group mb-4 block break-inside-avoid overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:border-[#e9c46a]/40"
              >
                <GalleryImage
                  src={item.thumbnailUrl || item.imageUrl}
                  alt={item.title}
                  className="max-h-[560px] w-full bg-[var(--ob-media-bg)] object-cover"
                  width={item.width || 800}
                  height={item.height || 1000}
                  sizes="(min-width: 1540px) 350px, (min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  onError={() =>
                    setBrokenIds((current) => (current.includes(item.id) ? current : [...current, item.id]))
                  }
                />
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[var(--ob-line)] bg-[var(--ob-surface)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ob-accent-teal)]">
                      {item.category}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.12em] text-[var(--ob-mute)]">{item.model}</span>
                  </div>
                  <h2 className="mt-3 text-base font-semibold tracking-tight text-[var(--ob-fg)]">{item.title}</h2>
                  <p className="mt-2 line-clamp-3 text-xs leading-5 text-[var(--ob-mute)]">{item.prompt}</p>
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-[var(--ob-fg)]/85">{sourceLabel(item)}</p>
                      {displayDate(item.publishedAt || item.createdAt) ? (
                        <p className="mt-1 text-[11px] text-[var(--ob-mute)]">{displayDate(item.publishedAt || item.createdAt)}</p>
                      ) : null}
                    </div>
                    <div className="flex shrink-0 gap-2 opacity-100 md:opacity-0 md:transition md:group-hover:opacity-100">
                      <button
                        type="button"
                        onClick={(event) => copyPrompt(event, item)}
                        className="rounded-full border border-[var(--ob-line)] bg-[var(--ob-surface)] px-3 py-1.5 text-[11px] font-semibold text-[var(--ob-fg)] shadow-sm transition hover:border-[#e9c46a]/60"
                      >
                        {viewPromptLabel(item)}
                      </button>
                      {item.sourceUrl ? <button
                        type="button"
                        onClick={(event) => openSource(event, item.sourceUrl)}
                        className="rounded-full border border-[var(--ob-line)] bg-[var(--ob-surface)] px-3 py-1.5 text-[11px] font-semibold text-[var(--ob-fg)] shadow-sm transition hover:border-[#e9c46a]/60"
                      >
                        Source
                      </button> : null}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </section>
        ) : (
          <section className="card mt-6 rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--ob-fg)]">No curated items yet</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[var(--ob-mute)]">
              {activeQuery
                ? "No items matched this search. Try a broader keyword or clear the search."
                : "Add rows to the public gallery table and published items will appear here."}
            </p>
            <div className="mt-5">
              <AppButton href="/studio?mode=image&workflow=text-to-image" variant="secondary" size="md">Open Studio</AppButton>
            </div>
          </section>
        )}

        {footer}
      </div>
    </main>
  );
}

export default function GalleryPage(props: InitialGallery) {
  return (
    <Suspense fallback={null}>
      <GalleryContent {...props} />
    </Suspense>
  );
}
