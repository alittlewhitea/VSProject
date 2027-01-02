import assert from "node:assert/strict";
import test from "node:test";
import { getProviderAdapter, listProviderAdapters, type ProviderAdapterRequest } from "../src/lib/providers/registry";

test("provider registry registers all modern image and video adapters", () => {
  const ids = listProviderAdapters().map((adapter) => adapter.id);
  assert.deepEqual(ids, [
    "muse-image-2",
    "kling-4.5-preview-video",
    "muse-video-2",
    "happy-wan-video",
    "seedance-2.5-flash-video",
    "seedream-5.5-image"
  ]);
  assert.equal(getProviderAdapter("unknown-provider"), null);
});

test("muse-image-2 adapter resolves text/edit endpoints, normalizes options, and builds payload", () => {
  const adapter = getProviderAdapter("muse-image-2");
  assert.ok(adapter);
  assert.equal(adapter.imageLimit, 10);

  const req: ProviderAdapterRequest = {
    mode: "image",
    provider: "muse-image-2",
    imageWorkflow: "text-to-image",
    ratio: "16:9",
    duration: "5s",
    prompt: "Editorial portrait with crisp typography",
    numImages: 2,
    outputFormat: "png"
  };

  assert.equal(adapter.validate(req), null);
  adapter.normalize(req);
  assert.equal(req.numImages, 2);
  assert.equal(req.outputFormat, "png");
  assert.equal(adapter.resolveEndpoint(req, false), "meta/muse-image-2");
  assert.equal(adapter.resolveEndpoint(req, true), "meta/muse-image-2/edit");

  const payload = adapter.buildInput(req, req.prompt);
  assert.equal(payload.prompt, req.prompt);
  assert.equal(payload.aspect_ratio, "16:9");
  assert.equal(payload.num_images, 2);
});

test("muse-video-2 adapter normalizes duration/resolution/audio and resolves reference workflow", () => {
  const adapter = getProviderAdapter("muse-video-2");
  assert.ok(adapter);
  assert.equal(adapter.supportsReferenceToVideo, true);
  assert.equal(adapter.supportsReferenceAudio, true);

  const req: ProviderAdapterRequest = {
    mode: "video",
    provider: "muse-video-2",
    videoWorkflow: "reference-to-video",
    ratio: "16:9",
    duration: "6s",
    resolution: "720p",
    prompt: "Cinematic drone shot",
    imageUrls: ["https://cdn.dreamface.test/ref.jpg"],
    audioUrls: ["https://cdn.dreamface.test/voice.mp3"]
  };

  adapter.normalize(req);
  assert.equal(req.duration, "6s");
  assert.equal(req.resolution, "720p");
  assert.equal(req.generateAudio, true);
  assert.equal(adapter.resolveEndpoint(req, true), "meta/muse-video-2/reference-to-video");
  assert.deepEqual(adapter.extraRequestSettings?.(req), {
    audio_urls: ["https://cdn.dreamface.test/voice.mp3"]
  });
});
