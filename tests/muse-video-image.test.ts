import assert from "node:assert/strict";
import { test } from "node:test";
import sharp from "sharp";
import { fitImageDimensions, VIDEO_UPLOAD_MAX_IMAGE_EDGE } from "../src/features/studio/studio-image-resize";
import { localizeStudioErrorMessage } from "../src/features/studio/studio-error-utils";
import { parseFalFailure } from "../src/lib/fal-errors";
import {
  MuseVideoImageError,
  normalizeImageBufferForMuseVideo2,
  prepareMuseVideo2Image,
  prepareMuseVideo2Images
} from "../src/lib/muse-video-image";
import { MUSE_VIDEO_2_MAX_IMAGE_EDGE, MUSE_VIDEO_2_TARGET_IMAGE_EDGE } from "../src/lib/muse-video";

test("fitImageDimensions preserves images within limit and scales oversized dimensions proportionally", () => {
  assert.deepEqual(fitImageDimensions(1920, 1080, VIDEO_UPLOAD_MAX_IMAGE_EDGE), {
    width: 1920,
    height: 1080,
    resized: false
  });
  assert.deepEqual(fitImageDimensions(2048, 2048, VIDEO_UPLOAD_MAX_IMAGE_EDGE), {
    width: 2048,
    height: 2048,
    resized: false
  });
  assert.deepEqual(fitImageDimensions(5120, 2880, VIDEO_UPLOAD_MAX_IMAGE_EDGE), {
    width: 2048,
    height: 1152,
    resized: true
  });
  assert.deepEqual(fitImageDimensions(3000, 6000, VIDEO_UPLOAD_MAX_IMAGE_EDGE), {
    width: 1024,
    height: 2048,
    resized: true
  });
  assert.deepEqual(fitImageDimensions(4096, 4096, MUSE_VIDEO_2_MAX_IMAGE_EDGE), {
    width: 4096,
    height: 4096,
    resized: false
  });
});

test("normalizeImageBufferForMuseVideo2 keeps <= 4096px images untouched and downscales oversized opaque & alpha images", async () => {
  const normalPng = await sharp({
    create: { width: 1280, height: 720, channels: 3, background: { r: 20, g: 40, b: 80 } }
  })
    .png()
    .toBuffer();
  const normalResult = await normalizeImageBufferForMuseVideo2(normalPng);
  assert.deepEqual(normalResult, { resized: false, width: 1280, height: 720 });

  const boundaryJpg = await sharp({
    create: { width: 4096, height: 2304, channels: 3, background: { r: 60, g: 60, b: 60 } }
  })
    .jpeg({ quality: 60 })
    .toBuffer();
  const boundaryResult = await normalizeImageBufferForMuseVideo2(boundaryJpg);
  assert.deepEqual(boundaryResult, { resized: false, width: 4096, height: 2304 });

  const oversizedJpg = await sharp({
    create: { width: 5120, height: 2880, channels: 3, background: { r: 120, g: 80, b: 40 } }
  })
    .jpeg({ quality: 60 })
    .toBuffer();
  const resizedJpg = await normalizeImageBufferForMuseVideo2(oversizedJpg);
  assert.equal(resizedJpg.resized, true);
  if (resizedJpg.resized) {
    assert.equal(resizedJpg.extension, "jpg");
    assert.equal(resizedJpg.contentType, "image/jpeg");
    assert.equal(resizedJpg.width, MUSE_VIDEO_2_TARGET_IMAGE_EDGE);
    assert.equal(resizedJpg.height, 1152);
    const meta = await sharp(resizedJpg.buffer).metadata();
    assert.equal(meta.width, 2048);
    assert.equal(meta.height, 1152);
  }

  const oversizedAlphaPng = await sharp({
    create: { width: 2880, height: 5120, channels: 4, background: { r: 10, g: 200, b: 120, alpha: 0.5 } }
  })
    .png({ compressionLevel: 1 })
    .toBuffer();
  const resizedAlpha = await normalizeImageBufferForMuseVideo2(oversizedAlphaPng);
  assert.equal(resizedAlpha.resized, true);
  if (resizedAlpha.resized) {
    assert.equal(resizedAlpha.extension, "webp");
    assert.equal(resizedAlpha.contentType, "image/webp");
    assert.equal(resizedAlpha.width, 1152);
    assert.equal(resizedAlpha.height, MUSE_VIDEO_2_TARGET_IMAGE_EDGE);
    const meta = await sharp(resizedAlpha.buffer).metadata();
    assert.equal(meta.hasAlpha, true);
    assert.equal(meta.width, 1152);
    assert.equal(meta.height, 2048);
  }

  // EXIF orientation 6 (90 deg CW): raw 2000x5000 displays as 5000x2000
  const exifOversized = await sharp({
    create: { width: 2000, height: 5000, channels: 3, background: { r: 90, g: 30, b: 150 } }
  })
    .withMetadata({ orientation: 6 })
    .jpeg({ quality: 60 })
    .toBuffer();
  const resizedExif = await normalizeImageBufferForMuseVideo2(exifOversized);
  assert.equal(resizedExif.resized, true);
  if (resizedExif.resized) {
    assert.equal(resizedExif.width, 2048);
    assert.equal(resizedExif.height, 819);
  }

  await assert.rejects(
    () => normalizeImageBufferForMuseVideo2(Buffer.from("not-an-image")),
    (error: unknown) => error instanceof MuseVideoImageError && error.status === 400
  );
});

test("prepareMuseVideo2Image resizes oversized data URLs, leaves small ones intact, and blocks private URLs", async () => {
  const prevR2 = process.env.R2_ACCOUNT_ID;
  delete process.env.R2_ACCOUNT_ID;
  try {
    const smallPng = await sharp({
      create: { width: 640, height: 360, channels: 3, background: { r: 255, g: 0, b: 0 } }
    })
      .png()
      .toBuffer();
    const smallDataUrl = `data:image/png;base64,${smallPng.toString("base64")}`;
    assert.equal(await prepareMuseVideo2Image("user-1", smallDataUrl), smallDataUrl);

    const largeJpg = await sharp({
      create: { width: 4800, height: 2700, channels: 3, background: { r: 0, g: 128, b: 255 } }
    })
      .jpeg({ quality: 60 })
      .toBuffer();
    const largeDataUrl = `data:image/jpeg;base64,${largeJpg.toString("base64")}`;
    const preparedList = await prepareMuseVideo2Images("user-1", [smallDataUrl, largeDataUrl]);
    assert.ok(preparedList && preparedList.length === 2);
    assert.equal(preparedList[0], smallDataUrl);
    assert.match(preparedList[1], /^data:image\/jpeg;base64,/);
    const decoded = Buffer.from(preparedList[1].slice("data:image/jpeg;base64,".length), "base64");
    const meta = await sharp(decoded).metadata();
    assert.equal(meta.width, 2048);
    assert.equal(meta.height, 1152);

    for (const blockedUrl of [
      "http://127.0.0.1/internal.png",
      "http://localhost/internal.png",
      "http://169.254.169.254/latest/meta-data",
      "http://10.0.0.1/private.jpg"
    ]) {
      await assert.rejects(
        () => prepareMuseVideo2Image("user-1", blockedUrl),
        (error: unknown) => error instanceof MuseVideoImageError && error.status === 400
      );
    }
  } finally {
    if (prevR2 !== undefined) process.env.R2_ACCOUNT_ID = prevR2;
  }
});

test("Muse Video 2 dimension limit 422 errors map to imageTooLarge instead of contentRejected", () => {
  const failure = parseFalFailure(
    {
      detail: [
        {
          type: "client_error",
          msg: "Image dimensions are too large. Maximum dimensions are 4096x4096 pixels."
        }
      ]
    },
    null,
    422
  );
  assert.equal(
    failure.userMessage,
    "The reference image is too large. Please use an image up to 4096x4096px."
  );

  const localizedFromUserMsg = localizeStudioErrorMessage((key) => key, failure.userMessage, 422);
  assert.equal(localizedFromUserMsg, "studio.error.imageTooLarge");

  const localizedFromRawMsg = localizeStudioErrorMessage(
    (key) => key,
    "Image dimensions are too large. Maximum dimensions are 4096x4096 pixels.",
    422
  );
  assert.equal(localizedFromRawMsg, "studio.error.imageTooLarge");

  // True safety rejections on 422 still map to contentRejected.
  assert.equal(
    localizeStudioErrorMessage((key) => key, "The provider could not complete this request.", 422),
    "studio.error.contentRejected"
  );
});
