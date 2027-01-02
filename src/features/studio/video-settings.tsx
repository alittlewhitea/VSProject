"use client";
import { SEEDANCE_FLASH_PROVIDER, SEEDANCE_FLASH_GUIDE_PATH, parseReferenceMediaUrls, seedanceFlashNoticeKeys, type SeedanceFlashOptions } from "../../lib/seedance-flash";
import { HAPPY_WAN_GUIDE_PATH, HAPPY_WAN_PROVIDER, isHappyWanPromotion } from "../../lib/happy-wan";
import { KLING_45_GUIDE_PATH, KLING_45_PROVIDER } from "../../lib/kling-45";
import { MUSE_VIDEO_2_GUIDE_PATH, MUSE_VIDEO_2_PROVIDER, isMuseVideo2Promotion } from "../../lib/muse-video";
import { defaultLocale, type Locale } from "../../i18n/routing";
import { trackEvent } from "../../lib/analytics";
import { getStarterPrompts } from "./studio-starter-prompts";
import { SeedanceReferencePanel } from "./seedance-reference-panel";
import { HappyWanReferencePanel } from "./happy-wan-reference-panel";
import { Kling45ReferencePanel } from "./kling-45-reference-panel";
import { MuseVideoReferencePanel } from "./muse-video-reference-panel";
import { ReferencePromptEditor } from "./reference-prompt-editor";
import { remapReferenceUrlsInPrompt, removeReferenceImageFromPrompt } from "../../lib/reference-prompt";
import { DEFAULT_HEYGEN_REFERENCE_OPTIONS, HEYGEN_PROMPT_ENHANCEMENTS, HEYGEN_REFERENCE_PROMPT_LIMIT, type HeygenReferenceOptions } from "../../lib/heygen-reference-video";

import type { ReactNode } from "react";
import { StudioSelectField, type StudioStatusTone } from "./studio-primitives";
import { UnifiedWorkbenchLayout } from "./unified-workbench-layout";
import type { useVideoPromptEnhancement } from "./use-video-prompt-enhancement";
import styles from "./video-settings.module.css";
import { videoSupportsEndFrame } from "../../lib/video-keyframes";
import { StudioVideoReferencePanel } from "./studio-video-reference-panel";
import { StudioImagePreview, StudioImageUpload } from "./studio-image-upload";
import type { ReferenceMediaUpload } from "./studio-reference-file-upload";
import { useEffect, useState } from "react";
import { StudioComposerGenerate } from "./studio-composer-controls";
import { GenerationCostSummary } from "./generation-cost-summary";
import type { StudioVideoWorkflow } from "./video-models";
import { ModelPicker, type ModelPickerOption } from "./model-picker";
import { videoDialogueTiming } from "../../lib/video-spoken-script";
import { heygenRequiresHdAspectRatio } from "../../lib/heygen-video-options";
import { StudioIcon } from "./studio-navigation";

type Translate = (key: string, values?: Record<string, string | number | null | undefined>) => string;

type VideoSettingsProps = {
  heygenReferenceOptions: HeygenReferenceOptions;
  heygenValidationError?: string | null;
  onHeygenReferenceOptionsChange: (value: HeygenReferenceOptions) => void;
  seedanceOptions: SeedanceFlashOptions;
  seedanceValidationError?: string | null;
  onSeedanceOptionsChange: (value: SeedanceFlashOptions) => void;
  happyWanAudioUrls: string;
  happyWanValidationError?: string | null;
  onHappyWanAudioUrlsChange: (value: string) => void;
  museVideo2AudioUrls?: string;
  museVideo2ValidationError?: string | null;
  onMuseVideo2AudioUrlsChange?: (value: string) => void;
  kling45ValidationError?: string | null;
  locale?: Locale;
  pricingTime?: number;
  workflowTabs?: ReactNode;
  statusMessage?: string;
  statusTone?: StudioStatusTone;
  dailyFreeLabel?: string;
  promptAI: ReturnType<typeof useVideoPromptEnhancement>;
  workflow: StudioVideoWorkflow;
  onUseReference: () => void;
  prompt: string;
  referenceImageUrls: string[];
  referenceVideoUrl: string;
  shortsTemplate?: boolean;
  onReferenceVideoUrlChange: (value: string) => void;
  onMediaUpload?: ReferenceMediaUpload;
  provider: string;
  providerOptions: ModelPickerOption[];
  duration: string;
  durationOptions: string[];
  ratio: string;
  ratioOptions: string[];
  ratioDisabled: boolean;
  showResolutionControl: boolean;
  resolution: string;
  resolutionOptions: string[];
  showAudioControl: boolean;
  generateAudio: boolean;
  reasoningLevel: "low" | "high";
  onReasoningLevelChange: (value:"low"|"high") => void;
  enableSafetyChecker: boolean;
  onEnableSafetyCheckerChange: (value: boolean) => void;
  seed: string;
  estimatedCredits: number;
  creditBalance: number | null;
  generateDisabled: boolean;
  isSubmitting: boolean;
  isAuthenticated: boolean;
  translate: Translate;
  onPromptChange: (value: string) => void;
  onReferenceClear: () => void;
  onReferenceFiles: (files: FileList | null, frameIndex?: number) => Promise<void>;
  onReferenceRemove: (index: number) => void;
  onFileError: () => void;
  onProviderChange: (value: string) => void;
  onDurationChange: (value: string) => void;
  onRatioChange: (value: string) => void;
  onResolutionChange: (value: string) => void;
  onGenerateAudioChange: (value: boolean) => void;
  onSeedChange: (value: string) => void;
  onGenerate: () => void;
};

const PRESETS = [
  { id: "cinematic", label: "Cinematic", icon: "\uD83C\uDFAC", ratio: "16:9", showcaseIndex: 0, title: "Urban Dance", prompt: "A young woman adjusts her hair on a rooftop at golden hour, cinematic framing, soft handheld motion, warm sunlight, natural skin texture, shallow depth of field, subtle film grain, realistic mood." },
  { id: "product", label: "Product Promo", icon: "\uD83E\uDDF4", ratio: "4:3", showcaseIndex: 1, title: "Product Promo", prompt: "A premium skincare bottle on a stone pedestal, soft studio daylight, elegant camera dolly in, minimal luxury composition, crisp highlights, clean shadows, realistic glass reflections, commercial ad style." },
  { id: "lifestyle", label: "Lifestyle Vlog", icon: "\u2600\uFE0F", ratio: "16:9", showcaseIndex: 1, title: "Summer Vibes", prompt: "A cheerful travel vlog scene on a beach promenade, relaxed summer outfit, bright natural daylight, light walking camera, candid expression, airy lifestyle mood, realistic colors, influencer video style." },
  { id: "cyberpunk", label: "Cyberpunk", icon: "\uD83C\uDF03", ratio: "16:9", showcaseIndex: 2, title: "Neon City", prompt: "A futuristic neon city street at night after rain, reflective pavement, glowing signs, slow cinematic push-in, cool blue and magenta lighting, atmospheric haze, high detail, cyberpunk aesthetic." },
  { id: "minimal", label: "Minimal", icon: "\u2728", ratio: "16:9", showcaseIndex: 0, title: "Nature Escape", prompt: "A quiet mountain landscape with a lone figure, clean composition, slow aerial drift, soft clouds, muted color palette, minimal framing, serene mood, highly realistic environmental detail." }
] as const;

const VIDEO_PROMO_BAR_DISMISSED_KEY = "dreamface_video_promo_bar_dismissed_v1";

export function VideoSettings({
  heygenReferenceOptions = DEFAULT_HEYGEN_REFERENCE_OPTIONS, onHeygenReferenceOptionsChange, heygenValidationError,
  seedanceOptions, onSeedanceOptionsChange, seedanceValidationError,
  happyWanAudioUrls, onHappyWanAudioUrlsChange, happyWanValidationError,
  museVideo2AudioUrls = "", onMuseVideo2AudioUrlsChange, museVideo2ValidationError,
  kling45ValidationError,
  locale = defaultLocale,
  pricingTime,
  dailyFreeLabel, workflowTabs, statusMessage, statusTone,
  promptAI, workflow, onUseReference, prompt, referenceImageUrls, referenceVideoUrl, shortsTemplate, onReferenceVideoUrlChange, onMediaUpload, provider, providerOptions, duration, durationOptions, ratio, ratioOptions,
  ratioDisabled, showResolutionControl, resolution, resolutionOptions, showAudioControl, generateAudio, seed,
  enableSafetyChecker, onEnableSafetyCheckerChange, reasoningLevel, onReasoningLevelChange,
  estimatedCredits, creditBalance, generateDisabled, isSubmitting, isAuthenticated, translate,
  onPromptChange, onReferenceClear, onReferenceFiles, onReferenceRemove, onFileError, onProviderChange,
  onDurationChange, onRatioChange, onResolutionChange, onGenerateAudioChange, onSeedChange,
  onGenerate
}: VideoSettingsProps) {
  const [activePreset, setActivePreset] = useState("cinematic");
  const [moreSettingsOpen, setMoreSettingsOpen] = useState(false);
  const [referenceNotice, setReferenceNotice] = useState("");
  const [promoBarDismissed, setPromoBarDismissed] = useState(false);
  useEffect(() => {
    try {
      if (window.localStorage.getItem(VIDEO_PROMO_BAR_DISMISSED_KEY) === "1") {
        setPromoBarDismissed(true);
      }
    } catch {}
  }, []);
  const dismissPromoBar = () => {
    setPromoBarDismissed(true);
    try {
      window.localStorage.setItem(VIDEO_PROMO_BAR_DISMISSED_KEY, "1");
    } catch {}
  };
  const happyWanPromoActive = isHappyWanPromotion(pricingTime);
  const museVideo2PromoActive = isMuseVideo2Promotion(pricingTime);
  const studioSourceQuery = `?from=studio&workflow=${encodeURIComponent(workflow)}`;
  const kling45GuideHref = `${locale === defaultLocale ? KLING_45_GUIDE_PATH : `/${locale}${KLING_45_GUIDE_PATH}`}${studioSourceQuery}`;
  const happyWanGuideHref = `${locale === defaultLocale ? HAPPY_WAN_GUIDE_PATH : `/${locale}${HAPPY_WAN_GUIDE_PATH}`}${studioSourceQuery}`;
  const museVideo2GuideHref = `${locale === defaultLocale ? MUSE_VIDEO_2_GUIDE_PATH : `/${locale}${MUSE_VIDEO_2_GUIDE_PATH}`}${studioSourceQuery}`;
  const activePromoDetailsHref = provider === KLING_45_PROVIDER
    ? kling45GuideHref
    : provider === MUSE_VIDEO_2_PROVIDER
      ? museVideo2GuideHref
      : happyWanPromoActive
        ? happyWanGuideHref
        : kling45GuideHref;
  const showVideoPromoBar = !promoBarDismissed;
  const supportsEndFrame = videoSupportsEndFrame(provider);
  const showSeedanceNotices = provider === SEEDANCE_FLASH_PROVIDER && workflow === "reference-to-video";
  const isHappyWanReference = provider === HAPPY_WAN_PROVIDER && workflow === "reference-to-video";
  const isMuseVideo2Reference = provider === MUSE_VIDEO_2_PROVIDER && workflow === "reference-to-video";
  const isKling45Reference = provider === KLING_45_PROVIDER && workflow === "reference-to-video";
  const isHeygenReference = provider === "heygen-video" && workflow === "reference-to-video";
  const referenceVideos = isMuseVideo2Reference || isKling45Reference ? [] : parseReferenceMediaUrls(referenceVideoUrl);
  const referenceAudio = parseReferenceMediaUrls(isHeygenReference ? heygenReferenceOptions.audioUrls : showSeedanceNotices ? seedanceOptions.audioUrls : isHappyWanReference ? happyWanAudioUrls : isMuseVideo2Reference ? museVideo2AudioUrls : "");
  const shortsPrompt = shortsTemplate && isHeygenReference ? translate("studio.templates.shorts.prompt") : undefined;
  const awaitingShortsPhoto = prompt === shortsPrompt && referenceImageUrls.length === 0;
  const flashAutomaticRatio = provider === SEEDANCE_FLASH_PROVIDER && workflow === "reference-to-video" && ["editing", "extension"].includes(seedanceOptions.task);
  const flashNeedsInput = seedanceValidationError && ["prompt", "startImage", "emptyReference"].some(code => seedanceValidationError === `studio.seedance.validation.${code}`);
  const happyWanNeedsInput = happyWanValidationError && ["prompt", "startImage"].some(code => happyWanValidationError === `studio.happyWan.validation.${code}`);
  const museVideo2NeedsInput = museVideo2ValidationError && ["prompt", "startImage"].some(code => museVideo2ValidationError === `studio.museVideo2.validation.${code}`);
  const kling45NeedsInput = kling45ValidationError && ["prompt", "promptEndFrame", "startImage", "referenceImages"].some(code => kling45ValidationError === `studio.kling45.validation.${code}`);
  const heygenNeedsInput = heygenValidationError === "studio.heygen.reference.error.required" && referenceAudio.length === 0;
  const speechTiming = provider === "heygen-video" ? videoDialogueTiming(prompt, duration) : null;

  const applyPreset = (preset: (typeof PRESETS)[number]) => {
    setActivePreset(preset.id);
    promptAI.reset(preset.prompt);
    if (!ratioDisabled && ratioOptions.includes(preset.ratio)) onRatioChange(preset.ratio);
  };
  const inspire = () => {
    if (workflow === "reference-to-video") {
      promptAI.reset(shortsPrompt ?? translate(isHeygenReference && !referenceVideos.length ? "studio.heygen.reference.templatePrompt" : "studio.referenceVideo.templatePrompt"));
      return;
    }
    const currentIndex = PRESETS.findIndex((preset) => preset.id === activePreset);
    applyPreset(PRESETS[(currentIndex + 1) % PRESETS.length]);
  };

  function updateReferencePrompt(nextPrompt: string) {
    if (nextPrompt === prompt) return;
    onPromptChange(nextPrompt);
    setReferenceNotice(translate("studio.mention.removed"));
  }

  function removeReferenceImage(index: number) {
    if (prompt !== shortsPrompt) updateReferencePrompt(removeReferenceImageFromPrompt(prompt, index, referenceImageUrls.length));
    onReferenceRemove(index);
  }

  function changeReferenceVideoUrls(value: string) {
    updateReferencePrompt(remapReferenceUrlsInPrompt(prompt, "video", referenceVideos, parseReferenceMediaUrls(value)));
    onReferenceVideoUrlChange(value);
  }

  function changeReferenceAudioUrls(value: string) {
    updateReferencePrompt(remapReferenceUrlsInPrompt(prompt, "audio", referenceAudio, parseReferenceMediaUrls(value)));
    if (showSeedanceNotices) onSeedanceOptionsChange({ ...seedanceOptions, audioUrls: value });
    else if (isHappyWanReference) onHappyWanAudioUrlsChange(value);
    else if (isMuseVideo2Reference) onMuseVideo2AudioUrlsChange?.(value);
    else onHeygenReferenceOptionsChange({ ...heygenReferenceOptions, audioUrls: value });
  }

  return (
    <UnifiedWorkbenchLayout
      mode="video"
      data-video-workspace={workflow}
      className={styles.workbench}
      panelClassName={styles.editor}
      bodyClassName={styles.editorScroll}
      workflowTabs={workflowTabs}
      statusMessage={statusMessage}
      statusTone={statusTone}
    >
      <fieldset disabled={isSubmitting || promptAI.busy} className={styles.formGrid}>
          <div className={styles.content} data-video-prompt-section>
          {showVideoPromoBar ? (
            <div
              data-video-promo-bar
              className="mb-3 flex items-center gap-1.5 rounded-xl border border-[var(--studio-border)] bg-[var(--studio-surface)] px-2 py-1.5 text-xs"
            >
              <div className="df-no-scrollbar df-scroll-fade-end flex min-w-0 flex-1 flex-nowrap items-center gap-1.5 overflow-x-auto pe-4">
                <button
                  type="button"
                  data-promo-switch-kling45
                  aria-pressed={provider === KLING_45_PROVIDER}
                  onClick={() => { if (provider !== KLING_45_PROVIDER) onProviderChange(KLING_45_PROVIDER); }}
                  className={`inline-flex h-7 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 text-[11.5px] font-semibold transition ${
                    provider === KLING_45_PROVIDER
                      ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-700 dark:text-emerald-200"
                      : "border-[var(--studio-border)] bg-[var(--studio-panel)] text-[var(--studio-muted)] hover:border-emerald-400/50 hover:text-[var(--studio-text)]"
                  }`}
                >
                  <span className="inline-flex items-center rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold leading-none text-emerald-700 dark:text-emerald-300">
                    {translate("studio.kling45.badge")}
                  </span>
                  <span>Kling 4.5 · 20 {translate("studio.common.credits")}</span>
                </button>
                {happyWanPromoActive ? (
                  <button
                    type="button"
                    data-promo-switch-happywan
                    aria-pressed={provider === HAPPY_WAN_PROVIDER}
                    onClick={() => { if (provider !== HAPPY_WAN_PROVIDER) onProviderChange(HAPPY_WAN_PROVIDER); }}
                    className={`inline-flex h-7 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 text-[11.5px] font-semibold transition ${
                      provider === HAPPY_WAN_PROVIDER
                        ? "border-orange-500/50 bg-orange-500/15 text-orange-700 dark:text-orange-200"
                        : "border-[var(--studio-border)] bg-[var(--studio-panel)] text-[var(--studio-muted)] hover:border-orange-400/50 hover:text-[var(--studio-text)]"
                    }`}
                  >
                    <span className="inline-flex items-center rounded-full bg-orange-500/20 px-1.5 py-0.5 text-[10px] font-bold leading-none text-orange-700 dark:text-orange-300">
                      {translate("studio.videoPromo.badge")}
                    </span>
                    <span>HappyWan · 15 {translate("studio.common.credits")}</span>
                  </button>
                ) : null}
                <button
                  type="button"
                  data-promo-switch-muse
                  aria-pressed={provider === MUSE_VIDEO_2_PROVIDER}
                  onClick={() => { if (provider !== MUSE_VIDEO_2_PROVIDER) onProviderChange(MUSE_VIDEO_2_PROVIDER); }}
                  className={`inline-flex h-7 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 text-[11.5px] font-semibold transition ${
                    provider === MUSE_VIDEO_2_PROVIDER
                      ? "border-sky-500/50 bg-sky-500/15 text-sky-700 dark:text-sky-200"
                      : "border-[var(--studio-border)] bg-[var(--studio-panel)] text-[var(--studio-muted)] hover:border-sky-400/50 hover:text-[var(--studio-text)]"
                  }`}
                >
                  <span className="inline-flex items-center rounded-full bg-sky-500/20 px-1.5 py-0.5 text-[10px] font-bold leading-none text-sky-700 dark:text-sky-300">
                    {translate(museVideo2PromoActive ? "studio.videoPromo.badge" : "studio.museVideo2.badge")}
                  </span>
                  <span>Muse 2 · {museVideo2PromoActive ? 24 : 48} {translate("studio.common.credits")}</span>
                </button>
              </div>
              <div className="flex shrink-0 items-center gap-0.5 border-s border-[var(--studio-border)] ps-1.5">
                <a
                  href={activePromoDetailsHref}
                  target="_blank"
                  rel="noreferrer"
                  data-video-promo-details
                  className="inline-flex h-7 items-center whitespace-nowrap rounded-full px-2 text-[11px] font-semibold text-[var(--studio-muted)] transition hover:bg-black/5 hover:text-[var(--studio-text)] dark:hover:bg-white/10"
                >
                  {translate("studio.videoPromo.details")} ↗
                </a>
                <button
                  type="button"
                  aria-label={translate("studio.mention.close")}
                  onClick={dismissPromoBar}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[var(--studio-muted)] transition hover:bg-black/5 hover:text-[var(--studio-text)] dark:hover:bg-white/10"
                >
                  <StudioIcon name="x" className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ) : null}
          {showSeedanceNotices ? <SeedanceReferencePanel videoUrls={referenceVideoUrl} images={referenceImageUrls}
            options={seedanceOptions} onOptionsChange={onSeedanceOptionsChange} onVideoUrlsChange={changeReferenceVideoUrls}
            onAudioUrlsChange={changeReferenceAudioUrls} onFiles={onReferenceFiles} onRemove={removeReferenceImage}
            onFileError={onFileError} onMediaUpload={onMediaUpload} authenticated={isAuthenticated} translate={translate} /> : null}
          {isHappyWanReference ? <HappyWanReferencePanel videoUrls={referenceVideoUrl} audioUrls={happyWanAudioUrls} images={referenceImageUrls}
            onVideoUrlsChange={changeReferenceVideoUrls} onAudioUrlsChange={changeReferenceAudioUrls}
            onFiles={onReferenceFiles} onRemove={removeReferenceImage} onFileError={onFileError}
            onMediaUpload={onMediaUpload} authenticated={isAuthenticated} translate={translate} /> : null}
          {isMuseVideo2Reference ? <MuseVideoReferencePanel audioUrls={museVideo2AudioUrls} images={referenceImageUrls}
            onAudioUrlsChange={changeReferenceAudioUrls}
            onFiles={onReferenceFiles} onRemove={removeReferenceImage} onFileError={onFileError}
            onMediaUpload={onMediaUpload} authenticated={isAuthenticated} translate={translate} /> : null}
          {isKling45Reference ? <Kling45ReferencePanel images={referenceImageUrls}
            onFiles={onReferenceFiles} onRemove={removeReferenceImage} onFileError={onFileError}
            translate={translate} /> : null}
          {isHeygenReference ? <StudioVideoReferencePanel compact videoUrl={referenceVideoUrl} images={referenceImageUrls}
            photoUploadHint={shortsPrompt ? translate("studio.templates.shorts.hint") : undefined}
            audioUrls={heygenReferenceOptions.audioUrls} onAudioUrlsChange={changeReferenceAudioUrls} translate={translate}
            onVideoUrlChange={changeReferenceVideoUrls} onFiles={onReferenceFiles} onRemove={removeReferenceImage}
            onFileError={onFileError} onMediaUpload={onMediaUpload} authenticated={isAuthenticated} /> : null}
          <div className="df-composer-prompt-label mb-2 flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-1.5">
              <label htmlFor="video-studio-prompt" className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[var(--studio-text)]">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 text-[var(--studio-accent)]">
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z" />
                </svg>
                <span>{translate("studio.field.prompt")}</span>
              </label>
            </div>
            <span className="shrink-0 text-xs tabular-nums text-[var(--studio-muted)]">{translate("studio.workbench.characters", { count: prompt.length.toLocaleString() })}{provider === "heygen-video" && workflow === "reference-to-video" ? ` / ${HEYGEN_REFERENCE_PROMPT_LIMIT.toLocaleString("en-US")}` : ""}</span>
          </div>

          <div className="df-video-composer-input">
            {showSeedanceNotices || isHappyWanReference || isMuseVideo2Reference || isKling45Reference || isHeygenReference ? <ReferencePromptEditor value={prompt} images={referenceImageUrls} videos={referenceVideos} audio={referenceAudio} placeholder={translate("studio.referenceVideo.placeholder")} notice={referenceNotice} showMissingNotice={!awaitingShortsPhoto} onChange={next => { setReferenceNotice(""); onPromptChange(next); }} onGenerate={onGenerate} translate={translate} /> : <textarea dir="auto" id="video-studio-prompt" value={prompt} onChange={(event) => onPromptChange(event.target.value)} placeholder={translate(workflow === "reference-to-video" ? "studio.referenceVideo.placeholder" : workflow === "image-to-video" ? "studio.placeholder.imageVideo" : "studio.placeholder.video")} className="h-[124px] w-full resize-none border-0 bg-transparent px-3.5 py-3 text-[15px] leading-[1.6] text-[var(--studio-text)] outline-none placeholder:text-[var(--studio-muted)]" />}
            {workflow === "text-to-video" && !prompt.trim() ? (() => {
              const starterPrompts = getStarterPrompts(locale, "video");
              return (
                <div
                  data-starter-prompt-chips="video"
                  className="df-starter-prompt-tray"
                >
                  <span className="shrink-0 whitespace-nowrap text-[11px] font-semibold text-[var(--studio-muted)]">
                    {starterPrompts.tryPrefix}
                  </span>
                  {starterPrompts.items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        promptAI.reset(item.prompt);
                        if (item.ratio && !ratioDisabled && ratioOptions.includes(item.ratio)) {
                          onRatioChange(item.ratio);
                        }
                        trackEvent("studio_starter_prompt_clicked", { mode: "video", id: item.id });
                      }}
                      className="inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[var(--studio-border)] bg-[var(--studio-panel)] px-2.5 text-[11.5px] font-medium text-[var(--studio-text)] transition hover:border-[var(--studio-accent-border)] hover:text-[var(--studio-accent)]"
                    >
                      <span aria-hidden="true">{item.emoji}</span>
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              );
            })() : null}
            {workflow === "image-to-video" ? (
              <div className="mx-3 mb-3 mt-1 border-t border-[var(--studio-border)] pt-3" data-video-keyframes>
                {supportsEndFrame ? (
                  <p className="mb-2 text-xs text-[var(--studio-muted)]">{translate("studio.videoWorkbench.keyframeHint")}</p>
                ) : (
                  <button type="button" onClick={onUseReference} className="mb-2 inline-flex min-h-7 items-center gap-1 rounded-sm text-xs font-medium text-[var(--studio-accent)] hover:underline">
                    {translate("studio.videoWorkbench.singleFrameHint")}
                    <StudioIcon name="chevron-right" className="h-3 w-3 shrink-0 rtl:rotate-180" />
                  </button>
                )}
                <div className={styles.frameGrid}>
                  {Array.from({ length: supportsEndFrame ? 2 : 1 }, (_, index) => {
                    const name = translate(index === 0 ? "studio.videoWorkbench.startFrame" : "studio.videoWorkbench.endFrame");
                    const image = referenceImageUrls[index];
                    return (
                      <div key={index} className={styles.frameSlot} data-frame-index={index} role="group" aria-label={name}>
                        <p>{name}</p>
                        <div className={styles.frameMedia}>
                          {image ? <StudioImagePreview src={image} alt={name} index={index}
                            removeLabel={`${translate("studio.action.clear")} ${name}`} onRemove={() => onReferenceRemove(index)} /> : null}
                          <StudioImageUpload compact={Boolean(image)} label={translate(image ? "studio.action.chooseImage" : "studio.references.upload")}
                            hint={image ? undefined : translate("studio.references.uploadHint")} disabled={index === 1 && !referenceImageUrls[0]}
                            inputProps={{ accept: "image/jpeg,image/png,image/webp", "aria-label": name }}
                            onFiles={files => onReferenceFiles(files, index).catch(onFileError)} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>
          <div className={`${styles.promptActions} mt-2.5 flex flex-wrap items-center gap-2`}>
            {workflow !== "reference-to-video" ? <button type="button" role="switch" data-video-ai-enhance aria-label={translate("studio.promptAI.enhance")} aria-checked={promptAI.enabled} onClick={() => promptAI.setEnabled(!promptAI.enabled)} className="inline-flex min-h-10 items-center gap-2 rounded-[10px] px-1 text-xs font-semibold text-[var(--studio-text)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--studio-accent-border)] focus-visible:ring-offset-2 disabled:opacity-50">
              <span>{translate("studio.promptAI.enhance")}</span>
              <span aria-hidden="true" className={`relative inline-block h-5 w-9 shrink-0 rounded-full transition-colors ${promptAI.enabled ? "bg-[var(--studio-primary)]" : "bg-[var(--studio-surface)]"}`}>
                <span className={`absolute start-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${promptAI.enabled ? "translate-x-4 rtl:-translate-x-4" : "translate-x-0"}`} />
              </span>
            </button> : null}
              <button type="button" onClick={inspire}><StudioIcon name="sparkles" className={styles.inspireIcon} />{translate("studio.workbench.inspire")}</button>
              <button type="button" onClick={() => onPromptChange("")} disabled={!prompt.length} className={styles.clearPrompt}><span aria-hidden="true">↺</span>{translate("studio.action.clear")}</button>
          </div>
          {workflow !== "reference-to-video" && ((promptAI.notice && promptAI.notice !== "login") || promptAI.busy) ? <p role="status" aria-live="polite" className="mt-2 text-xs leading-5 text-[var(--studio-muted)]">{translate(`studio.promptAI.${promptAI.busy ? "optimizing" : promptAI.notice}`)}</p> : null}
          {workflow !== "reference-to-video" && promptAI.current ? <div className="mt-2 flex flex-wrap items-start justify-between gap-2"><details className="min-w-0 flex-1 text-xs text-[var(--studio-muted)]"><summary className="min-h-9 cursor-pointer">{translate("studio.promptAI.original")}</summary><p dir="auto" className="mt-1 whitespace-pre-wrap break-words">{promptAI.current.original}</p></details><button type="button" onClick={promptAI.restore} className="min-h-9 rounded-lg border border-[var(--studio-border)] px-3 text-xs font-semibold text-[var(--studio-text)]">{translate("studio.promptAI.restore")}</button></div> : null}
          {speechTiming?.tooLong ? <p role="alert" data-video-dialogue-warning className="mt-2 rounded-lg border border-amber-300/60 bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-900 dark:border-amber-500/40 dark:bg-amber-950/30 dark:text-amber-200">{translate(speechTiming.exceedsModelLimit ? "studio.videoSpeech.limit" : "studio.videoSpeech.duration", { required: speechTiming.requiredSeconds, selected: speechTiming.selectedSeconds, max: speechTiming.maxSeconds })}</p> : null}

          </div>
          <div className={`${styles.configuration} df-premium-config`} data-video-config>
          <div className={styles.toolbar}>
          <ModelPicker inline videoAppearance value={provider} options={providerOptions} translate={translate} onChange={onProviderChange} />
          <div className={styles.parameters} data-video-parameters>
            <StudioSelectField icon="duration" label={translate("studio.field.duration")} value={provider === SEEDANCE_FLASH_PROVIDER && workflow === "reference-to-video" && seedanceOptions.task === "editing" ? "auto" : duration} disabled={provider === SEEDANCE_FLASH_PROVIDER && workflow === "reference-to-video" && seedanceOptions.task === "editing"} options={durationOptions.map(value => ({ value, label: value === "auto" ? translate("studio.option.automatic") : value }))} onValueChange={onDurationChange} />
            <StudioSelectField icon="ratio" label={translate("studio.field.aspectRatio")} value={flashAutomaticRatio ? "auto" : ratio} disabled={ratioDisabled || flashAutomaticRatio} options={(flashAutomaticRatio ? ["auto"] : ratioOptions).map(value => ({ value, label: value === "source" ? translate("studio.option.sourceImage") : value === "adaptive" || value === "auto" ? translate("studio.option.automatic") : value }))} onValueChange={onRatioChange} />
            <StudioSelectField icon="resolution" label={translate("studio.field.resolution")} value={resolution || "auto"} disabled={!showResolutionControl} options={showResolutionControl ? resolutionOptions.map(value => ({ value, label: value })) : [{ value: resolution || "auto", label: resolution || translate("studio.option.automatic") }]} onValueChange={onResolutionChange} />
            <button type="button" data-video-advanced-trigger aria-expanded={moreSettingsOpen} onClick={() => setMoreSettingsOpen(value => !value)} className={`${styles.advancedButton} df-composer-more`}>
              <StudioIcon name="sliders" className={styles.advancedIcon} />
              <span>{translate(moreSettingsOpen ? "studio.workbench.lessSettings" : "studio.workbench.moreSettings")}</span>
              <StudioIcon name="chevron-down" className={styles.advancedChevron} />
            </button>
          </div>

          <div className={styles.actionBar} data-video-action-bar>
            <StudioComposerGenerate disabled={generateDisabled} submitting={isSubmitting} authenticated={isAuthenticated} credits={estimatedCredits} translate={translate} onGenerate={onGenerate}/>
          </div>
          </div>
          {dailyFreeLabel ? <p role="status" className="df-composer-daily">{dailyFreeLabel}</p> : null}
          <GenerationCostSummary compact estimatedCredits={estimatedCredits} creditBalance={creditBalance} translate={translate}/>
          {showSeedanceNotices ? <a data-seedance-guide href={SEEDANCE_FLASH_GUIDE_PATH} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-10 items-center gap-1 rounded-lg text-xs font-medium text-[var(--studio-accent)] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">{translate("studio.seedance.guide")}<span aria-hidden="true">↗</span></a> : null}
          {showSeedanceNotices ? <p data-seedance-quote className="mt-2 text-xs leading-5 text-[var(--studio-muted)]">
            {seedanceFlashNoticeKeys(workflow, duration, seedanceOptions.task).map(key => translate(key, { duration: duration.replace(/s$/, "") })).join(" ")}
            {referenceVideos.length ? ` ${translate("studio.seedance.videoQuote")}` : null}
          </p> : null}
          {showSeedanceNotices && seedanceValidationError ? <p data-seedance-validation role={flashNeedsInput ? "status" : "alert"} className={`mt-2 text-xs ${flashNeedsInput ? "text-[var(--studio-muted)]" : "text-red-600"}`}>{translate(seedanceValidationError)}</p> : null}
          {isHappyWanReference && referenceVideos.length ? <p data-happy-wan-quote className="mt-2 text-xs leading-5 text-[var(--studio-muted)]">{translate("studio.happyWan.videoQuote")}</p> : null}
          {provider === HAPPY_WAN_PROVIDER && happyWanValidationError && happyWanValidationError !== "studio.mention.missing" ? <p data-happy-wan-validation role={happyWanNeedsInput ? "status" : "alert"} className={`mt-2 text-xs ${happyWanNeedsInput ? "text-[var(--studio-muted)]" : "text-red-600"}`}>{translate(happyWanValidationError)}</p> : null}
          {provider === KLING_45_PROVIDER && resolution === "480p" ? <p data-kling-45-draft-hint className="mt-2 text-xs leading-5 text-[var(--studio-muted)]">{translate("studio.kling45.draftHint")}</p> : null}
          {provider === KLING_45_PROVIDER && promoBarDismissed ? <a data-kling-45-guide href={kling45GuideHref} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-8 items-center gap-1 rounded-lg text-xs font-medium text-[var(--studio-accent)] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">{translate("studio.kling45.guide")}<span aria-hidden="true">↗</span></a> : null}
          {provider === KLING_45_PROVIDER && kling45ValidationError && kling45ValidationError !== "studio.mention.missing" ? <p data-kling-45-validation role={kling45NeedsInput ? "status" : "alert"} className={`mt-2 text-xs ${kling45NeedsInput ? "text-[var(--studio-muted)]" : "text-red-600"}`}>{translate(kling45ValidationError)}</p> : null}
          {provider === MUSE_VIDEO_2_PROVIDER && promoBarDismissed ? <a data-muse-video-2-guide href={museVideo2GuideHref} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-8 items-center gap-1 rounded-lg text-xs font-medium text-[var(--studio-accent)] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">{translate("studio.museVideo2.guide")}<span aria-hidden="true">↗</span></a> : null}
          {provider === MUSE_VIDEO_2_PROVIDER && museVideo2ValidationError && museVideo2ValidationError !== "studio.mention.missing" ? <p data-muse-video-2-validation role={museVideo2NeedsInput ? "status" : "alert"} className={`mt-2 text-xs ${museVideo2NeedsInput ? "text-[var(--studio-muted)]" : "text-red-600"}`}>{translate(museVideo2ValidationError)}</p> : null}
          {provider === "mischief-video" ? <p data-mischief-notice className="mt-2 text-xs leading-5 text-[var(--studio-muted)]">{translate("studio.model.mischief-video")}</p> : null}

          {moreSettingsOpen ? <div data-video-advanced className={`mt-3 grid gap-3 rounded-xl border border-[var(--studio-border)] bg-[var(--df-bg)] p-3 ${showAudioControl ? "sm:grid-cols-2" : ""}`}>
            {provider === SEEDANCE_FLASH_PROVIDER ? <>
              <label className="min-w-0 rounded-[10px] border border-[var(--studio-border)] bg-[var(--studio-panel)] px-3 py-2 text-xs text-[var(--studio-muted)]">{translate("studio.seedance.bitrate")}<select className="mt-1 block min-h-8 w-full border-0 bg-transparent text-[13px] font-medium text-[var(--studio-text)] outline-none" value={seedanceOptions.bitrateMode} onChange={event => onSeedanceOptionsChange({ ...seedanceOptions, bitrateMode: event.target.value as SeedanceFlashOptions["bitrateMode"] })}>{["standard", "high"].map(value => <option key={value} value={value}>{translate(`studio.seedance.bitrate.${value}`)}</option>)}</select></label>
              <label className="min-w-0 rounded-[10px] border border-[var(--studio-border)] bg-[var(--studio-panel)] px-3 py-2 text-xs text-[var(--studio-muted)]">{translate("studio.seedance.codec")}<select className="mt-1 block min-h-8 w-full border-0 bg-transparent text-[13px] font-medium text-[var(--studio-text)] outline-none" value={seedanceOptions.codec} onChange={event => onSeedanceOptionsChange({ ...seedanceOptions, codec: event.target.value as SeedanceFlashOptions["codec"] })}>{["auto", "H264", "H265"].map(value => <option key={value} value={value}>{value === "auto" ? translate("studio.option.automatic") : value}</option>)}</select></label>
            </> : null}
            {provider === "heygen-video" && workflow === "reference-to-video" ? <label className="min-w-0 rounded-[10px] border border-[var(--studio-border)] bg-[var(--studio-panel)] px-3 py-2"><span className="mb-1 block text-xs text-[var(--studio-muted)]">{translate("studio.heygen.reference.enhancement")}</span><select data-heygen-reference-enhancement value={heygenReferenceOptions.promptEnhancement} onChange={event => onHeygenReferenceOptionsChange({ ...heygenReferenceOptions, promptEnhancement: event.target.value as HeygenReferenceOptions["promptEnhancement"] })} className="min-h-8 w-full border-0 bg-transparent text-[13px] font-medium text-[var(--studio-text)] outline-none">{HEYGEN_PROMPT_ENHANCEMENTS.map(value => <option key={value} value={value}>{translate(`studio.heygen.reference.enhancement.${value}`)}</option>)}</select><span className="mt-1 block text-xs leading-5 text-[var(--studio-muted)]">{translate("studio.heygen.reference.enhancementHint")}</span></label> : null}
            {provider === "flux-3-max-video" ? <label className="min-w-0 rounded-[10px] border border-[var(--studio-border)] bg-[var(--studio-panel)] px-3 py-2"><span className="mb-1 block text-xs text-[var(--studio-muted)]">{translate("studio.flux3.reasoning")}</span><select data-flux3-reasoning value={reasoningLevel} onChange={event=>onReasoningLevelChange(event.target.value as "low"|"high")} className="min-h-8 w-full border-0 bg-transparent text-[13px] font-medium text-[var(--studio-text)] outline-none"><option value="low">{translate("studio.flux3.low")}</option><option value="high">{translate("studio.flux3.high")}</option></select></label> : null}
            {provider === "heygen-video" || provider === "grok-video" || provider === "happy-horse-video" ? <button type="button" role="switch" data-video-safety-checker aria-checked={enableSafetyChecker} onClick={() => onEnableSafetyCheckerChange(!enableSafetyChecker)} className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-[10px] border px-3 text-xs font-semibold ${enableSafetyChecker ? "border-[var(--studio-border)] bg-[var(--studio-panel)] text-[var(--studio-text)]" : "border-[var(--studio-border)] bg-[var(--studio-panel)] text-[var(--studio-muted)]"}`}><span>{translate("studio.field.safety")}</span><span className={enableSafetyChecker ? "text-[var(--studio-accent)]" : ""}>{translate(enableSafetyChecker ? "studio.state.on" : "studio.state.off")}</span></button> : null}
            {provider !== KLING_45_PROVIDER && provider !== HAPPY_WAN_PROVIDER && provider !== MUSE_VIDEO_2_PROVIDER && (provider !== SEEDANCE_FLASH_PROVIDER || workflow === "reference-to-video") ? <label className="min-w-0 rounded-[10px] border border-[var(--studio-border)] bg-[var(--studio-panel)] px-3 py-2">
              <span className="mb-1 block text-xs text-[var(--studio-muted)]">{translate("studio.field.seed")}</span>
              <input value={seed} onChange={(event) => onSeedChange(event.target.value.replace(/[^\d]/g, "").slice(0, 12))} placeholder={translate("studio.placeholder.random")} inputMode="numeric" className="min-h-8 w-full border-0 bg-transparent text-[13px] font-medium text-[var(--studio-text)] outline-none placeholder:text-[var(--studio-muted)]" />
            </label> : null}
            {showAudioControl ? <button type="button" onClick={() => onGenerateAudioChange(!generateAudio)} className={`flex min-h-11 w-full items-center justify-between rounded-[10px] border px-3 text-xs font-semibold ${generateAudio ? "border-[var(--studio-border)] bg-[var(--studio-panel)] text-[var(--studio-text)]" : "border-[var(--studio-border)] bg-[var(--studio-panel)] text-[var(--studio-muted)]"}`}><span>{translate("studio.field.nativeAudio")}</span><span className={generateAudio ? "text-[var(--studio-accent)]" : ""}>{translate(generateAudio ? "studio.state.on" : "studio.state.off")}</span></button> : null}
          </div> : null}

          {provider === "heygen-video" && heygenRequiresHdAspectRatio(workflow, resolution) ? <p data-heygen-hd-ratios className="mt-2 text-xs leading-5 text-[var(--studio-muted)]">{translate("studio.heygen.hdRatios")}</p> : null}
          {provider === "heygen-video" && heygenValidationError && heygenValidationError !== "studio.mention.missing" ? <p data-heygen-validation role={heygenNeedsInput ? "status" : "alert"} className={`mt-2 text-xs ${heygenNeedsInput ? "text-[var(--studio-muted)]" : "text-red-600"}`}>{translate(heygenValidationError)}</p> : null}
        </div>
      </fieldset>
    </UnifiedWorkbenchLayout>
  );
}
