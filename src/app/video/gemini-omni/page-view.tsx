import type { Metadata } from "next";
import Link from "next/link";
import { TopNav } from "../../../components/top-nav";
import { SiteFooter } from "../../../components/site-footer";
import { defaultLocale, isRtlLocale, locales } from "../../../i18n/routing";
import { absoluteUrl, siteUrl } from "../../../lib/site-url";
import { GEMINI_OMNI_RESOLUTIONS } from "../../../lib/gemini-omni";
import { estimateGenerationCredits } from "../../../lib/model-pricing";
import { CONTENT_REVIEWED_AT } from "../../../features/landing-pages/video-evidence";
import { getGeminiOmniCopy } from "./i18n";

const pagePath = "/video/gemini-omni";
const studio = "/studio?mode=video&provider=gemini-omni-flash-video";

const englishFaqs: readonly (readonly [string, string])[] = [
  [
    "What is Gemini Omni 1.2 Flash?",
    "Gemini Omni 1.2 Flash is Google's multimodal model for creating and editing video, following Gemini Omni 1.1 Flash. It can produce clips with native audio, up to 15 seconds long, in landscape or portrait formats and at resolutions from 360p to 4K. DreamFace currently offers its text-to-video and image-to-video workflows, including an optional end frame."
  ],
  [
    "Which Gemini Omni version does DreamFace use?",
    "The video workspace uses Gemini Omni Flash 1.2 text-to-video and image-to-video endpoints. The selected model is labeled Gemini Omni Flash 1.2 in Studio."
  ],
  [
    "When did Gemini Omni 1.2 Flash become available?",
    "OpenRouter dates the model's release to November 5, 2026. This is the release date shown in its model listing, rather than the date DreamFace added support."
  ],
  [
    "What can Gemini Omni 1.2 Flash take as input and produce?",
    "OpenRouter lists text, images and video as supported inputs, with text and video as outputs. DreamFace's connected video workflows start from a written prompt or an image and return a generated video with native audio. Uploading a video for editing is not currently offered in these workflows."
  ],
  [
    "Can I generate from a photo?",
    "Yes. Choose Image to Video, upload a start image and describe the motion. You can optionally add an end image for first-to-last-frame generation."
  ],
  [
    "How long can the video be?",
    "Text-to-video and single-start-image generation support 3–15 seconds. When an end image is supplied, the maximum is 10 seconds. The default is 8 seconds."
  ],
  [
    "Which resolutions and formats are available?",
    "Choose 360p, 720p, 1080p or 4K, with 16:9 or 9:16 aspect ratio. The default resolution is 720p."
  ],
  [
    "Is audio included?",
    "Native audio is included in this workflow. The 1.2 endpoints do not expose a separate audio toggle in DreamFace."
  ],
  [
    "Does DreamFace support the model's video editing and reference features?",
    "OpenRouter describes subject and video references, editing or extending uploaded clips, and continued edits of an earlier result as part of the wider model offering. DreamFace currently connects the text-to-video and image-to-video endpoints, with optional start and end images. Video-reference uploads, editing an existing clip and continued editing are not available in this integration."
  ],
  [
    "Can I clone a voice with this workflow?",
    "DreamFace's Gemini Omni workflow generates native audio with the video. It does not provide a voice-cloning control or promise to reproduce a specific person's voice."
  ],
  [
    "How much does Gemini Omni 1.2 Flash cost in DreamFace?",
    "DreamFace uses credits calculated from your selected resolution and clip length. The table above shows current estimates for an 8-second video. Check the estimate beside Generate for your settings; OpenRouter's API prices are separate from DreamFace credit pricing."
  ],
  [
    "What API prices does OpenRouter list?",
    "As reviewed on November 10, 2026, OpenRouter lists $1.50 per million input tokens and $9.00 per million output tokens, with separate video-and-audio rates of approximately $0.02317 per second at 360p to $0.2085 per second at 4K. These are OpenRouter API rates, may change, and are not DreamFace's customer prices."
  ],
  [
    "How large is its API context window?",
    "OpenRouter lists a context capacity of 131,072 tokens and a maximum output of 65,536 tokens. These token limits are separate from the video duration limit. In DreamFace, the duration selector sets clip length in seconds."
  ],
  [
    "Can the OpenRouter model call tools or enforce JSON output?",
    "The OpenRouter listing does not support function calling through the tools parameter or enforced JSON through response_format. These are API capabilities, rather than settings in DreamFace's video workspace."
  ],
  [
    "Which other Google models does OpenRouter list?",
    "Related Google listings include Gemini Omni 1.1 Flash, Gemini 4 Argon and Nano Banana 2.1. They are separate models; being listed on OpenRouter does not mean they are all available in DreamFace. Check the model selector in Studio for the current choices."
  ],
  [
    "Are the examples a verified Gemini Omni 1.2 benchmark?",
    "No new matched-scene Gemini Omni 1.2 benchmark has been run for this page. The linked examples collection identifies its supplier sources, model names and settings rather than presenting a model ranking."
  ]
];

const keyFaqIndices = [0, 1, 4, 5, 6, 7] as const;

export function buildGeminiOmniMetadata(rawLocale?: string | null): Metadata {
  const { locale, copy } = getGeminiOmniCopy(rawLocale);
  const baseUrl = siteUrl();
  const localizedPath = locale === defaultLocale ? pagePath : `/${locale}${pagePath}`;
  const canonical = absoluteUrl(baseUrl, localizedPath);
  const languages = Object.fromEntries(
    locales.map((code) => [code, absoluteUrl(baseUrl, code === defaultLocale ? pagePath : `/${code}${pagePath}`)])
  );

  return {
    title: { absolute: copy.pageTitle },
    description: copy.pageDescription,
    alternates: { canonical, languages },
    robots: { index: true, follow: true },
    openGraph: {
      title: copy.pageTitle,
      description: copy.pageDescription,
      url: canonical,
      type: "website",
      siteName: "DreamFace",
      locale
    },
    twitter: {
      card: "summary",
      title: copy.pageTitle,
      description: copy.pageDescription
    }
  };
}

export function GeminiOmniPageContent({ locale: rawLocale }: { locale?: string | null }) {
  const { locale, copy } = getGeminiOmniCopy(rawLocale);
  const baseUrl = siteUrl();
  const localizedPath = locale === defaultLocale ? pagePath : `/${locale}${pagePath}`;
  const canonicalUrl = absoluteUrl(baseUrl, localizedPath);

  const faqs = englishFaqs.map((item, idx) => {
    const keyPos = keyFaqIndices.indexOf(idx as (typeof keyFaqIndices)[number]);
    return keyPos >= 0 && copy.keyFaqs[keyPos] ? copy.keyFaqs[keyPos] : item;
  });

  const priceHref = `/${locale}/price`;
  const examplesHref = locale === defaultLocale ? "/video/examples" : `/${locale}/video/examples`;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: copy.pageTitle,
      description: copy.pageDescription,
      url: canonicalUrl,
      inLanguage: locale,
      dateModified: CONTENT_REVIEWED_AT
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(([name, text]) => ({
        "@type": "Question",
        name,
        acceptedAnswer: { "@type": "Answer", text }
      }))
    }
  ];

  return (
    <main dir={isRtlLocale(locale) ? "rtl" : "ltr"} className="bg-grid min-h-screen pb-14 text-[var(--ob-fg)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <div className="mx-auto max-w-7xl px-5 pt-4 sm:px-8 md:pt-5">
        <TopNav />
        <section
          className="rounded-3xl border border-[#e9c46a]/25 px-6 py-14 text-[#faf3e1] shadow-[var(--ob-shadow)] sm:px-12 md:py-20"
          style={{ background: "var(--ob-seed-bg)" }}
        >
          <p className="text-xs font-bold uppercase tracking-widest text-[#e9c46a]">{copy.heroEyebrow}</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight text-[#faf3e1] sm:text-5xl md:text-6xl">{copy.heroTitle}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#faf3e1]/80">{copy.heroSubtitle}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={`${studio}&workflow=text-to-video`}
              data-growth-cta="hero-text"
              className="inline-flex min-h-12 items-center rounded-full bg-[#e9c46a] px-6 py-3.5 font-bold text-[#0f1c22] shadow-[0_12px_28px_rgba(233,196,106,0.28)] transition hover:bg-[#f0d285]"
            >
              {copy.ctaText}
            </Link>
            <Link
              href={`${studio}&workflow=image-to-video`}
              data-growth-cta="hero-image"
              className="inline-flex min-h-12 items-center rounded-full border border-[#faf3e1]/30 bg-[#0f1c22]/30 px-6 py-3.5 font-bold text-[#faf3e1] transition hover:bg-[#faf3e1]/10"
            >
              {copy.ctaImage}
            </Link>
          </div>
        </section>

        <section className="grid gap-5 py-14 md:grid-cols-3">
          {copy.featureCards.map(([heading, text]) => (
            <article key={heading} className="card rounded-2xl p-6">
              <h2 className="text-xl font-bold text-[var(--ob-fg)]">{heading}</h2>
              <p className="mt-3 text-sm leading-7 text-[var(--ob-mute)]">{text}</p>
            </article>
          ))}
        </section>

        <section className="border-t border-[var(--ob-line)] py-14">
          <h2 className="text-3xl font-bold text-[var(--ob-fg)]">{copy.creditsTitle}</h2>
          <p className="mt-4 max-w-3xl leading-8 text-[var(--ob-mute)]">{copy.creditsDescription}</p>
          <div className="card mt-6 overflow-x-auto rounded-2xl">
            <table className="w-full min-w-[420px] text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--ob-line)] bg-[var(--ob-surface)] text-[var(--ob-fg)]">
                  <th className="p-4">{copy.tableResolution}</th>
                  <th className="p-4">{copy.tableDuration}</th>
                  <th className="p-4">{copy.tableCredits}</th>
                </tr>
              </thead>
              <tbody>
                {GEMINI_OMNI_RESOLUTIONS.map((resolution) => (
                  <tr key={resolution} className="border-b border-[var(--ob-line)] last:border-b-0">
                    <td className="p-4 font-semibold text-[var(--ob-fg)]">{resolution === "4k" ? "4K" : resolution}</td>
                    <td className="p-4 text-[var(--ob-mute)]">{copy.durationEightSeconds}</td>
                    <td className="p-4 font-semibold text-[var(--ob-accent-gold)]">
                      {estimateGenerationCredits({
                        mode: "video",
                        provider: "gemini-omni-flash-video",
                        duration: "8s",
                        resolution
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs leading-6 text-[var(--ob-mute)]">
            Reviewed {CONTENT_REVIEWED_AT}. {copy.reviewedNote}
          </p>
          <Link href={priceHref} className="mt-3 inline-block min-h-11 py-3 font-semibold text-[var(--ob-accent-gold)] underline transition hover:text-[var(--ob-accent-teal)]">
            {copy.compareCreditPacks}
          </Link>
        </section>

        <section className="border-t border-[var(--ob-line)] py-14">
          <h2 className="text-3xl font-bold text-[var(--ob-fg)]">{copy.workflowTitle}</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <article className="card tone-mint rounded-2xl p-6">
              <h3 className="text-xl font-bold text-[var(--ob-fg)]">{copy.t2vCardTitle}</h3>
              <p className="mt-3 leading-7 text-[var(--ob-mute)]">{copy.t2vPrompt}</p>
              <Link
                href={`${studio}&workflow=text-to-video&prompt=${encodeURIComponent(copy.t2vPrompt)}`}
                data-growth-cta="prompt"
                className="mt-4 inline-flex min-h-11 items-center font-bold text-[var(--ob-accent-gold)] underline transition hover:text-[var(--ob-accent-teal)]"
              >
                {copy.t2vCta}
              </Link>
            </article>
            <article className="card rounded-2xl p-6">
              <h3 className="text-xl font-bold text-[var(--ob-fg)]">{copy.i2vCardTitle}</h3>
              <p className="mt-3 leading-7 text-[var(--ob-mute)]">{copy.i2vCardBody}</p>
              <Link href={examplesHref} className="mt-4 inline-flex min-h-11 items-center font-bold text-[var(--ob-accent-gold)] underline transition hover:text-[var(--ob-accent-teal)]">
                {copy.i2vCta}
              </Link>
            </article>
          </div>
        </section>

        <section className="border-t border-[var(--ob-line)] py-14">
          <h2 className="text-3xl font-bold text-[var(--ob-fg)]">{copy.faqTitle}</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {faqs.map(([question, answer]) => (
              <article key={question} className="card rounded-2xl p-6">
                <h3 className="text-lg font-bold text-[var(--ob-fg)]">{question}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--ob-mute)]">{answer}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm leading-7 text-[var(--ob-mute)]">
            {copy.sourcesPrefix}{" "}
            <a href="https://fal.ai/models/google/gemini-omni-flash/v1.2/text-to-video/api" className="text-[var(--ob-accent-gold)] underline">
              {copy.sourcesT2vApi}
            </a>{" "}
            {copy.sourcesAnd}{" "}
            <a href="https://fal.ai/models/google/gemini-omni-flash/v1.2/image-to-video/api" className="text-[var(--ob-accent-gold)] underline">
              {copy.sourcesI2vApi}
            </a>
            , {copy.sourcesPlus}{" "}
            <a
              href="https://openrouter.ai/google/gemini-omni-1.2-flash"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--ob-accent-gold)] underline"
            >
              {copy.sourcesOpenRouter}
            </a>{" "}
            {copy.sourcesSuffix} {CONTENT_REVIEWED_AT}.
          </p>
        </section>
        <SiteFooter />
      </div>
    </main>
  );
}
