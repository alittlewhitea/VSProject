"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { trackEvent } from "../../lib/analytics";
import { requestSignIn } from "../../lib/auth-navigation";
import {
  SEED_AUDIO_DIALOGUE_ENHANCEMENTS,
  SEED_AUDIO_MAX_GLOSSARIES,
  SEED_AUDIO_MAX_SECONDS,
  SEED_AUDIO_MAX_VIDEO_BYTES,
  SEED_AUDIO_MIN_SECONDS,
  SEED_AUDIO_OUTPUT_FORMATS,
  SEED_AUDIO_SAMPLE_RATES,
  SEED_AUDIO_TARGET_LANGUAGE_OPTIONS,
  SEED_AUDIO_TRANSLATION_PROVIDER,
  SEED_AUDIO_TRANSLATION_WORKFLOW,
  defaultSampleRateForFormat,
  extractSeedAudioOutputs,
  seedAudioLanguageByCode,
  seedAudioTranslationQuote,
  validateSrtSubtitleText,
  type SeedAudioDialogueEnhancement,
  type SeedAudioGlossaryEntry,
  type SeedAudioOutputFormat,
  type SeedAudioSampleRate,
  type SeedAudioTargetLanguage,
  type SeedAudioTranslationOutputs,
  type SeedAudioVideoSource
} from "../../lib/seed-audio-translation";
import { StudioIcon } from "./studio-navigation";
import Link from "./studio-link";
import { VIDEO_TRANSLATION_APP_ID } from "./studio-apps-catalog";
import {
  clearPersistentIdempotency,
  createIdempotencyFingerprint,
  getPersistentIdempotency,
  pickMediaUrl,
  type TaskItem
} from "./studio-storage";
import { frontendPollAttempts, studioProjectHref } from "./studio-workspace-config";
import { uploadStudioMedia } from "./upload-studio-media";
import type { StudioController } from "./use-studio-controller";
import { videoTranslationCopy } from "./video-translation-i18n";

type UploadedSourceState = {
  file: File;
  name: string;
  previewUrl: string;
  localDuration: number | null;
  verifiedSource: SeedAudioVideoSource | null;
  inspecting: boolean;
  inspectError: string | null;
};

type UploadedSrtState = {
  file: File;
  name: string;
  cueCount: number;
  uploadedUrl?: string;
};

function isVideoTranslationTask(task: TaskItem) {
  return task.provider === SEED_AUDIO_TRANSLATION_PROVIDER;
}

function isSupportedVideoFile(file: File): boolean {
  const type = file.type.toLowerCase();
  if (type === "video/mp4" || type === "video/quicktime" || type === "video/x-m4v") return true;
  return /\.(?:mp4|mov|m4v)$/i.test(file.name);
}

function formatDurationClock(seconds: number): string {
  const total = Math.max(0, Math.round(seconds));
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function readLocalVideoDuration(objectUrl: string): Promise<number | null> {
  return new Promise((resolve) => {
    const video = document.createElement("video");
    video.preload = "metadata";
    video.muted = true;
    const done = (value: number | null) => {
      video.onloadedmetadata = null;
      video.onerror = null;
      video.removeAttribute("src");
      video.load();
      resolve(value);
    };
    video.onloadedmetadata = () => {
      done(Number.isFinite(video.duration) && video.duration > 0 ? video.duration : null);
    };
    video.onerror = () => done(null);
    video.src = objectUrl;
  });
}

function taskTargetLanguage(task: TaskItem): string | null {
  const settings = task.settings as Record<string, unknown> | null | undefined;
  const nested =
    (settings?.seed_audio_options as Record<string, unknown> | undefined) ||
    (settings?.seedAudioOptions as Record<string, unknown> | undefined);
  const code = typeof nested?.target_language === "string" ? nested.target_language : null;
  return code;
}

export function VideoTranslationWorkbench({ model }: { model: StudioController }) {
  const {
    accessToken,
    cacheCreditBalance,
    creditBalance,
    localizeStudioError,
    refreshLiveAccessToken,
    setBillingGenerationContext,
    setBillingModalOpen,
    setCreditBalance,
    setTasks,
    st,
    studioI18n,
    tasks,
    userId
  } = model;

  const copy = videoTranslationCopy(studioI18n.locale);
  const [sourceVideo, setSourceVideo] = useState<UploadedSourceState | null>(null);
  const [dragging, setDragging] = useState(false);
  const [targetLanguage, setTargetLanguage] = useState<SeedAudioTargetLanguage>(() =>
    studioI18n.locale.startsWith("zh") ? "en" : "es-ES"
  );
  const [dialogueEnhancement, setDialogueEnhancement] = useState<SeedAudioDialogueEnhancement>("off");
  const [scriptMode, setScriptMode] = useState<"auto" | "glossary" | "srt">("auto");
  const [glossaries, setGlossaries] = useState<SeedAudioGlossaryEntry[]>([{ source: "", target: "" }]);
  const [srtFile, setSrtFile] = useState<UploadedSrtState | null>(null);
  const [outputFormat, setOutputFormat] = useState<SeedAudioOutputFormat>("mp3");
  const [sampleRate, setSampleRate] = useState<SeedAudioSampleRate>(44100);
  const [rightTab, setRightTab] = useState<"workspace" | "history">("workspace");
  const [compareView, setCompareView] = useState<"dubbed" | "original">("dubbed");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null);
  const [hydratedOutputs, setHydratedOutputs] = useState<Record<string, SeedAudioTranslationOutputs>>({});
  const [loadingDetailId, setLoadingDetailId] = useState<string | null>(null);

  const videoInputRef = useRef<HTMLInputElement | null>(null);
  const srtInputRef = useRef<HTMLInputElement | null>(null);
  const uploadSeqRef = useRef(0);
  const unmountedRef = useRef(false);
  const submitLockRef = useRef(false);
  const previewUrlRef = useRef<string | null>(null);

  useEffect(() => {
    unmountedRef.current = false;
    return () => {
      unmountedRef.current = true;
      uploadSeqRef.current += 1;
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
        previewUrlRef.current = null;
      }
    };
  }, []);

  const popularLanguages = useMemo(
    () => SEED_AUDIO_TARGET_LANGUAGE_OPTIONS.filter((item) => "popular" in item && item.popular),
    []
  );
  const selectedLanguageOption = useMemo(() => seedAudioLanguageByCode(targetLanguage), [targetLanguage]);

  const effectiveDuration = sourceVideo?.verifiedSource?.duration ?? sourceVideo?.localDuration ?? null;
  const quote = useMemo(
    () => (effectiveDuration ? seedAudioTranslationQuote(effectiveDuration) : null),
    [effectiveDuration]
  );

  const translationTasks = useMemo(() => tasks.filter(isVideoTranslationTask), [tasks]);
  const activeTask = useMemo(() => {
    if (activeTaskId) {
      return translationTasks.find((task) => task.id === activeTaskId) || null;
    }
    return null;
  }, [activeTaskId, translationTasks]);

  const activeOutputs = useMemo<SeedAudioTranslationOutputs | null>(() => {
    if (!activeTask) return null;
    if (activeTask.translationOutputs) return activeTask.translationOutputs;
    if (hydratedOutputs[activeTask.id]) return hydratedOutputs[activeTask.id];
    if (activeTask.mediaUrl) {
      return {
        videoUrl: activeTask.mediaUrl,
        audioUrl: null,
        subtitlesUrl: null,
        sourceSubtitlesUrl: null
      };
    }
    return null;
  }, [activeTask, hydratedOutputs]);

  // Lazy-fetch audio & SRT URLs for completed tasks restored from cloud history
  useEffect(() => {
    if (!activeTask || activeTask.status !== "Completed" || !accessToken) return;
    if (activeTask.translationOutputs?.audioUrl || hydratedOutputs[activeTask.id]) return;
    let cancelled = false;
    setLoadingDetailId(activeTask.id);
    fetch(`/api/tasks?id=${encodeURIComponent(activeTask.id)}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store"
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { task?: { raw_result?: unknown; output_url?: string | null } } | null) => {
        if (cancelled || !data?.task) return;
        const parsed = extractSeedAudioOutputs(data.task.raw_result, data.task.output_url || activeTask.mediaUrl);
        setHydratedOutputs((prev) => ({ ...prev, [activeTask.id]: parsed }));
      })
      .catch(() => undefined)
      .finally(() => {
        if (!cancelled) setLoadingDetailId((cur) => (cur === activeTask.id ? null : cur));
      });
    return () => {
      cancelled = true;
    };
  }, [activeTask, accessToken, hydratedOutputs]);

  const verifyVideoOnServer = useCallback(
    async (file: File, seq: number, token: string): Promise<SeedAudioVideoSource> => {
      const uploadedUrl = await uploadStudioMedia(file, "video", token);
      if (!uploadedUrl) {
        throw new Error("Cloud media storage is required for video translation.");
      }
      const inspectRes = await fetch("/api/generate/video/inspect", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ videoUrl: uploadedUrl, purpose: "seed-audio-translation" })
      });
      const payload = (await inspectRes.json().catch(() => null)) as (SeedAudioVideoSource & { error?: string }) | null;
      if (!inspectRes.ok || !payload?.proof) {
        throw new Error(payload?.error || copy.uploadDurationRange);
      }
      if (!unmountedRef.current && seq === uploadSeqRef.current) {
        setSourceVideo((prev) =>
          prev && prev.file === file
            ? { ...prev, verifiedSource: payload, inspecting: false, inspectError: null }
            : prev
        );
      }
      return payload;
    },
    [copy.uploadDurationRange]
  );

  // Auto-verify a locally selected video as soon as user signs in
  useEffect(() => {
    if (!accessToken || !sourceVideo || sourceVideo.verifiedSource || sourceVideo.inspecting || sourceVideo.inspectError) {
      return;
    }
    const seq = uploadSeqRef.current;
    const file = sourceVideo.file;
    setSourceVideo((prev) => (prev && prev.file === file ? { ...prev, inspecting: true, inspectError: null } : prev));
    void verifyVideoOnServer(file, seq, accessToken).catch((error) => {
      if (unmountedRef.current || seq !== uploadSeqRef.current) return;
      const msg = error instanceof Error ? error.message : copy.uploadDurationRange;
      setSourceVideo((prev) => (prev && prev.file === file ? { ...prev, inspecting: false, inspectError: msg } : prev));
      setErrorMessage(msg);
    });
  }, [accessToken, sourceVideo, verifyVideoOnServer, copy.uploadDurationRange]);

  const handleVideoFile = useCallback(
    async (file: File | null | undefined) => {
      if (!file) return;
      setErrorMessage("");
      setStatusMessage("");
      if (!isSupportedVideoFile(file)) {
        setErrorMessage(copy.uploadInvalidType);
        return;
      }
      if (file.size > SEED_AUDIO_MAX_VIDEO_BYTES) {
        setErrorMessage(copy.uploadTooLarge);
        return;
      }

      const seq = ++uploadSeqRef.current;
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }
      const previewUrl = URL.createObjectURL(file);
      previewUrlRef.current = previewUrl;

      const localDuration = await readLocalVideoDuration(previewUrl);
      if (unmountedRef.current || seq !== uploadSeqRef.current) return;
      if (localDuration !== null && (localDuration < SEED_AUDIO_MIN_SECONDS || localDuration > SEED_AUDIO_MAX_SECONDS)) {
        setErrorMessage(copy.uploadDurationRange);
        URL.revokeObjectURL(previewUrl);
        previewUrlRef.current = null;
        return;
      }

      setActiveTaskId(null);
      setCompareView("dubbed");
      setSourceVideo({
        file,
        name: file.name,
        previewUrl,
        localDuration,
        verifiedSource: null,
        inspecting: Boolean(accessToken),
        inspectError: null
      });

      if (accessToken) {
        try {
          await verifyVideoOnServer(file, seq, accessToken);
        } catch (error) {
          if (unmountedRef.current || seq !== uploadSeqRef.current) return;
          const msg = error instanceof Error ? error.message : copy.uploadDurationRange;
          setSourceVideo((prev) => (prev && prev.file === file ? { ...prev, inspecting: false, inspectError: msg } : prev));
          setErrorMessage(msg);
        }
      }
    },
    [accessToken, copy.uploadDurationRange, copy.uploadInvalidType, copy.uploadTooLarge, verifyVideoOnServer]
  );

  const handleSrtFile = useCallback(async (file: File | null | undefined) => {
    if (!file) return;
    setErrorMessage("");
    if (!/\.srt$/i.test(file.name)) {
      setErrorMessage("Please select a UTF-8 .srt subtitle file.");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setErrorMessage("Subtitle file must be 2 MB or smaller.");
      return;
    }
    try {
      const text = await file.text();
      const check = validateSrtSubtitleText(text);
      if (!check.ok) {
        setErrorMessage(check.error);
        return;
      }
      setSrtFile({ file, name: file.name, cueCount: check.cueCount });
    } catch {
      setErrorMessage("Could not read this .srt file.");
    }
  }, []);

  const handleFormatChange = useCallback((nextFormat: SeedAudioOutputFormat) => {
    setOutputFormat(nextFormat);
    if (nextFormat === "ogg_opus") {
      setSampleRate(48000);
    } else {
      setSampleRate((cur) => (cur === 48000 ? defaultSampleRateForFormat(nextFormat) : cur));
    }
  }, []);

  const handleSubmit = useCallback(async (overrideToken?: string, overrideUserId?: string) => {
    if (submitLockRef.current) return;
    if (!sourceVideo) {
      setErrorMessage(copy.uploadTitle);
      videoInputRef.current?.click();
      return;
    }
    if (sourceVideo.inspecting) {
      setErrorMessage(copy.uploadChecking);
      return;
    }

    const cleanedGlossaries =
      scriptMode === "glossary"
        ? glossaries
            .map((entry) => ({ source: entry.source.trim(), target: entry.target.trim() }))
            .filter((entry) => entry.source || entry.target)
        : [];
    if (cleanedGlossaries.some((entry) => !entry.source || !entry.target)) {
      setErrorMessage("Fill in both original and translated text for each glossary row, or remove empty rows.");
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);
    setErrorMessage("");
    setStatusMessage("");
    let idempotencyStorageKey: string | null = null;

    try {
      const liveToken = overrideToken || (await refreshLiveAccessToken());
      const effectiveUserId = overrideUserId || userId;
      if (!liveToken) {
        submitLockRef.current = false;
        if (!unmountedRef.current) setIsSubmitting(false);
        requestSignIn({
          next: "/studio?view=apps&app=video-translation",
          redirectOnSuccess: false,
          onSuccess: (session) => {
            if (!unmountedRef.current && session.access_token) {
              void handleSubmit(session.access_token, session.user?.id);
            }
          }
        });
        return;
      }

      let verified = sourceVideo.verifiedSource;
      if (!verified) {
        setStatusMessage(copy.uploadChecking);
        verified = await verifyVideoOnServer(sourceVideo.file, uploadSeqRef.current, liveToken);
      }

      const verifiedQuote = seedAudioTranslationQuote(verified.duration);
      if (!verifiedQuote) {
        throw new Error(copy.uploadDurationRange);
      }

      if (!overrideToken && typeof creditBalance === "number" && creditBalance < verifiedQuote.credits) {
        setBillingGenerationContext({
          requiredCredits: verifiedQuote.credits,
          balance: creditBalance,
          providerLabel: "Seed Audio 1.5"
        });
        setBillingModalOpen(true);
        return;
      }

      let subtitleUrl: string | undefined;
      if (scriptMode === "srt" && srtFile) {
        subtitleUrl =
          srtFile.uploadedUrl ||
          (await uploadStudioMedia(
            new File([srtFile.file], srtFile.name, { type: "text/plain" }),
            "subtitle",
            liveToken
          )) ||
          undefined;
        if (subtitleUrl && !srtFile.uploadedUrl && !unmountedRef.current) {
          setSrtFile((cur) => (cur && cur.file === srtFile.file ? { ...cur, uploadedUrl: subtitleUrl } : cur));
        }
      }

      const seedAudioOptions = {
        target_language: targetLanguage,
        dialogue_enhancement: dialogueEnhancement,
        output_format: outputFormat,
        sample_rate: outputFormat === "ogg_opus" ? (48000 as const) : sampleRate,
        ...(subtitleUrl ? { subtitle_url: subtitleUrl } : {}),
        ...(cleanedGlossaries.length ? { glossaries: cleanedGlossaries } : {})
      };

      const requestPayload = {
        mode: "video" as const,
        videoWorkflow: SEED_AUDIO_TRANSLATION_WORKFLOW,
        provider: SEED_AUDIO_TRANSLATION_PROVIDER,
        ratio: "source",
        duration: `${Math.round(verified.duration)}s`,
        prompt: `Seed Audio 1.5 Video Translation (${selectedLanguageOption?.label || targetLanguage})`,
        videoUrls: [verified.url],
        seedAudioOptions,
        seedAudioSource: verified,
        expectedCredits: verifiedQuote.credits
      };

      const fingerprint = createIdempotencyFingerprint({
        ...requestPayload,
        studioApp: VIDEO_TRANSLATION_APP_ID
      });
      const idempotency = getPersistentIdempotency(effectiveUserId, fingerprint);
      idempotencyStorageKey = idempotency.storageKey;

      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${liveToken}`
        },
        body: JSON.stringify({
          ...requestPayload,
          idempotencyKey: idempotency.idempotencyKey
        })
      });

      if (!response.ok) {
        const errorPayload = (await response.json().catch(() => null)) as {
          error?: string;
          code?: string;
          refundedCredits?: number;
          balance?: number | null;
        } | null;
        if (response.status < 500 || errorPayload?.code === "provider_not_submitted" || typeof errorPayload?.refundedCredits === "number") {
          clearPersistentIdempotency(idempotencyStorageKey);
          idempotencyStorageKey = null;
        }
        if (errorPayload?.code === "provider_not_submitted" && typeof errorPayload.balance === "number") {
          setCreditBalance(errorPayload.balance);
          cacheCreditBalance(errorPayload.balance);
        }
        throw new Error(localizeStudioError(errorPayload?.error || st("studio.status.requestFailed"), response.status));
      }

      const payload = (await response.json()) as {
        taskId: string;
        status: "queued" | "running" | "completed" | "failed";
        transport: "real" | "mock";
        statusUrl?: string | null;
        responseUrl?: string | null;
        estimatedCredits?: number;
        balance?: number;
        failureReason?: string | null;
      };

      clearPersistentIdempotency(idempotencyStorageKey);
      idempotencyStorageKey = null;

      if (typeof payload.balance === "number") {
        setCreditBalance(payload.balance);
        cacheCreditBalance(payload.balance);
      }

      const langDisplay = selectedLanguageOption ? `${selectedLanguageOption.flag} ${selectedLanguageOption.nativeLabel}` : targetLanguage;
      const queuedTask: TaskItem = {
        id: payload.taskId,
        type: "Video",
        status:
          payload.status === "running"
            ? "Running"
            : payload.status === "completed"
              ? "Completed"
              : payload.status === "failed"
                ? "Failed"
                : "Queued",
        cost: typeof payload.estimatedCredits === "number" ? payload.estimatedCredits : verifiedQuote.credits,
        title: `${copy.title} · ${langDisplay}`,
        provider: SEED_AUDIO_TRANSLATION_PROVIDER,
        prompt: requestPayload.prompt,
        ratio: "source",
        transport: payload.transport,
        createdAt: new Date().toISOString(),
        statusUrl: payload.statusUrl || null,
        responseUrl: payload.responseUrl || null,
        settings: {
          ...requestPayload,
          studioApp: VIDEO_TRANSLATION_APP_ID,
          seed_audio_options: seedAudioOptions
        },
        failureReason: payload.failureReason || null
      };

      setTasks((prev) => [queuedTask, ...prev.filter((task) => task.id !== queuedTask.id)]);
      if (!unmountedRef.current) {
        setActiveTaskId(payload.taskId);
        setRightTab("workspace");
        setCompareView("dubbed");
        setStatusMessage(copy.statusQueued);
      }

      trackEvent(
        "generation_queued",
        {
          mode: "video",
          provider: SEED_AUDIO_TRANSLATION_PROVIDER,
          workflow: SEED_AUDIO_TRANSLATION_WORKFLOW,
          studio_app: VIDEO_TRANSLATION_APP_ID,
          target_language: targetLanguage,
          task_id: payload.taskId,
          transport: payload.transport,
          estimated_credits: verifiedQuote.credits
        },
        liveToken
      );

      submitLockRef.current = false;
      if (!unmountedRef.current) setIsSubmitting(false);

      if (payload.status === "failed") {
        if (!unmountedRef.current) setErrorMessage(payload.failureReason ? localizeStudioError(payload.failureReason) : copy.statusFailed);
        return;
      }

      if (payload.transport === "mock") {
        await new Promise((resolve) => setTimeout(resolve, 900));
        setTasks((prev) => prev.map((task) => (task.id === payload.taskId ? { ...task, status: "Running" } : task)));
        if (!unmountedRef.current) setStatusMessage(copy.statusRunning);
        await new Promise((resolve) => setTimeout(resolve, 1200));
        const res = await fetch(`/api/generate/status?taskId=${encodeURIComponent(payload.taskId)}&mockStatus=completed`, {
          headers: { Authorization: `Bearer ${liveToken}` }
        });
        const statusPayload = (await res.json().catch(() => null)) as { balance?: number | null } | null;
        if (typeof statusPayload?.balance === "number") {
          setCreditBalance(statusPayload.balance);
          cacheCreditBalance(statusPayload.balance);
        }
        setTasks((prev) => prev.map((task) => (task.id === payload.taskId ? { ...task, status: "Completed" } : task)));
        if (!unmountedRef.current) setStatusMessage(copy.statusCompleted);
        return;
      }

      const maxAttempts = frontendPollAttempts("video", SEED_AUDIO_TRANSLATION_PROVIDER);
      for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 1800));
        const statusRes = await fetch(
          `/api/generate/status?taskId=${encodeURIComponent(payload.taskId)}&statusUrl=${encodeURIComponent(payload.statusUrl || "")}&responseUrl=${encodeURIComponent(payload.responseUrl || "")}`,
          { headers: { Authorization: `Bearer ${liveToken}` } }
        );
        if (!statusRes.ok) continue;
        const statusPayload = (await statusRes.json().catch(() => null)) as {
          status?: string;
          result?: unknown;
          failureReason?: string | null;
          balance?: number | null;
        } | null;
        if (!statusPayload) continue;
        if (typeof statusPayload.balance === "number") {
          setCreditBalance(statusPayload.balance);
          cacheCreditBalance(statusPayload.balance);
        }

        const nextStatus = String(statusPayload.status || "").toUpperCase();
        if (nextStatus === "IN_PROGRESS" || nextStatus === "RUNNING") {
          setTasks((prev) => prev.map((task) => (task.id === payload.taskId ? { ...task, status: "Running" } : task)));
          if (!unmountedRef.current) setStatusMessage(copy.statusRunning);
          continue;
        }

        if (nextStatus === "COMPLETED") {
          const mediaUrl = pickMediaUrl(statusPayload.result);
          const outputs = extractSeedAudioOutputs(statusPayload.result, mediaUrl);
          setTasks((prev) =>
            prev.map((task) =>
              task.id === payload.taskId
                ? { ...task, status: "Completed", mediaUrl: outputs.videoUrl || mediaUrl, translationOutputs: outputs }
                : task
            )
          );
          if (!unmountedRef.current) {
            setHydratedOutputs((prev) => ({ ...prev, [payload.taskId]: outputs }));
            setStatusMessage(copy.statusCompleted);
          }
          return;
        }

        if (nextStatus === "FAILED" || nextStatus === "ERROR" || nextStatus === "CANCELED") {
          const reason = statusPayload.failureReason || copy.statusFailed;
          setTasks((prev) =>
            prev.map((task) => (task.id === payload.taskId ? { ...task, status: "Failed", failureReason: reason } : task))
          );
          if (!unmountedRef.current) {
            setErrorMessage(localizeStudioError(reason));
            setStatusMessage("");
          }
          return;
        }
      }
    } catch (error) {
      if (idempotencyStorageKey) clearPersistentIdempotency(idempotencyStorageKey);
      if (!unmountedRef.current) {
        setErrorMessage(error instanceof Error ? error.message : st("studio.status.requestFailed"));
        setStatusMessage("");
      }
    } finally {
      submitLockRef.current = false;
      if (!unmountedRef.current) setIsSubmitting(false);
    }
  }, [
    accessToken,
    cacheCreditBalance,
    copy,
    creditBalance,
    dialogueEnhancement,
    glossaries,
    localizeStudioError,
    outputFormat,
    refreshLiveAccessToken,
    sampleRate,
    scriptMode,
    selectedLanguageOption,
    setBillingGenerationContext,
    setBillingModalOpen,
    setCreditBalance,
    setTasks,
    sourceVideo,
    srtFile,
    st,
    targetLanguage,
    userId,
    verifyVideoOnServer
  ]);

  const busyGenerating = isSubmitting || activeTask?.status === "Queued" || activeTask?.status === "Running";

  return (
    <div className="df-apps-shell" data-video-translation-workbench>
      <div className="df-pet-topbar">
        <div className="df-pet-heading">
          <Link href="/studio?view=apps" className="df-pet-back">
            <StudioIcon name="chevron-left" className="h-4 w-4 rtl:rotate-180" />
            <span>{copy.backToApps}</span>
          </Link>
          <h2>{copy.title}</h2>
          <span className="df-apps-card-badge df-apps-card-badge--hot">{copy.badge}</span>
        </div>
        <Link href="/video/seed-audio-1-5" className="df-pet-back">
          <span>{copy.learnMore}</span>
          <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <div className="df-vt-layout">
        {/* Left Control Rail: 3 dead-simple steps */}
        <aside className="df-pet-rail df-vt-rail">
          {/* Step 1: Upload Video */}
          <div className="df-vt-block">
            <div className="df-vt-step-head">
              <strong>{copy.step1Label}</strong>
              <span>{copy.uploadSourceSpeechNote}</span>
            </div>

            <input
              ref={videoInputRef}
              type="file"
              accept="video/mp4,video/quicktime,.mp4,.mov,.m4v"
              className="hidden"
              onChange={(event) => {
                void handleVideoFile(event.target.files?.[0]);
                event.target.value = "";
              }}
            />

            {!sourceVideo ? (
              <div
                role="button"
                tabIndex={0}
                className="df-pet-dropzone df-vt-dropzone"
                data-dragging={dragging ? "true" : "false"}
                onClick={() => videoInputRef.current?.click()}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    videoInputRef.current?.click();
                  }
                }}
                onDragOver={(event) => {
                  event.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(event) => {
                  event.preventDefault();
                  setDragging(false);
                  void handleVideoFile(event.dataTransfer.files?.[0]);
                }}
              >
                <span className="df-pet-dropzone-icon" aria-hidden="true">
                  <StudioIcon name="video" className="h-5 w-5" />
                </span>
                <strong>{copy.uploadTitle}</strong>
                <span>{copy.uploadHint}</span>
              </div>
            ) : (
              <div className="df-vt-file-card">
                <div className="df-vt-file-top">
                  <video src={sourceVideo.previewUrl} muted playsInline className="df-vt-file-thumb" />
                  <div className="df-pet-uploaded-meta">
                    <strong title={sourceVideo.name}>{sourceVideo.name}</strong>
                    <div className="df-vt-file-meta-row">
                      {effectiveDuration !== null ? <span>{formatDurationClock(effectiveDuration)}</span> : null}
                      {sourceVideo.verifiedSource ? (
                        <span>{Math.round(sourceVideo.verifiedSource.fps)} fps</span>
                      ) : null}
                      {sourceVideo.inspecting ? (
                        <span className="df-vt-status-pill">{copy.uploadChecking}</span>
                      ) : sourceVideo.verifiedSource ? (
                        <span className="df-vt-status-pill df-vt-status-pill--ok">{copy.uploadVerified}</span>
                      ) : !accessToken ? (
                        <span className="df-vt-status-pill">{copy.uploadSignInToVerify}</span>
                      ) : null}
                    </div>
                    <div className="df-pet-uploaded-actions">
                      <button type="button" className="df-pet-mini-btn" onClick={() => videoInputRef.current?.click()}>
                        {copy.uploadChange}
                      </button>
                      <button
                        type="button"
                        className="df-pet-mini-btn"
                        onClick={() => {
                          uploadSeqRef.current += 1;
                          if (previewUrlRef.current) {
                            URL.revokeObjectURL(previewUrlRef.current);
                            previewUrlRef.current = null;
                          }
                          setSourceVideo(null);
                          setErrorMessage("");
                        }}
                      >
                        {copy.uploadRemove}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Step 2: Choose Target Language */}
          <div className="df-vt-block">
            <div className="df-vt-step-head">
              <strong>{copy.step2Label}</strong>
              <span>{copy.popularLanguagesLabel}</span>
            </div>

            <div className="df-vt-lang-chips" role="group" aria-label={copy.popularLanguagesLabel}>
              {popularLanguages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  className="df-vt-lang-chip"
                  aria-pressed={targetLanguage === lang.code}
                  onClick={() => setTargetLanguage(lang.code)}
                >
                  <span aria-hidden="true">{lang.flag}</span>
                  <span>{lang.nativeLabel}</span>
                </button>
              ))}
            </div>

            <label className="df-vt-select-wrap">
              <span>{copy.allLanguagesLabel}</span>
              <select
                value={targetLanguage}
                onChange={(event) => setTargetLanguage(event.target.value as SeedAudioTargetLanguage)}
                className="df-vt-select"
                aria-label={copy.allLanguagesLabel}
              >
                {SEED_AUDIO_TARGET_LANGUAGE_OPTIONS.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flag} {lang.label} · {lang.nativeLabel}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Optional Advanced Settings (Collapsed by default so beginners see zero clutter) */}
          <details className="df-pet-prompt-details df-vt-advanced">
            <summary>
              <span>{copy.advancedToggle}</span>
              <span className="df-vt-advanced-hint">{copy.advancedHint}</span>
            </summary>

            <div className="df-vt-advanced-body">
              {/* Dialogue Enhancement */}
              <div className="df-vt-adv-section">
                <span className="df-vt-adv-label">{copy.dialogueLabel}</span>
                <p className="df-vt-adv-help">{copy.dialogueHint}</p>
                <div className="df-vt-seg" role="group" aria-label={copy.dialogueLabel}>
                  {SEED_AUDIO_DIALOGUE_ENHANCEMENTS.map((level) => (
                    <button
                      key={level}
                      type="button"
                      aria-pressed={dialogueEnhancement === level}
                      onClick={() => setDialogueEnhancement(level)}
                    >
                      {copy.dialogueOptions[level]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Glossary vs Custom SRT (mutually exclusive by design!) */}
              <div className="df-vt-adv-section">
                <span className="df-vt-adv-label">{copy.scriptModeLabel}</span>
                <div className="df-vt-seg" role="group" aria-label={copy.scriptModeLabel}>
                  {(
                    [
                      ["auto", copy.scriptModeAuto],
                      ["glossary", copy.scriptModeGlossary],
                      ["srt", copy.scriptModeSrt]
                    ] as const
                  ).map(([modeKey, label]) => (
                    <button
                      key={modeKey}
                      type="button"
                      aria-pressed={scriptMode === modeKey}
                      onClick={() => setScriptMode(modeKey)}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {scriptMode === "glossary" ? (
                  <div className="df-vt-glossary-box">
                    <p className="df-vt-adv-help">{copy.glossaryHint}</p>
                    {glossaries.map((row, idx) => (
                      <div key={idx} className="df-vt-glossary-row">
                        <input
                          type="text"
                          value={row.source}
                          maxLength={120}
                          placeholder={copy.glossarySourcePlaceholder}
                          onChange={(event) =>
                            setGlossaries((prev) =>
                              prev.map((item, i) => (i === idx ? { ...item, source: event.target.value } : item))
                            )
                          }
                        />
                        <span aria-hidden="true">→</span>
                        <input
                          type="text"
                          value={row.target}
                          maxLength={120}
                          placeholder={copy.glossaryTargetPlaceholder}
                          onChange={(event) =>
                            setGlossaries((prev) =>
                              prev.map((item, i) => (i === idx ? { ...item, target: event.target.value } : item))
                            )
                          }
                        />
                        {glossaries.length > 1 ? (
                          <button
                            type="button"
                            className="df-pet-mini-btn"
                            aria-label={copy.glossaryRemove}
                            onClick={() => setGlossaries((prev) => prev.filter((_, i) => i !== idx))}
                          >
                            ×
                          </button>
                        ) : null}
                      </div>
                    ))}
                    {glossaries.length < SEED_AUDIO_MAX_GLOSSARIES ? (
                      <button
                        type="button"
                        className="df-pet-mini-btn"
                        onClick={() => setGlossaries((prev) => [...prev, { source: "", target: "" }])}
                      >
                        {copy.glossaryAdd}
                      </button>
                    ) : null}
                  </div>
                ) : null}

                {scriptMode === "srt" ? (
                  <div className="df-vt-srt-box">
                    <p className="df-vt-adv-help">{copy.srtHint}</p>
                    <input
                      ref={srtInputRef}
                      type="file"
                      accept=".srt,text/plain"
                      className="hidden"
                      onChange={(event) => {
                        void handleSrtFile(event.target.files?.[0]);
                        event.target.value = "";
                      }}
                    />
                    {!srtFile ? (
                      <button type="button" className="df-pet-mini-btn" onClick={() => srtInputRef.current?.click()}>
                        {copy.srtUploadBtn}
                      </button>
                    ) : (
                      <div className="df-vt-srt-chip">
                        <span>
                          {srtFile.name} · {copy.srtReady} ({srtFile.cueCount})
                        </span>
                        <div>
                          <button type="button" className="df-pet-mini-btn" onClick={() => srtInputRef.current?.click()}>
                            {copy.srtChangeBtn}
                          </button>
                          <button type="button" className="df-pet-mini-btn" onClick={() => setSrtFile(null)}>
                            {copy.srtRemoveBtn}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : null}
              </div>

              {/* Audio Export Format + Sample Rate */}
              <div className="df-vt-adv-row">
                <label className="df-vt-select-wrap">
                  <span>{copy.audioFormatLabel}</span>
                  <select
                    value={outputFormat}
                    onChange={(event) => handleFormatChange(event.target.value as SeedAudioOutputFormat)}
                    className="df-vt-select"
                  >
                    {SEED_AUDIO_OUTPUT_FORMATS.map((fmt) => (
                      <option key={fmt} value={fmt}>
                        {fmt.toUpperCase()}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="df-vt-select-wrap">
                  <span>{copy.sampleRateLabel}</span>
                  <select
                    value={outputFormat === "ogg_opus" ? 48000 : sampleRate}
                    disabled={outputFormat === "ogg_opus"}
                    onChange={(event) => setSampleRate(Number(event.target.value) as SeedAudioSampleRate)}
                    className="df-vt-select"
                  >
                    {SEED_AUDIO_SAMPLE_RATES.map((rate) => (
                      <option key={rate} value={rate}>
                        {(rate / 1000).toFixed(rate % 1000 === 0 ? 0 : 1)} kHz
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              {outputFormat === "ogg_opus" ? <p className="df-vt-adv-help">{copy.oggOpusNote}</p> : null}
            </div>
          </details>

          {/* Step 3: Primary CTA */}
          <button
            type="button"
            data-video-translation-submit
            disabled={isSubmitting || Boolean(sourceVideo?.inspecting)}
            className="df-pet-generate-btn"
            onClick={() => void handleSubmit()}
          >
            <span>{isSubmitting ? copy.submittingButton : copy.submitButton}</span>
            {quote ? (
              <span className="df-pet-credit-chip">
                {quote.credits} {copy.creditsUnit}
              </span>
            ) : null}
          </button>

          <p className="df-vt-price-note">{copy.priceBasisNote}</p>

          {errorMessage ? (
            <div className="df-pet-alert df-pet-alert--error" role="alert">
              {errorMessage}
            </div>
          ) : null}
          {statusMessage && !errorMessage ? <div className="df-pet-alert df-pet-alert--ok">{statusMessage}</div> : null}
        </aside>

        {/* Right Stage: Preview, Results + Multi-track Downloads, History */}
        <section className="df-pet-gallery-area">
          <div className="df-pet-gallery-bar">
            <div className="df-pet-view-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={rightTab === "workspace"}
                onClick={() => setRightTab("workspace")}
              >
                {copy.tabWorkspace}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={rightTab === "history"}
                onClick={() => setRightTab("history")}
              >
                <span>{copy.tabHistory}</span>
                {translationTasks.length > 0 ? <span className="df-pet-tab-badge">{translationTasks.length}</span> : null}
              </button>
            </div>
          </div>

          {rightTab === "workspace" ? (
            <div className="df-vt-stage">
              {activeTask && activeTask.status === "Completed" && activeOutputs?.videoUrl ? (
                <div className="df-vt-result-card">
                  <div className="df-vt-result-bar">
                    <div>
                      <strong>{activeTask.title || copy.title}</strong>
                      <span>{copy.statusCompleted}</span>
                    </div>
                    {sourceVideo?.previewUrl ? (
                      <div className="df-vt-compare-toggle" role="group">
                        <button
                          type="button"
                          aria-pressed={compareView === "dubbed"}
                          onClick={() => setCompareView("dubbed")}
                        >
                          {copy.compareDubbed}
                        </button>
                        <button
                          type="button"
                          aria-pressed={compareView === "original"}
                          onClick={() => setCompareView("original")}
                        >
                          {copy.compareOriginal}
                        </button>
                      </div>
                    ) : null}
                  </div>

                  <div className="df-vt-player-frame">
                    <video
                      key={compareView === "original" && sourceVideo?.previewUrl ? sourceVideo.previewUrl : activeOutputs.videoUrl}
                      src={compareView === "original" && sourceVideo?.previewUrl ? sourceVideo.previewUrl : activeOutputs.videoUrl}
                      controls
                      playsInline
                      className="df-vt-player"
                    />
                  </div>

                  <div className="df-vt-deliverables">
                    <div className="df-vt-deliverables-head">
                      <strong>{copy.deliverablesTitle}</strong>
                      {loadingDetailId === activeTask.id ? <span>{copy.loadingOutputs}</span> : null}
                    </div>
                    <div className="df-vt-download-grid">
                      <a
                        href={activeOutputs.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        className="df-vt-download-btn df-vt-download-btn--primary"
                      >
                        <StudioIcon name="video" className="h-4 w-4" />
                        <span>{copy.downloadVideo}</span>
                      </a>
                      {activeOutputs.audioUrl ? (
                        <a
                          href={activeOutputs.audioUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          download
                          className="df-vt-download-btn"
                        >
                          <StudioIcon name="audio" className="h-4 w-4" />
                          <span>{copy.downloadAudio}</span>
                        </a>
                      ) : null}
                      {activeOutputs.subtitlesUrl ? (
                        <a
                          href={activeOutputs.subtitlesUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          download
                          className="df-vt-download-btn"
                        >
                          <span>💬 {copy.downloadTargetSrt}</span>
                        </a>
                      ) : null}
                      {activeOutputs.sourceSubtitlesUrl ? (
                        <a
                          href={activeOutputs.sourceSubtitlesUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          download
                          className="df-vt-download-btn"
                        >
                          <span>📝 {copy.downloadSourceSrt}</span>
                        </a>
                      ) : null}
                    </div>
                  </div>

                  <div className="df-vt-result-footer">
                    {sourceVideo ? (
                      <button
                        type="button"
                        className="df-pet-mini-btn"
                        onClick={() => {
                          setActiveTaskId(null);
                          setStatusMessage("");
                        }}
                      >
                        {copy.translateAnother}
                      </button>
                    ) : null}
                    <Link href={studioProjectHref(activeTask.id)} className="df-pet-mini-btn">
                      {copy.openInProjects} ↗
                    </Link>
                  </div>
                </div>
              ) : busyGenerating ? (
                <div className="df-vt-progress-card">
                  <div className="df-vt-spinner" aria-hidden="true" />
                  <h3>{activeTask?.status === "Running" ? copy.statusRunning : copy.statusQueued}</h3>
                  <p>
                    {selectedLanguageOption
                      ? `${selectedLanguageOption.flag} ${selectedLanguageOption.label} (${selectedLanguageOption.nativeLabel})`
                      : targetLanguage}
                  </p>
                  {sourceVideo?.previewUrl ? (
                    <video src={sourceVideo.previewUrl} muted playsInline controls className="df-vt-player df-vt-player--dim" />
                  ) : null}
                </div>
              ) : sourceVideo?.previewUrl ? (
                <div className="df-vt-result-card">
                  <div className="df-vt-result-bar">
                    <div>
                      <strong>{copy.originalPreviewLabel}</strong>
                      <span>
                        {sourceVideo.name}
                        {effectiveDuration !== null ? ` · ${formatDurationClock(effectiveDuration)}` : ""}
                      </span>
                    </div>
                    {selectedLanguageOption ? (
                      <span className="df-apps-card-badge df-apps-card-badge--hot">
                        → {selectedLanguageOption.flag} {selectedLanguageOption.nativeLabel}
                      </span>
                    ) : null}
                  </div>
                  <div className="df-vt-player-frame">
                    <video src={sourceVideo.previewUrl} controls playsInline className="df-vt-player" />
                  </div>
                </div>
              ) : (
                <div className="df-vt-empty-stage">
                  <h3>{copy.howItWorksTitle}</h3>
                  <p>{copy.howItWorksSubtitle}</p>

                  <div className="df-vt-steps-grid">
                    <article className="df-vt-step-card">
                      <strong>{copy.howStep1Title}</strong>
                      <p>{copy.howStep1Desc}</p>
                    </article>
                    <article className="df-vt-step-card">
                      <strong>{copy.howStep2Title}</strong>
                      <p>{copy.howStep2Desc}</p>
                    </article>
                    <article className="df-vt-step-card">
                      <strong>{copy.howStep3Title}</strong>
                      <p>{copy.howStep3Desc}</p>
                    </article>
                  </div>

                  <div className="df-vt-all-langs" aria-label={copy.allLanguagesLabel}>
                    {SEED_AUDIO_TARGET_LANGUAGE_OPTIONS.map((lang) => (
                      <button
                        key={lang.code}
                        type="button"
                        className="df-vt-lang-badge"
                        data-active={targetLanguage === lang.code ? "true" : "false"}
                        onClick={() => setTargetLanguage(lang.code)}
                      >
                        <span aria-hidden="true">{lang.flag}</span> {lang.nativeLabel}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : translationTasks.length === 0 ? (
            <div className="df-vt-empty-stage">
              <h3>{copy.emptyHistoryTitle}</h3>
              <p>{copy.emptyHistoryHint}</p>
            </div>
          ) : (
            <div className="df-vt-history-grid">
              {translationTasks.map((task) => {
                const langCode = taskTargetLanguage(task);
                const lang = seedAudioLanguageByCode(langCode);
                return (
                  <button
                    key={task.id}
                    type="button"
                    className="df-vt-history-card"
                    data-active={activeTaskId === task.id ? "true" : "false"}
                    onClick={() => {
                      setActiveTaskId(task.id);
                      setRightTab("workspace");
                      setCompareView("dubbed");
                    }}
                  >
                    <div className="df-vt-history-top">
                      <strong>{task.title || copy.title}</strong>
                      <span className="df-apps-card-badge">{task.status}</span>
                    </div>
                    <p>
                      {lang ? `${lang.flag} ${lang.label}` : task.prompt || copy.title} · {task.cost} {copy.creditsUnit}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
