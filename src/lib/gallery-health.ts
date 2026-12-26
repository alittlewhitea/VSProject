import type { GalleryRow } from "./gallery";

const DEAD_IMAGE_STATUSES = new Set([403, 404, 410, 451]);
const SPAM_GALLERY_PATTERNS = [
  /\bchatgpt\b/i,
  /\bcheck\s+(?:the\s+)?comment/i,
  /\blink\s+in\s+(?:my\s+)?bio\b/i,
  /\bcomment\s+["'“”]?prompt["'“”]?/i,
  /\bdm\s+me\s+for\b/i,
  /\bfollow\s+for\s+more\s+prompts?\b/i
];
const IMAGE_CHECK_TIMEOUT_MS = 2500;
const PROBE_CACHE_TTL_MS = 10 * 60 * 1000;
const PROBE_CACHE_MAX_ENTRIES = 1000;
const PROBE_CONCURRENCY = 8;

const probeCache = new Map<string, { ok: boolean; expiresAt: number }>();

export type ImageProbeFetch = (
  input: string,
  init?: RequestInit
) => Promise<{ status: number }>;

function primaryImageUrl(row: GalleryRow) {
  return (row.thumbnail_url || row.image_url || "").trim();
}

function getCachedProbe(url: string): boolean | null {
  const cached = probeCache.get(url);
  if (!cached) return null;
  if (cached.expiresAt <= Date.now()) {
    probeCache.delete(url);
    return null;
  }
  return cached.ok;
}

function setCachedProbe(url: string, ok: boolean) {
  if (probeCache.size >= PROBE_CACHE_MAX_ENTRIES) {
    const oldestKey = probeCache.keys().next().value;
    if (oldestKey !== undefined) probeCache.delete(oldestKey);
  }
  probeCache.set(url, { ok, expiresAt: Date.now() + PROBE_CACHE_TTL_MS });
}

export async function isGalleryImageReachable(
  url: string,
  probeFetch: ImageProbeFetch = fetch
): Promise<boolean> {
  if (!url) return false;
  if (url.startsWith("/")) return true;
  if (!/^https?:\/\//i.test(url)) return true;

  const useCache = probeFetch === fetch;
  if (useCache) {
    const cached = getCachedProbe(url);
    if (cached !== null) return cached;
  }

  try {
    const response = await probeFetch(url, {
      method: "HEAD",
      redirect: "follow",
      signal: AbortSignal.timeout(IMAGE_CHECK_TIMEOUT_MS)
    });
    const ok = !DEAD_IMAGE_STATUSES.has(response.status);
    if (useCache) setCachedProbe(url, ok);
    return ok;
  } catch {
    // Fail open on transient network timeouts so healthy rows are not dropped during upstream blips.
    return true;
  }
}

export function isCleanGalleryRow(row: Pick<GalleryRow, "title" | "prompt">): boolean {
  const title = (row.title || "").trim();
  const prompt = (row.prompt || "").trim();
  const combined = `${title}\n${prompt}`;
  if (!combined.trim()) return false;
  return !SPAM_GALLERY_PATTERNS.some((pattern) => pattern.test(combined));
}

export async function filterReachableGalleryRows(
  rows: GalleryRow[],
  options: { limit?: number; probeFetch?: ImageProbeFetch } = {}
): Promise<GalleryRow[]> {
  const { limit = rows.length, probeFetch = fetch } = options;
  const cleanRows = rows.filter(isCleanGalleryRow);
  if (!cleanRows.length || limit <= 0) return [];

  const resolved: Array<GalleryRow | null> = new Array(cleanRows.length).fill(null);
  let cursor = 0;

  const worker = async () => {
    while (cursor < cleanRows.length) {
      const index = cursor++;
      const row = cleanRows[index];
      const primary = primaryImageUrl(row);
      const primaryOk = await isGalleryImageReachable(primary, probeFetch);
      if (primaryOk) {
        resolved[index] = row;
        continue;
      }
      // If a separate thumbnail URL is dead (e.g. 403/404) but the original image_url is reachable, fall back cleanly.
      const fallback = (row.image_url || "").trim();
      if (row.thumbnail_url && fallback && fallback !== primary) {
        const fallbackOk = await isGalleryImageReachable(fallback, probeFetch);
        if (fallbackOk) {
          resolved[index] = { ...row, thumbnail_url: null };
        }
      }
    }
  };

  const workerCount = Math.min(PROBE_CONCURRENCY, cleanRows.length);
  await Promise.all(Array.from({ length: workerCount }, () => worker()));

  return resolved
    .filter((row): row is GalleryRow => row !== null)
    .slice(0, limit);
}
