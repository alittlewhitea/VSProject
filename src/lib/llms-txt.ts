import { locales } from "../i18n/routing";
import {
  CHEAPEST_CREDIT_USAGE_REFERENCE,
  CREDIT_PACKS,
  cheapestCreditUsageCapacity,
  formatUsd
} from "./billing";
import { LEGAL_DOCUMENTS } from "./legal";
import { MODEL_PRICING_ROWS, type ModelPricingRow } from "./model-pricing";
import { isRetiredProvider } from "./retired-providers";
import { absoluteUrl, siteUrl } from "./site-url";

function activeLowestRowsByMode(mode: ModelPricingRow["mode"]) {
  const seen = new Set<string>();
  const rows: ModelPricingRow[] = [];
  for (const row of MODEL_PRICING_ROWS) {
    if (row.mode !== mode || isRetiredProvider(row.provider)) continue;
    const key = `${row.provider}:${row.workflow}`;
    if (seen.has(key)) continue;
    seen.add(key);
    rows.push(row);
  }
  return rows.sort((a, b) => a.typicalCredits - b.typicalCredits);
}

function formatModelLine(row: ModelPricingRow) {
  const details = [row.workflow];
  if (row.referenceResolution) details.push(row.referenceResolution);
  if (row.referenceDuration) details.push(row.referenceDuration);
  const creditsLabel = row.typicalCredits === 0 ? "0 credits (limited promo)" : `${row.typicalCredits} credits`;
  return `- **${row.label}** (${details.join(" · ")}): ~${creditsLabel}`;
}

export function buildLlmsTxt(baseUrl = siteUrl()): string {
  const starter = CREDIT_PACKS.find((pack) => pack.id === "starter") ?? CREDIT_PACKS[0];
  const ref = CHEAPEST_CREDIT_USAGE_REFERENCE;

  const packLines = CREDIT_PACKS.map((pack) => {
    const capacity = cheapestCreditUsageCapacity(pack.credits);
    const discount = starter
      ? Math.max(0, Math.floor((1 - (pack.amountCents / pack.credits) / (starter.amountCents / starter.credits)) * 100))
      : 0;
    const multiple = starter ? Math.max(1, Math.round(pack.amountCents / starter.amountCents)) : 1;
    const bonus = starter && pack.id !== "starter" ? Math.max(0, pack.credits - multiple * starter.credits) : 0;
    const tagParts: string[] = [];
    if (pack.id === "creator") tagParts.push("Most Popular");
    if (pack.id === "pro-topup") tagParts.push("Best Value");
    if (discount > 0) tagParts.push(`${discount}% off vs Starter`);
    if (bonus > 0) tagParts.push(`+${bonus.toLocaleString("en-US")} bonus credits`);
    const tagText = tagParts.length ? ` (${tagParts.join(" · ")})` : "";
    return `- **${pack.name}** — ${formatUsd(pack.amountCents)} USD for ${pack.credits.toLocaleString("en-US")} credits${tagText}: up to ${capacity.images.toLocaleString("en-US")} images, ${capacity.videos.toLocaleString("en-US")} videos (${ref.video.seconds}s ${ref.video.resolution}), ${capacity.avatars.toLocaleString("en-US")} avatar clips, or ${capacity.voiceovers.toLocaleString("en-US")} voiceovers (${ref.audio.characters.toLocaleString("en-US")} chars).`;
  });

  const videoModels = activeLowestRowsByMode("video").slice(0, 10).map(formatModelLine);
  const imageModels = activeLowestRowsByMode("image").slice(0, 10).map(formatModelLine);
  const audioModels = activeLowestRowsByMode("audio").slice(0, 6).map(formatModelLine);

  const lines: string[] = [
    "# DreamFace",
    "",
    "> DreamFace is an all-in-one pay-as-you-go AI creative studio for AI video generation, AI image creation and editing, talking AI avatars, voice synthesis, and AI music. One shared credit balance works across every tool with one-time credit packs, no subscription, no automatic renewal, non-expiring purchased credits, and automatic credit refunds on failed generations.",
    "",
    `- **Last Updated**: 2026-12-26`,
    `- **Full Machine-Readable Dossier**: [llms-full.txt](${absoluteUrl(baseUrl, "/llms-full.txt")}) (complete model matrix, credit pack unit economics, workflow specs, and FAQs)`,
    `- **Key Differentiators**: 25+ flagship models from 9 AI labs (Meta, OpenAI, Google, ByteDance, Alibaba, Kling, xAI, HeyGen, ElevenLabs) · One-time credit packs from $4.99 USD · No monthly subscription · Purchased credits never expire · Automatic credit refund on failed generations`,
    "",
    "## Pay-as-You-Go Credit Packs",
    "",
    `Entitlement benchmarks use our most affordable active models: ${ref.image.model} (${ref.image.credits} cr/image), ${ref.video.model} (${ref.video.seconds}s ${ref.video.resolution}, ${ref.video.credits} cr/video & avatar clip), and ${ref.audio.model} (${ref.audio.credits} cr per ${ref.audio.characters.toLocaleString("en-US")} characters standard rate).`,
    "",
    ...packLines,
    "",
    `- [Pricing & Credit Packs](${absoluteUrl(baseUrl, "/en/price")}): Full pay-as-you-go pack comparison, interactive output estimator, and live model credit guide.`,
    "",
    "## Core Studio & Feature Pages",
    "",
    `- [DreamFace Creative Studio](${absoluteUrl(baseUrl, "/studio")}): Unified browser workspace for Video, Image, Avatar, and Audio generation.`,
    `- [AI Text to Video](${absoluteUrl(baseUrl, "/video/text-to-video")}): Generate videos with native audio from text prompts.`,
    `- [AI Image to Video](${absoluteUrl(baseUrl, "/video/image-to-video")}): Animate still images and start/end keyframes into video.`,
    `- [AI Avatar Generator](${absoluteUrl(baseUrl, "/avatar/ai-avatar-generator")}): Create talking presenter and avatar videos from portraits and voice audio.`,
    `- [AI Text to Image](${absoluteUrl(baseUrl, "/image/text-to-image")}): Generate, edit, upscale, and remove backgrounds from images.`,
    `- [Video Model Examples](${absoluteUrl(baseUrl, "/video/examples")}): Curated output showcase across active video models.`,
    `- [Kling 4.5 Preview](${absoluteUrl(baseUrl, "/video/kling-4-5")}): 3–45s text, start/end-frame image, and 9-image reference video with 480p Draft Mode (20 credits for 3s, directly downloadable) and 14-day 1-click 1080p conversion.`,
    `- [HappyWan](${absoluteUrl(baseUrl, "/video/happy-wan")}): Alibaba ATH Lab 45s single-pass video model with up to 70 multimodal references, first/last frame control, 30+ languages, and 50% OFF through Jan 14, 2027.`,
    `- [Meta Muse Image 2](${absoluteUrl(baseUrl, "/image/muse-image-2")}): Meta's photorealistic image generation and multi-reference editing model (up to 10 reference images, sharp typography, curated aspect ratios) at 3 credits per image.`,
    `- [Meta Muse Video 2](${absoluteUrl(baseUrl, "/video/muse-video-2")}): Meta's 720p synchronized-audio video model (4–30s) supporting text, first-frame, and up to 20 reference images + 5 audio clips across 6 aspect ratios, 50% OFF through Jan 1, 2027.`,
    `- [Seedance 2.5 Flash](${absoluteUrl(baseUrl, "/video/seedance-2-5-flash")}): Fast multimodal text/image/reference-to-video with native audio.`,
    `- [Seed Audio 1.5 Video Translation](${absoluteUrl(baseUrl, "/video/seed-audio-1-5")}): 30-language AI video dubbing and translation with voice cloning, 4s–6m videos, and 4 downloadable outputs without writing prompts.`,
    `- [Pet Sing & Dance App](${absoluteUrl(baseUrl, "/studio?view=apps&app=pet-sing-dance")}): One-click pet photo scene swapping (powered by Meta Muse Image 2) and singing/dancing short video creation.`,
    `- [Seedance 2.0](${absoluteUrl(baseUrl, "/video/seedance-2")}): Cinematic motion video generation up to 4K.`,
    `- [Gemini Omni Flash 1.2](${absoluteUrl(baseUrl, "/video/gemini-omni")}): Synchronized native-audio video generation from 360p to 4K.`,
    `- [Community Gallery](${absoluteUrl(baseUrl, "/gallery")}): Public gallery of AI images and prompts.`,
    `- [About DreamFace](${absoluteUrl(baseUrl, "/about")}): Product overview and platform background.`,
    "",
    "## Active Models & Typical Credit Costs",
    "",
    "### Video & Avatar Models",
    ...videoModels,
    "",
    "### Image Models",
    ...imageModels,
    "",
    "### Voice & Music Models",
    ...audioModels,
    "",
    "## Comparisons",
    "",
    `- [Compare Overview](${absoluteUrl(baseUrl, "/compare")}): Side-by-side comparison hub for DreamFace vs major AI creative platforms.`,
    `- [DreamFace vs HeyGen](${absoluteUrl(baseUrl, "/compare/dreamface-vs-heygen")}): Pay-as-you-go credits and multi-model studio compared with HeyGen.`,
    `- [DreamFace vs Runway](${absoluteUrl(baseUrl, "/compare/dreamface-vs-runway")}): Video, image, avatar, and pricing comparison with Runway.`,
    `- [DreamFace vs Kling AI](${absoluteUrl(baseUrl, "/compare/dreamface-vs-kling-ai")}): Multi-model access and pay-as-you-go credit pricing vs Kling AI.`,
    `- [DreamFace vs Higgsfield](${absoluteUrl(baseUrl, "/compare/dreamface-vs-higgsfield")}): Creative workflows and one-time credit packs vs Higgsfield.`,
    `- [DreamFace vs Pika](${absoluteUrl(baseUrl, "/compare/dreamface-vs-pika")}): AI video capabilities and credit flexibility vs Pika.`,
    `- [DreamFace vs Artlist](${absoluteUrl(baseUrl, "/compare/dreamface-vs-artlist")}): All-in-one AI studio without annual subscriptions vs Artlist.`,
    "",
    "## Optional",
    "",
    `- [Sitemap](${absoluteUrl(baseUrl, "/sitemap.xml")}): Complete XML index of public pages across all ${locales.length} supported locales (${locales.join(", ")}).`,
    `- [Site Search for Agents](${absoluteUrl(baseUrl, "/.well-known/search")}): Cloudflare Search for Agents endpoint for querying public DreamFace pages in Markdown.`,
    ...LEGAL_DOCUMENTS.map(
      (doc) => `- [${doc.title}](${absoluteUrl(baseUrl, `/legal/${doc.slug}`)}): ${doc.summary}`
    )
  ];

  return `${lines.join("\n")}\n`;
}

export function buildLlmsFullTxt(baseUrl = siteUrl()): string {
  const starter = CREDIT_PACKS.find((pack) => pack.id === "starter") ?? CREDIT_PACKS[0];
  const videoRows = activeLowestRowsByMode("video");
  const imageRows = activeLowestRowsByMode("image");
  const audioRows = activeLowestRowsByMode("audio");

  const packTable = [
    "| Pack | Price (USD) | Credits | Price / Credit | Savings vs Starter | Up to Images (1 cr) | Up to Videos (15 cr) |",
    "| --- | ---: | ---: | ---: | ---: | ---: | ---: |",
    ...CREDIT_PACKS.map((pack) => {
      const cap = cheapestCreditUsageCapacity(pack.credits);
      const unitUsd = (pack.amountCents / 100 / pack.credits).toFixed(4);
      const discount = starter
        ? Math.max(0, Math.floor((1 - (pack.amountCents / pack.credits) / (starter.amountCents / starter.credits)) * 100))
        : 0;
      return `| ${pack.name} | ${formatUsd(pack.amountCents)} | ${pack.credits.toLocaleString("en-US")} | $${unitUsd} | ${discount > 0 ? `${discount}% off` : "Base rate"} | ${cap.images.toLocaleString("en-US")} | ${cap.videos.toLocaleString("en-US")} |`;
    })
  ];

  const modelTable = (rows: ModelPricingRow[]) => [
    "| Model | Workflow | Reference Spec | Typical Credits | Notes |",
    "| --- | --- | --- | ---: | --- |",
    ...rows.map((row) => {
      const spec = [row.referenceResolution, row.referenceDuration].filter(Boolean).join(" · ") || "Standard";
      const credits = row.typicalCredits === 0 ? "0 (promo)" : String(row.typicalCredits);
      return `| ${row.label} | ${row.workflow} | ${spec} | ${credits} | ${row.unitNote} |`;
    })
  ];

  const sections: string[] = [
    buildLlmsTxt(baseUrl).trimEnd(),
    "",
    "---",
    "",
    "## Detailed Pricing & Unit Economics Table",
    "",
    ...packTable,
    "",
    "## Complete Active Model Matrix",
    "",
    "### Video & Avatar Models (All Active Endpoints)",
    "",
    ...modelTable(videoRows),
    "",
    "### Image Models (All Active Endpoints)",
    "",
    ...modelTable(imageRows),
    "",
    "### Voice & Music Models (All Active Endpoints)",
    "",
    ...modelTable(audioRows),
    "",
    "## Authoritative Product & Billing FAQ",
    "",
    "- **Does DreamFace require a monthly subscription?** No. DreamFace uses one-time pay-as-you-go credit packs starting at $4.99 USD with no automatic renewal.",
    "- **Do purchased credits expire?** No. Purchased credits stay in your shared account balance across video, image, avatar, and audio tools until you use them.",
    "- **What happens if an AI generation fails?** Failed generations automatically refund the reserved credits back to your balance with full ledger transparency.",
    "- **Which AI labs are available inside one DreamFace account?** Meta (Muse Image 2, Muse Video 2), OpenAI (GPT Image 2.6), Google (Nano Banana 3, Gemini Omni Flash, Gemini TTS), ByteDance (Seedance 2.5 Flash, Seedance 2.0, Seedream 5.5, Seed Audio 1.5), Alibaba (Happy Wan, Happy Horse), Kling (Kling v3 Pro, Kling Avatar v2), xAI (Grok Imagine Video), HeyGen (HeyGen Video & Voice), Black Forest Labs (FLUX Schnell/Dev/3 Max), ElevenLabs (Eleven v4 Turbo), MiniMax (H3 Max, Music v2.6), Topaz Labs, and Bria AI.",
    `- **Supported Languages (${locales.length})**: ${locales.join(", ")}.`,
    `- **Accepted Payment Methods**: Apple Pay, Google Pay, PayPal, Visa, Mastercard (USD one-time checkout).`
  ];

  return `${sections.join("\n")}\n`;
}
