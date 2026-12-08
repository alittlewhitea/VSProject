import assert from "node:assert/strict";
import { test } from "node:test";
import { locales } from "../src/i18n/routing";
import {
  ALL_HAPPY_WAN_DEMOS,
  GALLERY_DEMO_VIDEOS,
  getHappyWanCreditExamples,
  HAPPY_WAN_MODEL_IDS,
  OFFICIAL_DOC_URL
} from "../src/app/video/happy-wan/content";
import { getHappyWanFaqs } from "../src/app/video/happy-wan/faq-i18n";
import { getHappyWanPageCopy } from "../src/app/video/happy-wan/i18n";

test("HappyWan landing page resolves copy and all 18 FAQs across all 16 locales", () => {
  assert.equal(OFFICIAL_DOC_URL, "https://alidocs.dingtalk.com/i/nodes/Gl6Pm2Db8DMGQKRatyO5jnrBWxLq0Ee4");
  assert.deepEqual(HAPPY_WAN_MODEL_IDS, [
    "alibaba/happy-wan/text-to-video",
    "alibaba/happy-wan/image-to-video",
    "alibaba/happy-wan/reference-to-video"
  ]);
  assert.equal(ALL_HAPPY_WAN_DEMOS.length, 19);
  for (const item of ALL_HAPPY_WAN_DEMOS) {
    assert.match(item.videoUrl, /^https:\/\/.+\.mp4$/);
    assert.match(item.posterUrl, /^https:\/\/.+\.jpg$/);
  }
  assert.equal(GALLERY_DEMO_VIDEOS.length, 10);
  for (const item of GALLERY_DEMO_VIDEOS) {
    assert.ok(item.prompt && item.prompt.trim().length > 100, `${item.id} missing official prompt`);
  }

  const { rows } = getHappyWanCreditExamples(Date.parse("2026-12-08T00:00:00Z"));
  assert.equal(rows[0].resolution, "480p");
  assert.equal(rows[0].duration, "4s");
  assert.equal(rows[0].credits, 15);

  const requiredEnglishQuestions = [
    "What is HappyWan?",
    "Who made HappyWan?",
    "When will HappyWan be released?",
    "How fast is HappyWan?",
    "How do you spell HappyWan?",
    "What is the HappyWan model ID?",
    "What can HappyWan generate from?",
    "What’s the difference between first and last frame mode and reference mode?",
    "Can HappyWan make a video from a document or web page?",
    "Can I use HappyWan for AI influencer videos?",
    "Is HappyWan better than Seedance 2.5?",
    "Is there an uncensored HappyWan?",
    "What’s the difference between HappyWan and Wan 3?",
    "What is HappyHorse?",
    "Is HappyWan free?",
    "Is HappyWan open source?",
    "How do I use the HappyWan API?",
    "Can I use HappyWan without coding?"
  ];

  const enFaqs = getHappyWanFaqs("en", rows[0].credits);
  assert.deepEqual(
    enFaqs.map(([q]) => q),
    requiredEnglishQuestions
  );

  for (const locale of locales) {
    const { locale: resolved, copy } = getHappyWanPageCopy(locale);
    assert.equal(resolved, locale);
    assert.ok(copy.pageTitle.trim().length > 10, `${locale} missing pageTitle`);
    assert.ok(copy.pageDescription.trim().length > 20, `${locale} missing pageDescription`);
    assert.ok(copy.heroLead.trim().length > 5, `${locale} missing heroLead`);

    const faqs = getHappyWanFaqs(locale, rows[0].credits);
    assert.equal(faqs.length, 18, `${locale} must include all 18 FAQs`);
    for (const [q, a] of faqs) {
      assert.ok(q.trim().length > 5, `${locale} empty FAQ question`);
      assert.ok(a.trim().length > 20, `${locale} empty FAQ answer for ${q}`);
    }
  }
});
