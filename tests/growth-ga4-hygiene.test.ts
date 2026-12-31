import test from "node:test";
import assert from "node:assert/strict";
import { growthEntryPath, publicLandingPath } from "../src/lib/growth-policy";
import { formatFalFailureReason, parseFalFailure } from "../src/lib/fal-errors";

test("growthEntryPath covers new model landing pages and direct /studio entries while preserving publicLandingPath invariants", () => {
  assert.equal(publicLandingPath("/studio?mode=video"), null);
  assert.equal(growthEntryPath("/studio?mode=video&utm_source=chatgpt.com"), "/studio");

  for (const path of [
    "/video/happy-wan",
    "/es/video/happy-wan",
    "/video/muse-video-2",
    "/es/video/muse-video-2",
    "/image/muse-image-2",
    "/pt-BR/image/muse-image-2",
    "/video/seedance-2-5-flash",
    "/video/seed-audio-1-5",
    "/es/compare/dreamface-vs-runway"
  ]) {
    assert.equal(publicLandingPath(path), path, `Expected publicLandingPath to accept ${path}`);
    assert.equal(growthEntryPath(path), path, `Expected growthEntryPath to accept ${path}`);
  }

  for (const invalid of ["/admin", "/api/auth/verify?token=secret", "/en/auth", "/billing", "https://evil.invalid"]) {
    assert.equal(growthEntryPath(invalid), null, `Expected growthEntryPath to reject ${invalid}`);
  }
});

test("content_policy_violation failure message gently reassures credit refund and suggests rephrasing", () => {
  const parsed = parseFalFailure({ detail: [{ type: "content_policy_violation", msg: "NSFW content detected" }] });
  const message = formatFalFailureReason(parsed, 30, 30);
  assert.equal(parsed.code, "content_policy_violation");
  assert.match(message, /refunded/i);
  assert.match(message, /rephrasing|neutral|swapping/i);
});
