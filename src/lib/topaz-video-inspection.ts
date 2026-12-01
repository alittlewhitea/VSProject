import { createHmac, timingSafeEqual } from "node:crypto";
import { execFile } from "node:child_process";
import { createWriteStream } from "node:fs";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import { promisify } from "node:util";
import { ownStudioMediaId, readStudioVideo, StudioMediaError } from "./r2-studio-media";
import { validTopazVideoMetadata, type TopazVideoMetadata, type TopazVideoSource } from "./topaz-video-upscale";
import {
  SEED_AUDIO_MAX_FPS,
  SEED_AUDIO_MAX_SECONDS,
  SEED_AUDIO_MIN_FPS,
  SEED_AUDIO_MIN_SECONDS,
  validSeedAudioVideoMetadata,
  type SeedAudioVideoMetadata,
  type SeedAudioVideoSource
} from "./seed-audio-translation";

const run = promisify(execFile);
const activeInspections = new Set<string>();

function signature(userId: string, id: string, expires: number, info: TopazVideoMetadata, purpose = "topaz-video-metadata") {
  const secret = process.env.AUTH_SESSION_SECRET?.trim() || process.env.R2_SECRET_ACCESS_KEY?.trim();
  if (!secret) throw new StudioMediaError("Video verification is unavailable.", 503);
  return createHmac("sha256", secret).update(JSON.stringify([
    purpose, userId, id, expires, info.width, info.height, info.duration, info.fps
  ])).digest("hex");
}

export function verifyTopazVideoSource(userId: string, url: string, value: unknown) {
  const id = ownStudioMediaId(url);
  if (!id || !value || typeof value !== "object") throw invalidSource();
  const source = value as TopazVideoMetadata & { proof?: string };
  if (!validTopazVideoMetadata(source) || typeof source.proof !== "string") throw invalidSource();
  const proof = /^(\d{13})\.([a-f0-9]{64})$/.exec(source.proof);
  if (!proof || Number(proof[1]) <= Date.now()) throw invalidSource();
  const { width, height, duration, fps } = source;
  const metadata = { width, height, duration, fps };
  const expected = signature(userId, id, Number(proof[1]), metadata, "topaz-video-metadata");
  if (!timingSafeEqual(Buffer.from(expected, "hex"), Buffer.from(proof[2], "hex"))) throw invalidSource();
  return metadata;
}

export function verifySeedAudioVideoSource(userId: string, url: string, value: unknown): SeedAudioVideoMetadata {
  const id = ownStudioMediaId(url);
  if (!id || !/\.(?:mp4|mov)$/i.test(id) || !value || typeof value !== "object") throw invalidSource();
  const source = value as SeedAudioVideoMetadata & { proof?: string };
  if (!validSeedAudioVideoMetadata(source) || typeof source.proof !== "string") throw invalidSource();
  const proof = /^(\d{13})\.([a-f0-9]{64})$/.exec(source.proof);
  if (!proof || Number(proof[1]) <= Date.now()) throw invalidSource();
  const { width, height, duration, fps } = source;
  const metadata = { width, height, duration, fps };
  const expected = signature(userId, id, Number(proof[1]), metadata, "seed-audio-video-metadata");
  if (!timingSafeEqual(Buffer.from(expected, "hex"), Buffer.from(proof[2], "hex"))) throw invalidSource();
  return metadata;
}

function invalidSource() {
  return new StudioMediaError("Select your video again to check its duration and price.", 400);
}

function parseFps(value: string | undefined) {
  const [numerator, denominator] = (value || "").split("/").map(Number);
  return numerator / (denominator ?? 1);
}

async function probeStudioVideo(userId: string, id: string, formats: string): Promise<TopazVideoMetadata> {
  if (activeInspections.has(userId) || activeInspections.size >= 3) {
    throw new StudioMediaError("Video checks are busy. Try again shortly.", 429);
  }
  activeInspections.add(userId);
  let directory: string | undefined;
  try {
    directory = await mkdtemp(path.join(tmpdir(), "dreamface-video-"));
    const input = path.join(directory, "source");
    await pipeline(await readStudioVideo(userId, id), createWriteStream(input, { flags: "wx" }), {
      signal: AbortSignal.timeout(45_000)
    });
    const { stdout } = await run(process.env.FFPROBE_PATH?.trim() || "ffprobe", [
      "-v", "error", "-protocol_whitelist", "file,pipe", "-format_whitelist", formats,
      "-select_streams", "v:0", "-show_entries",
      "format=duration:stream=width,height,avg_frame_rate,r_frame_rate,duration:stream_side_data=rotation",
      "-of", "json", input
    ], { timeout: 12_000, maxBuffer: 32_768, windowsHide: true });
    const data = JSON.parse(stdout);
    const stream = data.streams?.[0];
    const durations = [data.format?.duration, stream?.duration].map(Number).filter(Number.isFinite);
    const rotation = Number(stream?.side_data_list?.[0]?.rotation || 0);
    const portrait = Math.abs(rotation) % 180 === 90;
    return {
      width: Number(portrait ? stream?.height : stream?.width),
      height: Number(portrait ? stream?.width : stream?.height),
      duration: Math.max(...durations),
      fps: parseFps(stream?.avg_frame_rate) || parseFps(stream?.r_frame_rate)
    };
  } catch (error) {
    if (error instanceof StudioMediaError) throw error;
    if ((error as NodeJS.ErrnoException).code === "ENOENT") throw new StudioMediaError("Video verification is temporarily unavailable.", 503);
    throw new StudioMediaError("This video could not be inspected. Choose an MP4 or MOV file and try again.", 400);
  } finally {
    activeInspections.delete(userId);
    if (directory) await rm(directory, { recursive: true, force: true }).catch(() => null);
  }
}

export async function inspectTopazVideo(userId: string, url: string): Promise<TopazVideoSource> {
  const id = ownStudioMediaId(url);
  if (!id) throw invalidSource();
  const info = await probeStudioVideo(userId, id, "mov,matroska,webm");
  if (!validTopazVideoMetadata(info)) throw new StudioMediaError("Choose a readable video up to 5 minutes long.", 400);
  const expires = Date.now() + 8 * 60 * 60 * 1000;
  return { url, ...info, proof: `${expires}.${signature(userId, id, expires, info, "topaz-video-metadata")}` };
}

export async function inspectSeedAudioVideo(userId: string, url: string): Promise<SeedAudioVideoSource> {
  const id = ownStudioMediaId(url);
  if (!id) throw invalidSource();
  if (!/\.(?:mp4|mov)$/i.test(id)) {
    throw new StudioMediaError("Seed Audio 1.5 requires an MP4 or MOV video file.", 400);
  }
  const info = await probeStudioVideo(userId, id, "mov");
  if (!Number.isFinite(info.duration) || info.duration < SEED_AUDIO_MIN_SECONDS || info.duration > SEED_AUDIO_MAX_SECONDS) {
    throw new StudioMediaError(`Choose a video between ${SEED_AUDIO_MIN_SECONDS} seconds and ${SEED_AUDIO_MAX_SECONDS / 60} minutes long.`, 400);
  }
  if (!Number.isFinite(info.fps) || info.fps < SEED_AUDIO_MIN_FPS || info.fps > SEED_AUDIO_MAX_FPS) {
    throw new StudioMediaError(`Choose a video between ${SEED_AUDIO_MIN_FPS} and ${SEED_AUDIO_MAX_FPS} fps.`, 400);
  }
  if (!validSeedAudioVideoMetadata(info)) {
    throw new StudioMediaError("This video could not be verified. Choose an MP4 or MOV clip (4s–6m, 12–60 fps).", 400);
  }
  const expires = Date.now() + 8 * 60 * 60 * 1000;
  return { url, ...info, proof: `${expires}.${signature(userId, id, expires, info, "seed-audio-video-metadata")}` };
}
