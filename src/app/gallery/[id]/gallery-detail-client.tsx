"use client";

import Link from "next/link";
import {GalleryImage} from "../../../components/gallery-image";
import { useEffect, useState, type ReactNode } from "react";
import { TopNav } from "../../../components/top-nav";
import { AppButton } from "../../../components/ui/button";
import { galleryItemPath, type GalleryItem } from "../../../lib/gallery";

function sourceName(item: GalleryItem) {
  const author = item.authorHandle ? `@${item.authorHandle.replace(/^@/, "")}` : item.authorName;
  return [item.sourcePlatform || "Source", author].filter(Boolean).join(" / ");
}

export function GalleryDetailClient({ itemId, initialItem = null, footer }: { itemId: string; initialItem?: GalleryItem | null; footer?: ReactNode }) {
  const [item, setItem] = useState<GalleryItem | null>(initialItem);
  const [loading, setLoading] = useState(!initialItem);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [relatedItems, setRelatedItems] = useState<GalleryItem[]>([]);

  useEffect(() => {
    if (initialItem && initialItem.id === itemId) {
      setItem(initialItem);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    fetch(`/api/gallery/${encodeURIComponent(itemId)}`)
      .then(async (response) => {
        const payload = (await response.json()) as { item?: GalleryItem; error?: string };
        if (!response.ok || !payload.item) {
          throw new Error(payload.error || "Gallery item could not be loaded.");
        }
        if (!cancelled) setItem(payload.item);
      })
      .catch((error) => {
        if (!cancelled) setError(error instanceof Error ? error.message : "Gallery item could not be loaded.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [initialItem, itemId]);

  useEffect(() => {
    if (!item) return;
    let cancelled = false;
    const params = new URLSearchParams({
      category: item.category,
      sort: "featured",
      limit: "8"
    });

    fetch(`/api/gallery?${params.toString()}`)
      .then(async (response) => {
        const payload = (await response.json()) as { items?: GalleryItem[] };
        if (!response.ok) return;
        if (!cancelled) {
          setRelatedItems((payload.items || []).filter((related) => related.id !== item.id).slice(0, 4));
        }
      })
      .catch(() => {
        if (!cancelled) setRelatedItems([]);
      });

    return () => {
      cancelled = true;
    };
  }, [item]);

  async function copyPrompt() {
    if (!item) return;
    await navigator.clipboard.writeText(item.prompt);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  function sourceHandle() {
    if (!item) return "";
    if (item.authorHandle) return `@${item.authorHandle.replace(/^@/, "")}`;
    return item.authorName || "Original creator";
  }

  return (
    <main className="bg-grid min-h-screen pb-14">
      <div className="mx-auto max-w-[1540px] px-4 pt-4 md:px-8 md:pt-5">
        <TopNav />

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Link href="/gallery" className="text-sm font-semibold text-[var(--ob-accent-teal)] transition hover:text-[var(--ob-accent-gold)]">
            &lt;- Back to Gallery
          </Link>
          {item ? (
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={copyPrompt}
                className="inline-flex items-center justify-center rounded-full border border-[var(--ob-line)] bg-[var(--ob-chip-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--ob-fg)] shadow-sm transition hover:border-[#e9c46a]/60"
              >
                {copied ? "Copied" : "Copy Prompt"}
              </button>
              <AppButton href={`/studio?mode=image&workflow=text-to-image&prompt=${encodeURIComponent(item.prompt)}`} variant="primary" size="md">
                Use Prompt
              </AppButton>
              <a
                href={item.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-[var(--ob-line)] bg-[var(--ob-chip-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--ob-fg)] shadow-sm transition hover:border-[#e9c46a]/60"
              >
                Original Source
              </a>
            </div>
          ) : null}
        </div>

        {loading ? (
          <section className="card rounded-2xl p-8 text-sm text-[var(--ob-mute)]">Loading gallery item...</section>
        ) : error || !item ? (
          <section className="card rounded-2xl p-8">
            <h1 className="text-2xl font-semibold tracking-tight text-[var(--ob-fg)]">Item unavailable</h1>
            <p className="mt-3 text-sm text-[var(--ob-mute)]">{error || "Gallery item could not be loaded."}</p>
          </section>
        ) : (
          <>
            <section className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_420px]">
              <article className="overflow-hidden rounded-[1.75rem] border border-[var(--ob-line)] bg-[var(--ob-surface)] p-2 shadow-[var(--ob-shadow)]">
                <div className="flex min-h-[50vh] items-center justify-center rounded-[1.35rem] bg-[var(--ob-media-bg)] md:min-h-[58vh]">
                  <img src={item.imageUrl} alt={item.title} className="max-h-[82vh] w-full rounded-[1.35rem] object-contain" />
                </div>
              </article>

              <aside className="space-y-5">
                <article className="card rounded-3xl p-6">
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full border border-[var(--ob-line)] bg-[var(--ob-surface)] px-3 py-1 text-xs font-semibold text-[var(--ob-accent-teal)]">
                      {item.category}
                    </span>
                    {item.isFeatured ? (
                      <span className="rounded-full border border-[#e9c46a]/40 bg-[#e9c46a]/15 px-3 py-1 text-xs font-semibold text-[var(--ob-accent-gold)]">
                        Featured
                      </span>
                    ) : null}
                  </div>
                  <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--ob-fg)]">{item.title}</h1>
                  <p className="mt-3 text-sm leading-6 text-[var(--ob-mute)]">
                    Curated from {sourceHandle()}. The prompt below is preserved from the source or the provided original text.
                  </p>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={copyPrompt}
                      className="rounded-2xl bg-[#e9c46a] px-4 py-3 text-sm font-semibold text-[#0f1c22] shadow-sm transition hover:bg-[#f0d285]"
                    >
                      {copied ? "Copied" : "Copy Prompt"}
                    </button>
                    <Link
                      href={`/studio?mode=image&workflow=text-to-image&prompt=${encodeURIComponent(item.prompt)}`}
                      className="rounded-2xl border border-[var(--ob-line)] bg-[var(--ob-surface)] px-4 py-3 text-center text-sm font-semibold text-[var(--ob-fg)] shadow-sm transition hover:border-[#e9c46a]/60"
                    >
                      Use in Studio
                    </Link>
                  </div>
                  <dl className="mt-5 grid gap-3 text-sm">
                    <div className="rounded-xl border border-[var(--ob-line)] bg-[var(--ob-surface)] p-3">
                      <dt className="text-[11px] uppercase tracking-[0.12em] text-[var(--ob-mute)]">Model</dt>
                      <dd className="mt-1 font-semibold text-[var(--ob-fg)]">{item.model}</dd>
                    </div>
                    <div className="rounded-xl border border-[var(--ob-line)] bg-[var(--ob-surface)] p-3">
                      <dt className="text-[11px] uppercase tracking-[0.12em] text-[var(--ob-mute)]">Source</dt>
                      <dd className="mt-1 break-words font-semibold text-[var(--ob-fg)]">
                        <a href={item.sourceUrl} target="_blank" rel="noreferrer" className="text-[var(--ob-accent-gold)] underline decoration-[var(--ob-line)] underline-offset-4 hover:decoration-[#e9c46a]">
                          {sourceName(item)}
                        </a>
                      </dd>
                    </div>
                    <div className="rounded-xl border border-[var(--ob-line)] bg-[var(--ob-surface)] p-3">
                      <dt className="text-[11px] uppercase tracking-[0.12em] text-[var(--ob-mute)]">Format</dt>
                      <dd className="mt-1 font-semibold text-[var(--ob-fg)]">
                        {[item.aspectRatio, item.width && item.height ? `${item.width}x${item.height}` : null]
                          .filter(Boolean)
                          .join(" / ") || "Not specified"}
                      </dd>
                    </div>
                  </dl>
                </article>

                <article className="card rounded-3xl p-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ob-accent-teal)]">Prompt</p>
                    <button
                      type="button"
                      onClick={copyPrompt}
                      className="rounded-full border border-[var(--ob-line)] bg-[var(--ob-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ob-fg)] shadow-sm transition hover:border-[#e9c46a]/60"
                    >
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-[var(--ob-fg)]/90">{item.prompt}</p>
                </article>

                <article className="rounded-3xl border border-[var(--ob-line)] bg-[var(--ob-surface)] p-5 text-xs leading-6 text-[var(--ob-mute)]">
                  Images and prompts are curated from public source posts for attribution and reference. Check the original source for creator context and usage rights.
                </article>
              </aside>
            </section>

            {relatedItems.length ? (
              <section className="mt-10">
                <div className="mb-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ob-accent-teal)]">More Like This</p>
                    <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[var(--ob-fg)]">Related {item.category} prompts</h2>
                  </div>
                  <Link href={`/gallery?category=${encodeURIComponent(item.category)}`} className="text-sm font-semibold text-[var(--ob-accent-gold)] hover:underline">
                    View category -&gt;
                  </Link>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {relatedItems.map((related) => (
                    <Link key={related.id} href={galleryItemPath(related)} className="card group overflow-hidden rounded-2xl transition hover:-translate-y-1">
                      <div className="relative aspect-[4/5] overflow-hidden bg-[var(--ob-media-bg)]">
                        <GalleryImage
                          src={related.thumbnailUrl || related.imageUrl}
                          alt={related.title}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                          fill
                          sizes="(min-width: 1540px) 350px, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        />
                      </div>
                      <div className="p-4">
                        <p className="text-[11px] font-semibold text-[var(--ob-accent-teal)]">{related.category}</p>
                        <h3 className="mt-2 line-clamp-2 text-sm font-semibold tracking-tight text-[var(--ob-fg)]">{related.title}</h3>
                        <p className="mt-2 line-clamp-2 text-xs leading-5 text-[var(--ob-mute)]">{related.prompt}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}
          </>
        )}

        {footer}
      </div>
    </main>
  );
}
