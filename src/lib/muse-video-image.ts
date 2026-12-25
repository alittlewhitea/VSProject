import { createHash } from "node:crypto";
import { lookup } from "node:dns/promises";
import http from "node:http";
import https from "node:https";
import { isIP } from "node:net";
import sharp from "sharp";
import { isPublicAudioAddress } from "./audio-download";
import { MUSE_VIDEO_2_MAX_IMAGE_EDGE, MUSE_VIDEO_2_TARGET_IMAGE_EDGE } from "./muse-video";
import {
  ownStudioMediaId,
  r2MediaEnabled,
  readStudioImage,
  saveStudioImage,
  signStudioMediaRead
} from "./r2-studio-media";
import { mediaUploadLimits } from "./studio-media";

const MAX_INPUT_PIXELS = 268_402_689; // 16384 x 16384 safety ceiling against decompression bombs
const MAX_IMAGE_BYTES = mediaUploadLimits.image;
const MAX_REDIRECTS = 3;
const IMAGE_DOWNLOAD_TIMEOUT_MS = 15_000;
const RESIZE_CONCURRENCY = 4;

export class MuseVideoImageError extends Error {
  constructor(message: string, public status = 400) {
    super(message);
    this.name = "MuseVideoImageError";
  }
}

class BlockedImageUrlError extends MuseVideoImageError {
  constructor(message: string) {
    super(message, 400);
    this.name = "BlockedImageUrlError";
  }
}

export type NormalizedMuseVideoImage =
  | {
      resized: false;
      width: number;
      height: number;
    }
  | {
      resized: true;
      buffer: Buffer;
      extension: "jpg" | "webp";
      contentType: "image/jpeg" | "image/webp";
      width: number;
      height: number;
    };

function effectiveDimensions(metadata: sharp.Metadata): { width: number; height: number } | null {
  const width = metadata.width ?? 0;
  const height = metadata.height ?? 0;
  if (!width || !height) return null;
  const rotated = metadata.orientation !== undefined && metadata.orientation >= 5 && metadata.orientation <= 8;
  return rotated ? { width: height, height: width } : { width, height };
}

/**
 * Inspects an image buffer and downscales it only when its oriented dimensions
 * exceed `maxEdge` (4096px for Meta Muse Video 2). Preserves transparency as
 * WebP and encodes opaque images as high-quality JPEG.
 */
export async function normalizeImageBufferForMuseVideo2(
  buffer: Buffer,
  options?: { maxEdge?: number; targetEdge?: number }
): Promise<NormalizedMuseVideoImage> {
  const maxEdge = options?.maxEdge ?? MUSE_VIDEO_2_MAX_IMAGE_EDGE;
  const targetEdge = Math.min(maxEdge, options?.targetEdge ?? MUSE_VIDEO_2_TARGET_IMAGE_EDGE);

  let metadata: sharp.Metadata;
  try {
    metadata = await sharp(buffer, { limitInputPixels: MAX_INPUT_PIXELS }).metadata();
  } catch {
    throw new MuseVideoImageError("The reference image could not be decoded. Please use a valid JPG, PNG, or WebP image.", 400);
  }

  const dims = effectiveDimensions(metadata);
  if (!dims) {
    throw new MuseVideoImageError("The reference image dimensions could not be read. Please use a valid JPG, PNG, or WebP image.", 400);
  }

  if (Math.max(dims.width, dims.height) <= maxEdge) {
    return { resized: false, width: dims.width, height: dims.height };
  }

  const pipeline = sharp(buffer, { limitInputPixels: MAX_INPUT_PIXELS })
    .rotate()
    .resize({
      width: targetEdge,
      height: targetEdge,
      fit: "inside",
      withoutEnlargement: true
    });

  const preserveAlpha = Boolean(metadata.hasAlpha);
  const { data, info } = preserveAlpha
    ? await pipeline.webp({ quality: 90 }).toBuffer({ resolveWithObject: true })
    : await pipeline.jpeg({ quality: 90, mozjpeg: true }).toBuffer({ resolveWithObject: true });

  return {
    resized: true,
    buffer: data,
    extension: preserveAlpha ? "webp" : "jpg",
    contentType: preserveAlpha ? "image/webp" : "image/jpeg",
    width: info.width,
    height: info.height
  };
}

/**
 * SSRF-hardened image downloader following the same DNS-pinning model as
 * `downloadAudio`: only public HTTP/HTTPS hosts on standard ports, no private
 * or reserved IP ranges, bounded redirects and size.
 */
export async function downloadPublicImage(
  value: string,
  deadline = Date.now() + IMAGE_DOWNLOAD_TIMEOUT_MS,
  redirects = 0
): Promise<Buffer> {
  if (value.length > 8192 || redirects > MAX_REDIRECTS) {
    throw new BlockedImageUrlError("Reference image URL has too many redirects or is too long.");
  }
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new BlockedImageUrlError("Use a public HTTP or HTTPS reference image URL.");
  }
  const hostname = url.hostname.replace(/^\[|\]$/g, "");
  if (
    !["http:", "https:"].includes(url.protocol) ||
    url.username ||
    url.password ||
    (url.port && url.port !== (url.protocol === "https:" ? "443" : "80")) ||
    hostname.toLowerCase() === "localhost" ||
    hostname.toLowerCase().endsWith(".localhost")
  ) {
    throw new BlockedImageUrlError("Use a public HTTP or HTTPS reference image URL.");
  }

  const remaining = deadline - Date.now();
  if (remaining <= 0) throw new Error("Reference image download timed out.");

  let dnsTimer: ReturnType<typeof setTimeout> | undefined;
  let addresses: { address: string; family: number }[];
  try {
    addresses = isIP(hostname)
      ? [{ address: hostname, family: isIP(hostname) }]
      : await Promise.race([
          lookup(hostname, { all: true, verbatim: true }),
          new Promise<never>((_, reject) => {
            dnsTimer = setTimeout(() => reject(new Error("Reference image DNS timed out.")), Math.min(remaining, 4000));
          })
        ]);
  } finally {
    clearTimeout(dnsTimer);
  }

  if (!addresses.length || addresses.some((row) => !isPublicAudioAddress(row.address))) {
    throw new BlockedImageUrlError("Private or reserved reference image addresses are not allowed.");
  }

  const pinned = addresses[0];
  return new Promise<Buffer>((resolve, reject) => {
    const request = (url.protocol === "https:" ? https : http).get(
      url,
      {
        agent: false,
        headers: {
          Accept: "image/*,application/octet-stream;q=0.8",
          "Accept-Encoding": "identity"
        },
        lookup: ((_name: string, options: { all?: boolean } | undefined, callback: (...args: unknown[]) => void) =>
          options?.all ? callback(null, [pinned]) : callback(null, pinned.address, pinned.family)) as never
      },
      (response) => {
        const status = response.statusCode || 0;
        if ([301, 302, 303, 307, 308].includes(status)) {
          const location = response.headers.location;
          response.destroy();
          if (!location) {
            reject(new Error("Invalid image redirect."));
            return;
          }
          try {
            downloadPublicImage(new URL(location, url).toString(), deadline, redirects + 1).then(resolve, reject);
          } catch {
            reject(new Error("Invalid image redirect."));
          }
          return;
        }
        if (status !== 200) {
          response.destroy();
          reject(new Error(`Reference image returned HTTP ${status}.`));
          return;
        }
        if (
          (response.headers["content-encoding"] || "identity") !== "identity" ||
          Number(response.headers["content-length"] || 0) > MAX_IMAGE_BYTES
        ) {
          response.destroy();
          reject(new Error("Reference image exceeds the 30 MB limit."));
          return;
        }
        const chunks: Buffer[] = [];
        let size = 0;
        response.on("data", (chunk) => {
          size += chunk.length;
          if (size > MAX_IMAGE_BYTES) {
            response.destroy(new Error("Reference image exceeds the 30 MB limit."));
            return;
          }
          chunks.push(Buffer.from(chunk));
        });
        response.on("error", reject);
        response.on("end", () => (size ? resolve(Buffer.concat(chunks)) : reject(new Error("Reference image is empty."))));
      }
    );
    const timer = setTimeout(() => request.destroy(new Error("Reference image download timed out.")), Math.max(1, deadline - Date.now()));
    request.on("error", reject);
    request.on("close", () => clearTimeout(timer));
  });
}

function decodeDataImageUrl(value: string): Buffer | null {
  const match = /^data:image\/(?:jpeg|png|webp|bmp|tiff|gif|heic|heif);base64,([A-Za-z0-9+/=]+)$/i.exec(value);
  if (!match) return null;
  if (match[1].length > Math.ceil((MAX_IMAGE_BYTES * 4) / 3) + 4) {
    throw new MuseVideoImageError("Reference image must be smaller than 30 MB.", 400);
  }
  return Buffer.from(match[1], "base64");
}

async function persistResizedImage(
  userId: string,
  resized: Extract<NormalizedMuseVideoImage, { resized: true }>
): Promise<string> {
  if (r2MediaEnabled()) {
    const digest = createHash("sha256").update(resized.buffer).digest("hex");
    const saved = await saveStudioImage(userId, resized.buffer, resized.extension, digest);
    return signStudioMediaRead(userId, saved.id, 86400, "image");
  }
  return `data:${resized.contentType};base64,${resized.buffer.toString("base64")}`;
}

export async function prepareMuseVideo2Image(userId: string, rawUrl: string): Promise<string> {
  const url = typeof rawUrl === "string" ? rawUrl.trim() : "";
  if (!url) return url;

  if (url.startsWith("data:")) {
    const bytes = decodeDataImageUrl(url);
    if (!bytes) return url;
    const normalized = await normalizeImageBufferForMuseVideo2(bytes);
    return normalized.resized ? persistResizedImage(userId, normalized) : url;
  }

  const ownId = ownStudioMediaId(url);
  if (ownId) {
    const bytes = await readStudioImage(userId, ownId);
    const normalized = await normalizeImageBufferForMuseVideo2(bytes);
    if (!normalized.resized) {
      return signStudioMediaRead(userId, ownId, 86400, "image");
    }
    return persistResizedImage(userId, normalized);
  }

  let bytes: Buffer;
  try {
    bytes = await downloadPublicImage(url);
  } catch (error) {
    if (error instanceof BlockedImageUrlError) throw error;
    // Fail open on transient upstream fetch errors so an external host that
    // blocks server-side fetches does not regress a URL fal.ai can still read.
    return url;
  }

  const normalized = await normalizeImageBufferForMuseVideo2(bytes);
  return normalized.resized ? persistResizedImage(userId, normalized) : url;
}

export async function prepareMuseVideo2Images(userId: string, imageUrls?: string[]): Promise<string[] | undefined> {
  if (!Array.isArray(imageUrls) || !imageUrls.length) return imageUrls;
  const results = new Array<string>(imageUrls.length);
  let cursor = 0;

  async function worker() {
    while (cursor < imageUrls!.length) {
      const index = cursor++;
      results[index] = await prepareMuseVideo2Image(userId, imageUrls![index]);
    }
  }

  await Promise.all(Array.from({ length: Math.min(RESIZE_CONCURRENCY, imageUrls.length) }, () => worker()));
  return results;
}
