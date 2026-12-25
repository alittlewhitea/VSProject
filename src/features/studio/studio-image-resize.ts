export const VIDEO_UPLOAD_MAX_IMAGE_EDGE = 2048;

const RESIZABLE_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_PNG_RESIZED_BYTES = 15 * 1024 * 1024;

export function fitImageDimensions(width: number, height: number, maxEdge: number) {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0 || maxEdge <= 0) {
    return { width: Math.max(1, Math.round(width || 1)), height: Math.max(1, Math.round(height || 1)), resized: false };
  }
  const longest = Math.max(width, height);
  if (longest <= maxEdge) {
    return { width: Math.round(width), height: Math.round(height), resized: false };
  }
  const scale = maxEdge / longest;
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
    resized: true
  };
}

type DecodedImage = {
  source: CanvasImageSource;
  width: number;
  height: number;
  cleanup: () => void;
};

async function decodeBrowserImage(file: Blob): Promise<DecodedImage | null> {
  if (typeof createImageBitmap === "function") {
    try {
      const bitmap = await createImageBitmap(file);
      return {
        source: bitmap,
        width: bitmap.width,
        height: bitmap.height,
        cleanup: () => bitmap.close()
      };
    } catch {
      // Fall through to HTMLImageElement fallback.
    }
  }
  if (typeof Image === "undefined" || typeof URL === "undefined" || typeof URL.createObjectURL !== "function") {
    return null;
  }
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const element = new Image();
      const timer = setTimeout(() => {
        element.src = "";
        reject(new Error("Image decode timed out."));
      }, 10_000);
      element.onload = () => {
        clearTimeout(timer);
        resolve(element);
      };
      element.onerror = () => {
        clearTimeout(timer);
        reject(new Error("Image decode failed."));
      };
      element.src = objectUrl;
    });
    return {
      source: img,
      width: img.naturalWidth,
      height: img.naturalHeight,
      cleanup: () => URL.revokeObjectURL(objectUrl)
    };
  } catch {
    URL.revokeObjectURL(objectUrl);
    return null;
  }
}

function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality?: number): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), type, quality);
  });
}

function renamedFileName(originalName: string, mimeType: string) {
  const ext = mimeType === "image/png" ? "png" : mimeType === "image/webp" ? "webp" : "jpg";
  const base = originalName.replace(/\.[^.]+$/, "") || "image";
  return `${base}.${ext}`;
}

export function canResizeStudioImageFile(file: unknown): file is File {
  return (
    typeof Blob !== "undefined" &&
    file instanceof Blob &&
    typeof document !== "undefined" &&
    RESIZABLE_IMAGE_TYPES.has(file.type)
  );
}

/**
 * Scales oversized browser image uploads down to fit within `maxEdge` on the
 * longest side while preserving aspect ratio. Images already within `maxEdge`
 * are returned untouched with zero quality loss.
 */
export async function prepareStudioImageFile(file: File, maxEdge = VIDEO_UPLOAD_MAX_IMAGE_EDGE): Promise<File> {
  if (!maxEdge || !canResizeStudioImageFile(file)) {
    return file;
  }

  const decoded = await decodeBrowserImage(file);
  if (!decoded) return file;

  try {
    const target = fitImageDimensions(decoded.width, decoded.height, maxEdge);
    if (!target.resized) return file;

    const canvas = document.createElement("canvas");
    canvas.width = target.width;
    canvas.height = target.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(decoded.source, 0, 0, target.width, target.height);

    let outputType = file.type;
    let blob = await canvasToBlob(canvas, outputType, outputType === "image/png" ? undefined : 0.92);

    if (outputType === "image/png" && (!blob || blob.size > Math.min(file.size, MAX_PNG_RESIZED_BYTES))) {
      const webpBlob = await canvasToBlob(canvas, "image/webp", 0.92);
      if (webpBlob && (!blob || webpBlob.size < blob.size)) {
        blob = webpBlob;
        outputType = webpBlob.type || "image/webp";
      }
    }

    if (!blob) return file;
    const finalType = blob.type || outputType;
    const name = file instanceof File ? renamedFileName(file.name, finalType) : renamedFileName("image", finalType);
    return new File([blob], name, {
      type: finalType,
      lastModified: file instanceof File ? file.lastModified : Date.now()
    });
  } catch {
    return file;
  } finally {
    decoded.cleanup();
  }
}
