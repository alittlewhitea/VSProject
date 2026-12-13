import { execFile } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { promisify } from "node:util";
import { GetObjectCommand, HeadObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

const execFileAsync = promisify(execFile);

function loadEnvFile(filePath) {
  if (!existsSync(filePath)) return;
  for (const rawLine of readFileSync(filePath, "utf8").split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    if (process.env[key]) continue;
    let value = line.slice(eq + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    process.env[key] = value;
  }
}

function parseArgs(argv) {
  const args = {
    limit: 0, // 0 = all public groups
    includeLooks: true,
    maxNew: 120, // cap newly transcoded videos per run (0 = unlimited)
    concurrency: 4,
    seconds: 5,
    width: 480,
    baseUrl: "https://media.dreamface.io/avatar-previews",
    prefix: "avatar-previews",
    manifestPath: "public/data/avatar-preview-videos.json",
    outDir: "",
    writeManifest: false,
    force: false
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--write-manifest") args.writeManifest = true;
    else if (arg === "--force") args.force = true;
    else if (arg === "--no-looks") args.includeLooks = false;
    else if (arg === "--include-looks") args.includeLooks = true;
    else if (arg.startsWith("--limit=")) {
      const parsed = Number.parseInt(arg.slice(8), 10);
      args.limit = Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    } else if (arg.startsWith("--max-new=")) {
      const parsed = Number.parseInt(arg.slice(10), 10);
      args.maxNew = Number.isFinite(parsed) && parsed >= 0 ? parsed : 120;
    } else if (arg.startsWith("--concurrency=")) args.concurrency = Math.min(8, Math.max(1, Number.parseInt(arg.slice(14), 10) || 4));
    else if (arg.startsWith("--seconds=")) args.seconds = Math.min(10, Math.max(2, Number.parseInt(arg.slice(10), 10) || 5));
    else if (arg.startsWith("--width=")) args.width = Math.min(720, Math.max(240, Number.parseInt(arg.slice(8), 10) || 480));
    else if (arg.startsWith("--base-url=")) args.baseUrl = arg.slice(11).replace(/\/+$/, "");
    else if (arg.startsWith("--prefix=")) args.prefix = arg.slice(9).replace(/^\/+|\/+$/g, "");
    else if (arg.startsWith("--out-dir=")) args.outDir = arg.slice(10);
    else if (arg.startsWith("--manifest=")) args.manifestPath = arg.slice(11);
  }
  return args;
}

function createR2Client() {
  const accountId = (process.env.R2_MEDIA_ACCOUNT_ID || process.env.R2_ACCOUNT_ID || "").trim();
  const bucket = (process.env.R2_MEDIA_BUCKET_NAME || "").trim();
  const accessKeyId = (process.env.R2_MEDIA_ACCESS_KEY_ID || process.env.R2_ACCESS_KEY_ID || "").trim();
  const secretAccessKey = (process.env.R2_MEDIA_SECRET_ACCESS_KEY || process.env.R2_SECRET_ACCESS_KEY || "").trim();
  if (!accountId || !bucket || !accessKeyId || !secretAccessKey) return null;
  const client = new S3Client({
    region: "auto",
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    forcePathStyle: true,
    credentials: { accessKeyId, secretAccessKey },
    requestChecksumCalculation: "WHEN_REQUIRED",
    responseChecksumValidation: "WHEN_REQUIRED"
  });
  return { client, bucket };
}

async function fetchGroupLooks(apiKey, groupId, limit = 50) {
  const looks = [];
  const seen = new Set();
  let token = null;
  while (looks.length < limit) {
    const params = new URLSearchParams({ ownership: "public", limit: String(Math.min(50, limit - looks.length)), group_id: groupId });
    if (token) params.set("token", token);
    const response = await fetch(`https://api.heygen.com/v3/avatars/looks?${params}`, {
      headers: { "X-Api-Key": apiKey, Accept: "application/json" },
      signal: AbortSignal.timeout(15_000)
    });
    if (!response.ok) break;
    const payload = await response.json();
    const rows = Array.isArray(payload?.data) ? payload.data : [];
    for (const row of rows) {
      if (!row?.id || seen.has(row.id)) continue;
      seen.add(row.id);
      const previewVideoUrl = typeof row.preview_video_url === "string" && row.preview_video_url.startsWith("https://")
        ? row.preview_video_url
        : null;
      if (previewVideoUrl) {
        looks.push({
          id: String(row.id),
          name: String(row.name || row.id),
          previewVideoUrl
        });
      }
      if (looks.length >= limit) break;
    }
    if (!payload?.has_more || !payload?.next_token || payload.next_token === token) break;
    token = payload.next_token;
  }
  return looks;
}

async function fetchPublicAvatarGroups(apiKey, limit) {
  const groups = [];
  const seen = new Set();
  let token = null;
  const cap = limit > 0 ? limit : Number.POSITIVE_INFINITY;
  while (groups.length < cap) {
    const params = new URLSearchParams({ ownership: "public", limit: "50" });
    if (token) params.set("token", token);
    const response = await fetch(`https://api.heygen.com/v3/avatars?${params}`, {
      headers: { "X-Api-Key": apiKey, Accept: "application/json" },
      signal: AbortSignal.timeout(20_000)
    });
    if (!response.ok) throw new Error(`HeyGen API failed with status ${response.status}`);
    const payload = await response.json();
    const rows = Array.isArray(payload?.data) ? payload.data : [];
    for (const row of rows) {
      if (!row?.id || seen.has(row.id)) continue;
      seen.add(row.id);
      groups.push({
        id: String(row.id),
        name: String(row.name || row.id),
        previewVideoUrl: typeof row.preview_video_url === "string" && row.preview_video_url.startsWith("https://")
          ? row.preview_video_url
          : null
      });
      if (groups.length >= cap) break;
    }
    if (!payload?.has_more || !payload?.next_token || payload.next_token === token) break;
    token = payload.next_token;
  }
  return groups;
}

async function transcodePreview(ffmpegPath, sourceUrl, outputPath, { seconds, width }) {
  mkdirSync(dirname(outputPath), { recursive: true });
  const tempPath = `${outputPath}.tmp.mp4`;
  try {
    await execFileAsync(
      ffmpegPath,
      [
        "-y",
        "-hide_banner",
        "-loglevel", "error",
        "-rw_timeout", "20000000",
        "-t", String(seconds),
        "-i", sourceUrl,
        "-an",
        "-sn",
        "-dn",
        "-vf", `scale='min(${width},iw)':-2:flags=lanczos,fps=24`,
        "-c:v", "libx264",
        "-profile:v", "main",
        "-pix_fmt", "yuv420p",
        "-preset", "medium",
        "-crf", "28",
        "-maxrate", "900k",
        "-bufsize", "1800k",
        "-movflags", "+faststart",
        tempPath
      ],
      { timeout: 120_000, maxBuffer: 2 * 1024 * 1024 }
    );
    const bytes = statSync(tempPath).size;
    if (bytes < 4096) throw new Error(`Transcoded output too small (${bytes} bytes)`);
    if (existsSync(outputPath)) rmSync(outputPath, { force: true });
    writeFileSync(outputPath, readFileSync(tempPath));
    rmSync(tempPath, { force: true });
    return bytes;
  } catch (error) {
    rmSync(tempPath, { force: true });
    throw error;
  }
}

async function readManifestFromR2(r2, key) {
  try {
    const response = await r2.client.send(new GetObjectCommand({ Bucket: r2.bucket, Key: key }));
    const text = await response.Body?.transformToString();
    if (!text) return null;
    const parsed = JSON.parse(text);
    return parsed && typeof parsed === "object" && parsed.items && typeof parsed.items === "object" ? parsed : null;
  } catch {
    return null;
  }
}

async function existsInR2(r2, key) {
  try {
    await r2.client.send(new HeadObjectCommand({ Bucket: r2.bucket, Key: key }));
    return true;
  } catch {
    return false;
  }
}

async function uploadToR2(r2, key, filePath) {
  const body = readFileSync(filePath);
  await r2.client.send(
    new PutObjectCommand({
      Bucket: r2.bucket,
      Key: key,
      Body: body,
      ContentType: "video/mp4",
      CacheControl: "public, max-age=31536000, immutable"
    })
  );
  return body.length;
}

async function uploadManifestToR2(r2, key, manifest) {
  const body = Buffer.from(JSON.stringify(manifest, null, 2) + "\n", "utf8");
  await r2.client.send(
    new PutObjectCommand({
      Bucket: r2.bucket,
      Key: key,
      Body: body,
      ContentType: "application/json; charset=utf-8",
      CacheControl: "public, max-age=300, stale-while-revalidate=3600"
    })
  );
  return body.length;
}

async function main() {
  const root = process.cwd();
  loadEnvFile(join(root, ".env.local"));
  const args = parseArgs(process.argv.slice(2));
  const apiKey = (process.env.HEYGEN_API_KEY || "").trim();
  if (!apiKey) throw new Error("HEYGEN_API_KEY is required.");

  const ffmpegPath = (process.env.FFMPEG_PATH || "ffmpeg").trim();
  const r2 = createR2Client();
  if (!r2 && !args.outDir) {
    throw new Error(
      "Set R2_MEDIA_ACCOUNT_ID (or R2_ACCOUNT_ID), R2_MEDIA_BUCKET_NAME, R2_MEDIA_ACCESS_KEY_ID, R2_MEDIA_SECRET_ACCESS_KEY to upload directly to R2, or pass --out-dir=<path> to export transcoded MP4s locally."
    );
  }

  const manifestFile = resolve(root, args.manifestPath);
  const manifestR2Key = `${args.prefix}/manifest.json`;
  const localManifest = existsSync(manifestFile)
    ? JSON.parse(readFileSync(manifestFile, "utf8"))
    : { version: 1, baseUrl: args.baseUrl, items: {} };
  const remoteManifest = r2 ? await readManifestFromR2(r2, manifestR2Key) : null;
  const items = {
    ...(localManifest.items || {}),
    ...(remoteManifest?.items || {})
  };
  console.log(`Loaded existing manifest entries: local=${Object.keys(localManifest.items || {}).length}, r2=${Object.keys(remoteManifest?.items || {}).length}, merged=${Object.keys(items).length}`);

  console.log(`Fetching ${args.limit > 0 ? `up to ${args.limit}` : "all"} public HeyGen avatar groups...`);
  const groups = await fetchPublicAvatarGroups(apiKey, args.limit);

  const lookTargets = [];
  const needLooks = args.includeLooks ? groups : groups.filter((group) => !group.previewVideoUrl);
  if (needLooks.length > 0) {
    console.log(`Fetching looks for ${needLooks.length} groups (includeLooks=${args.includeLooks})...`);
    let lookCursor = 0;
    await Promise.all(Array.from({ length: Math.min(6, needLooks.length) }, async () => {
      while (lookCursor < needLooks.length) {
        const group = needLooks[lookCursor++];
        try {
          const looks = await fetchGroupLooks(apiKey, group.id, args.includeLooks ? 50 : 3);
          if (!group.previewVideoUrl && looks[0]?.previewVideoUrl) {
            group.previewVideoUrl = looks[0].previewVideoUrl;
          }
          if (args.includeLooks) {
            for (const look of looks) lookTargets.push(look);
          }
        } catch {
          // Ignore individual group lookup failures so one transient error never aborts the whole sync.
        }
      }
    }));
  }

  const targetMap = new Map();
  // Prioritize groups first so top-level avatar library cards always warm up first.
  for (const group of groups) {
    if (group.previewVideoUrl && !targetMap.has(group.id)) {
      targetMap.set(group.id, { id: group.id, name: group.name, previewVideoUrl: group.previewVideoUrl });
    }
  }
  for (const look of lookTargets) {
    if (look.previewVideoUrl && !targetMap.has(look.id)) {
      targetMap.set(look.id, look);
    }
  }
  const targets = [...targetMap.values()];
  console.log(`Discovered ${groups.length} groups and ${lookTargets.length} looks -> ${targets.length} unique preview targets.`);

  const workDir = args.outDir ? resolve(root, args.outDir, args.prefix) : join(tmpdir(), `dreamface-avatar-previews-${Date.now()}`);
  mkdirSync(workDir, { recursive: true });

  let cursor = 0;
  let started = 0;
  let uploaded = 0;
  let skipped = 0;
  let deferred = 0;
  let failed = 0;
  let totalBytes = 0;

  async function worker() {
    while (cursor < targets.length) {
      const index = cursor++;
      const target = targets[index];
      const fileName = `${target.id}.mp4`;
      const r2Key = `${args.prefix}/${fileName}`;
      const localPath = join(workDir, fileName);

      try {
        if (r2) {
          if (!args.force && items[target.id] === fileName) {
            skipped++;
            continue;
          }
          if (args.maxNew > 0 && started >= args.maxNew) {
            deferred++;
            continue;
          }
          if (!args.force && await existsInR2(r2, r2Key)) {
            items[target.id] = fileName;
            skipped++;
            console.log(`[${index + 1}/${targets.length}] INDEXED (R2 exists) ${target.name} (${target.id})`);
            continue;
          }
          if (args.maxNew > 0 && started >= args.maxNew) {
            deferred++;
            continue;
          }
          started++;
          const bytes = await transcodePreview(ffmpegPath, target.previewVideoUrl, localPath, args);
          await uploadToR2(r2, r2Key, localPath);
          if (!args.outDir) rmSync(localPath, { force: true });
          items[target.id] = fileName;
          uploaded++;
          totalBytes += bytes;
          console.log(`[${index + 1}/${targets.length}] UPLOADED ${target.name}: ${(bytes / 1024).toFixed(1)} KB -> ${args.baseUrl}/${fileName}`);
        } else {
          if (!args.force && existsSync(localPath) && statSync(localPath).size >= 4096) {
            const bytes = statSync(localPath).size;
            items[target.id] = fileName;
            skipped++;
            totalBytes += bytes;
            continue;
          }
          if (args.maxNew > 0 && started >= args.maxNew) {
            deferred++;
            continue;
          }
          started++;
          const bytes = await transcodePreview(ffmpegPath, target.previewVideoUrl, localPath, args);
          items[target.id] = fileName;
          uploaded++;
          totalBytes += bytes;
          console.log(`[${index + 1}/${targets.length}] EXPORTED ${target.name}: ${(bytes / 1024).toFixed(1)} KB -> ${localPath}`);
        }
      } catch (error) {
        failed++;
        console.error(`[${index + 1}/${targets.length}] FAILED ${target.name} (${target.id}):`, error instanceof Error ? error.message : String(error));
      }
    }
  }

  await Promise.all(Array.from({ length: args.concurrency }, () => worker()));

  if (!args.outDir) rmSync(workDir, { recursive: true, force: true });

  const sortedItems = Object.fromEntries(Object.entries(items).sort(([a], [b]) => a.localeCompare(b, "en")));
  const nextManifest = {
    version: 1,
    updatedAt: new Date().toISOString(),
    baseUrl: args.baseUrl,
    items: sortedItems
  };

  if (r2) {
    const manifestBytes = await uploadManifestToR2(r2, manifestR2Key, nextManifest);
    console.log(`Published dynamic manifest to R2: ${args.baseUrl}/manifest.json (${Object.keys(sortedItems).length} entries, ${(manifestBytes / 1024).toFixed(1)} KB)`);
  }

  if (args.writeManifest) {
    mkdirSync(dirname(manifestFile), { recursive: true });
    writeFileSync(manifestFile, JSON.stringify(nextManifest, null, 2) + "\n", "utf8");
    console.log(`Updated local manifest: ${manifestFile} (${Object.keys(sortedItems).length} entries)`);
  } else if (!r2) {
    console.log(`Local export complete in ${workDir}. Upload the '${args.prefix}' folder to ${args.baseUrl}, then re-run with --write-manifest (or upload directly with R2 credentials).`);
  }

  console.log(`Summary: uploaded=${uploaded}, skipped=${skipped}, deferred=${deferred}, failed=${failed}, manifestTotal=${Object.keys(sortedItems).length}, uploadedSize=${(totalBytes / (1024 * 1024)).toFixed(2)} MB`);
  if (failed > 0 && uploaded === 0 && skipped === 0) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
