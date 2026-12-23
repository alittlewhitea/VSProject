import assert from "node:assert/strict";
import { test } from "node:test";
import { locales } from "../src/i18n/routing";
import {
  ALL_MUSE_VIDEO_2_DEMOS,
  DEMO_CDN,
  getMuseVideo2CreditExamples,
  META_RESEARCH_BLOG_URL,
  MUSE_VIDEO_2_MODEL_IDS,
  RESEARCH_DEMO_VIDEOS,
  WORKFLOW_DEMO_VIDEOS
} from "../src/app/video/muse-video-2/content";
import { getMuseVideo2Faqs } from "../src/app/video/muse-video-2/faq-i18n";
import { getMuseVideo2PageCopy } from "../src/app/video/muse-video-2/i18n";

test("Muse Video 2 landing page resolves copy, R2 demos, pricing, and FAQs across all 16 locales", () => {
  assert.equal(META_RESEARCH_BLOG_URL, "https://research.meta.ai/blog/muse-video2-and-image2");
  assert.equal(DEMO_CDN, "https://media.dreamface.io/muse-video-2");
  assert.deepEqual(MUSE_VIDEO_2_MODEL_IDS, [
    "meta/muse-video-2/text-to-video",
    "meta/muse-video-2/image-to-video",
    "meta/muse-video-2/reference-to-video"
  ]);

  assert.equal(WORKFLOW_DEMO_VIDEOS.length, 3);
  assert.equal(RESEARCH_DEMO_VIDEOS.length, 4);
  assert.equal(ALL_MUSE_VIDEO_2_DEMOS.length, 8);
  for (const item of ALL_MUSE_VIDEO_2_DEMOS) {
    assert.ok(item.videoUrl.startsWith("https://media.dreamface.io/muse-video-2/"), `${item.id} video must be hosted on R2`);
    assert.ok(item.videoUrl.endsWith(".mp4"), `${item.id} must be mp4`);
    assert.ok(item.posterUrl.startsWith("https://media.dreamface.io/muse-video-2/"), `${item.id} poster must be hosted on R2`);
    assert.ok(item.posterUrl.endsWith(".jpg"), `${item.id} poster must be jpg`);
  }

  const promo = getMuseVideo2CreditExamples(Date.parse("2026-12-23T12:00:00Z"));
  assert.equal(promo.promoActive, true);
  assert.equal(promo.rows[0].resolution, "720p");
  assert.equal(promo.rows[0].duration, "4s");
  assert.equal(promo.rows[0].credits, 24);
  assert.equal(promo.rows[0].falUsd, 0.16);

  const postPromo = getMuseVideo2CreditExamples(Date.parse("2027-01-02T00:00:00Z"));
  assert.equal(postPromo.promoActive, false);
  assert.equal(postPromo.rows[0].credits, 48);
  assert.equal(postPromo.rows[0].falUsd, 0.32);

  const { rows } = promo;

  const requiredEnglishQuestions = [
    "What is Muse Video 2?",
    "How much does Muse Video 2 cost?",
    "What resolutions, clip lengths, and aspect ratios does Muse Video 2 support?",
    "What inputs and outputs does Muse Video 2 support?",
    "Which providers serve Muse Video 2?",
    "When was Muse Video 2 released?"
  ];
  const enFaqs = getMuseVideo2Faqs("en", rows[0].credits);
  assert.equal(enFaqs.length, 10);
  for (const question of requiredEnglishQuestions) {
    assert.ok(
      enFaqs.some(([q]) => q === question),
      `Missing required English FAQ: ${question}`
    );
  }

  for (const locale of locales) {
    const { locale: resolved, copy } = getMuseVideo2PageCopy(locale);
    assert.equal(resolved, locale);
    assert.ok(copy.pageTitle.trim().length > 10, `${locale} missing pageTitle`);
    assert.ok(copy.pageDescription.trim().length > 20, `${locale} missing pageDescription`);
    assert.ok(copy.heroLead.trim().length > 5, `${locale} missing heroLead`);

    const faqs = getMuseVideo2Faqs(locale, rows[0].credits);
    assert.equal(faqs.length, 10, `${locale} must include all 10 FAQs`);
    for (const [q, a] of faqs) {
      assert.ok(q.trim().length > 5, `${locale} empty FAQ question`);
      assert.ok(a.trim().length > 20, `${locale} empty FAQ answer for ${q}`);
    }
  }
});
