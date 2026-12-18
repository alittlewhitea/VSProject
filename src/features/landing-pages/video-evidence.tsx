import Link from "next/link";
import { videoExampleFor, videoModelConfig } from "../studio/video-models";
import { estimateGenerationCredits } from "../../lib/model-pricing";

export const CONTENT_REVIEWED_AT = "2026-11-10";
const providers = ["minimax-h3-max-turbo-video", "grok-video", "flux-3-max-video"];

export function videoEvidence(workflow: "text-to-video" | "image-to-video") {
  return providers.flatMap(provider => {
    const example = videoExampleFor(provider, workflow), config = videoModelConfig(provider);
    if (!example || !config) return [];
    const credits = estimateGenerationCredits({ mode: "video", provider, duration: example.settings.duration, resolution: example.settings.resolution || config.defaultResolution, hasReferences: workflow === "image-to-video", referenceCount: workflow === "image-to-video" ? 1 : 0, generateAudio: example.settings.generateAudio });
    const params = new URLSearchParams({ mode: "video", workflow, provider, duration: example.settings.duration, resolution: example.settings.resolution || config.defaultResolution, ratio: example.settings.ratio, prompt: example.prompts[0] });
    if (workflow === "image-to-video" && example.sourceImageUrl) params.set("reference", example.sourceImageUrl);
    return [{ provider, example, credits, href: `/studio?${params}`, source: `https://fal.ai/models/${provider === "grok-video" ? "xai/grok-imagine-video/v1.5/lite" : provider === "flux-3-max-video" ? "blackforestlabs/flux-3-max" : "minimax/h3-max-turbo"}/${workflow}`, resolution: example.settings.resolution || config.defaultResolution }];
  });
}

export function VideoEvidence({ workflow }: { workflow: "text-to-video" | "image-to-video" }) {
  return <section className="border-t border-[var(--ob-line)] py-12 md:py-14" id={`${workflow}-examples`}>
    <p className="text-xs font-bold uppercase tracking-widest text-[var(--ob-accent-gold)]">Examples and settings</p>
    <h2 className="mt-3 text-2xl font-black text-[var(--ob-fg)] sm:text-3xl">{workflow === "image-to-video" ? "See an image become a video" : "See prompts become moving scenes"}</h2>
    <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--ob-mute)]">These supplier examples already appear in DreamFace Studio. Each uses a different scene, so compare the workflows and settings rather than treating them as a controlled quality ranking. Credit estimates use current DreamFace pricing; they are not historical charges for the example clips.</p>
    <div className="mt-7 grid items-start gap-6 lg:grid-cols-3">{videoEvidence(workflow).map(({ provider, example, credits, href, source, resolution }) => <article key={provider} className="card min-w-0 overflow-hidden rounded-2xl">
      {example.sourceImageUrl ? <div className="flex items-center gap-3 border-b border-[var(--ob-line)] p-3"><img src={example.sourceImageUrl} alt="Source frame for the supplier video example" loading="lazy" className="h-16 w-20 rounded-lg object-cover" /><span className="text-xs text-[var(--ob-mute)]">Input image</span></div> : null}
      <video src={example.videoUrl} poster={example.posterUrl} controls playsInline preload="none" aria-label={`${example.modelLabel} ${workflow} example`} className="aspect-video w-full bg-[#0f1c22] object-contain" />
      <div className="p-5"><h3 className="text-lg font-bold text-[var(--ob-fg)]">{example.modelLabel}</h3><p className="mt-2 text-sm text-[var(--ob-mute)]">{example.settings.duration} · {resolution} · {example.settings.ratio} · {credits} credits estimated</p>
        <details className="mt-4 text-sm"><summary className="min-h-11 cursor-pointer font-semibold text-[var(--ob-accent-gold)]">View the original prompt</summary><p className="mt-2 max-h-64 overflow-y-auto whitespace-pre-wrap break-words text-xs leading-6 text-[var(--ob-mute)]">{example.prompts[0]}</p></details>
        <Link href={href} rel="nofollow" data-growth-cta="example" className="mt-4 inline-flex min-h-11 items-center rounded-full bg-[#e9c46a] px-5 py-2.5 text-sm font-black text-[#0f1c22] transition hover:bg-[#edd086]">Try these settings</Link>
        <a href={source} target="_blank" rel="noopener noreferrer" className="mt-4 block text-xs text-[var(--ob-mute)] underline underline-offset-4 hover:text-[var(--ob-accent-gold)]">Supplier model and source</a>
      </div>
    </article>)}</div>
    <p className="mt-5 text-xs leading-6 text-[var(--ob-mute)]">Settings and pricing reviewed {CONTENT_REVIEWED_AT}. Generation is variable; the same inputs can produce a different result. Check the estimate in Studio before submitting.</p>
  </section>;
}
