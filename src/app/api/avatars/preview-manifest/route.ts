import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type AvatarPreviewManifest = {
  version?: number;
  updatedAt?: string;
  baseUrl: string;
  items: Record<string, string>;
};

const DEFAULT_MANIFEST_URL = "https://media.dreamface.io/avatar-previews/manifest.json";
const CACHE_TTL_MS = 5 * 60_000;

let fallbackManifestPromise: Promise<AvatarPreviewManifest> | null = null;
let cachedManifest: { expiresAt: number; data: AvatarPreviewManifest } | null = null;
let inFlightManifest: Promise<AvatarPreviewManifest> | null = null;

function normalizeManifest(raw: unknown): AvatarPreviewManifest | null {
  if (!raw || typeof raw !== "object") return null;
  const candidate = raw as Partial<AvatarPreviewManifest>;
  const baseUrl = typeof candidate.baseUrl === "string" ? candidate.baseUrl.replace(/\/+$/, "") : "";
  if (!baseUrl) return null;
  const items: Record<string, string> = {};
  if (candidate.items && typeof candidate.items === "object") {
    for (const [id, file] of Object.entries(candidate.items)) {
      if (typeof id === "string" && id && typeof file === "string" && file && !file.includes("..")) {
        items[id] = file;
      }
    }
  }
  return {
    version: typeof candidate.version === "number" ? candidate.version : 1,
    ...(typeof candidate.updatedAt === "string" ? { updatedAt: candidate.updatedAt } : {}),
    baseUrl,
    items
  };
}

function loadFallbackManifest(): Promise<AvatarPreviewManifest> {
  if (!fallbackManifestPromise) {
    fallbackManifestPromise = readFile(join(process.cwd(), "public", "data", "avatar-preview-videos.json"), "utf8")
      .then((text) => normalizeManifest(JSON.parse(text)) ?? { version: 1, baseUrl: "", items: {} })
      .catch(() => ({ version: 1, baseUrl: "", items: {} }));
  }
  return fallbackManifestPromise;
}

async function resolvePreviewManifest(): Promise<AvatarPreviewManifest> {
  const fallback = await loadFallbackManifest();
  const remoteUrl = (process.env.AVATAR_PREVIEW_MANIFEST_URL || DEFAULT_MANIFEST_URL).trim();
  if (!remoteUrl.startsWith("https://")) return fallback;

  try {
    const response = await fetch(remoteUrl, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(4_000)
    });
    if (!response.ok) return fallback;
    const remote = normalizeManifest(await response.json());
    if (!remote) return fallback;
    return {
      version: remote.version ?? 1,
      ...(remote.updatedAt ? { updatedAt: remote.updatedAt } : {}),
      baseUrl: remote.baseUrl || fallback.baseUrl,
      items: { ...fallback.items, ...remote.items }
    };
  } catch {
    return fallback;
  }
}

export async function GET() {
  const now = Date.now();
  if (!cachedManifest || cachedManifest.expiresAt <= now) {
    if (!inFlightManifest) {
      inFlightManifest = resolvePreviewManifest()
        .then((data) => {
          cachedManifest = { expiresAt: Date.now() + CACHE_TTL_MS, data };
          return data;
        })
        .finally(() => {
          inFlightManifest = null;
        });
    }
    const data = await inFlightManifest;
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, max-age=300, stale-while-revalidate=3600"
      }
    });
  }

  return NextResponse.json(cachedManifest.data, {
    headers: {
      "Cache-Control": "public, max-age=300, stale-while-revalidate=3600"
    }
  });
}
