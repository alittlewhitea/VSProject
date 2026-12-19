"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Locale } from "../../i18n/routing";
import { trackEvent } from "../../lib/analytics";
import { requestSignIn } from "../../lib/auth-navigation";
import { HAPPY_WAN_PROVIDER, isHappyWanPromotion } from "../../lib/happy-wan";
import { ModelPicker, type ModelPickerOption } from "./model-picker";
import { StudioIcon } from "./studio-navigation";
import { StudioSelectField } from "./studio-primitives";
import Link from "./studio-link";
import {
  PET_APP_DEFAULT_PROVIDER,
  PET_APP_ID,
  PET_APP_PROVIDER_IDS,
  PET_AUDIO_VIBES,
  PET_SCENE_SWAP_OUTPUT_FORMAT,
  PET_SCENE_SWAP_PROVIDER,
  PET_SCENE_SWAP_RATIO,
  PET_SCENE_SWAP_THINKING_LEVEL,
  PET_SING_DANCE_TEMPLATES,
  VIDEO_TRANSLATION_APP_ID,
  buildPetSceneSwapPrompt,
  buildPetVideoAnimationPrompt,
  estimatePetAppCredits,
  estimatePetSceneSwapCredits,
  estimatePetVideoCredits,
  normalizePetAppDuration,
  normalizePetAppResolution,
  petAppDurationsForProvider,
  petAppProviderLabel,
  petAppRatioForProvider,
  petAppResolutionsForProvider,
  petAppTemplateById,
  type PetAppProviderId,
  type PetAudioVibeId,
  type PetSingDanceTemplate,
  type PetTemplateCategory
} from "./studio-apps-catalog";
import { videoModelDefaultDuration } from "./video-models";
import { VideoTranslationWorkbench } from "./video-translation-workbench";
import { studioAppsCopy } from "./studio-apps-i18n";
import { studioOnboardingCopy } from "./studio-onboarding-i18n";
import {
  clearPersistentIdempotency,
  createIdempotencyFingerprint,
  getPersistentIdempotency,
  pickImageOutputUrls,
  pickMediaUrl,
  type TaskItem
} from "./studio-storage";
import {
  PROVIDER_META,
  frontendPollAttempts,
  modelPickerBadge,
  modelPickerGroup,
  modelPickerSpeedKey,
  studioProjectHref
} from "./studio-workspace-config";
import { uploadStudioDataUrl, uploadStudioMedia } from "./upload-studio-media";
import type { StudioController } from "./use-studio-controller";

const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_IMAGE_BYTES = 30 * 1024 * 1024;

type PetAudioControlCopy = {
  title: string;
  lyricsLabel: string;
  lyricsPlaceholder: string;
  vibes: Record<PetAudioVibeId, string>;
};

const PET_AUDIO_CONTROL_COPY: Record<Locale, PetAudioControlCopy> = {
  en: {
    title: "Music & sound mix",
    lyricsLabel: "Custom lyrics (optional)",
    lyricsPlaceholder: "Short catchy lyric line to sing...",
    vibes: {
      template: "Template mix",
      "club-bass": "Club bass",
      "studio-pop": "Studio pop",
      "live-stage": "Live arena",
      "acoustic-warm": "Warm acoustic"
    }
  },
  "zh-CN": {
    title: "配乐与混音氛围",
    lyricsLabel: "自定义歌词（可选）",
    lyricsPlaceholder: "输入一小句想让宠物唱的歌词...",
    vibes: {
      template: "模板原配",
      "club-bass": "电音重低音",
      "studio-pop": "棚录流行",
      "live-stage": "Live 演唱会",
      "acoustic-warm": "温暖原声"
    }
  },
  "zh-TW": {
    title: "配樂與混音氛圍",
    lyricsLabel: "自訂歌詞（可選）",
    lyricsPlaceholder: "輸入一小句想讓寵物唱的歌詞...",
    vibes: {
      template: "模板原配",
      "club-bass": "電音重低音",
      "studio-pop": "錄音室流行",
      "live-stage": "Live 演唱會",
      "acoustic-warm": "溫暖原聲"
    }
  },
  "pt-BR": {
    title: "Mix de música e som",
    lyricsLabel: "Letra personalizada (opcional)",
    lyricsPlaceholder: "Frase curta e animada para cantar...",
    vibes: {
      template: "Mix do modelo",
      "club-bass": "Grave de pista",
      "studio-pop": "Pop de estúdio",
      "live-stage": "Show ao vivo",
      "acoustic-warm": "Acústico quente"
    }
  },
  ru: {
    title: "Музыка и микс",
    lyricsLabel: "Свой текст песни (необязательно)",
    lyricsPlaceholder: "Короткая строчка для пения...",
    vibes: {
      template: "Микс шаблона",
      "club-bass": "Клубный бас",
      "studio-pop": "Студийный поп",
      "live-stage": "Живая арена",
      "acoustic-warm": "Тёплая акустика"
    }
  },
  vi: {
    title: "Nhạc nền & phối âm",
    lyricsLabel: "Lời bài hát tùy chỉnh (tùy chọn)",
    lyricsPlaceholder: "Câu hát ngắn dễ thương để thú cưng hát...",
    vibes: {
      template: "Theo mẫu",
      "club-bass": "Bass sôi động",
      "studio-pop": "Pop phòng thu",
      "live-stage": "Sân khấu live",
      "acoustic-warm": "Acoustic ấm áp"
    }
  },
  de: {
    title: "Musik & Sound-Mix",
    lyricsLabel: "Eigener Liedtext (optional)",
    lyricsPlaceholder: "Kurze eingängige Textzeile zum Singen...",
    vibes: {
      template: "Vorlagen-Mix",
      "club-bass": "Club-Bass",
      "studio-pop": "Studio-Pop",
      "live-stage": "Live-Bühne",
      "acoustic-warm": "Warme Akustik"
    }
  },
  fr: {
    title: "Musique et mixage",
    lyricsLabel: "Paroles personnalisées (facultatif)",
    lyricsPlaceholder: "Courte phrase entraînante à chanter...",
    vibes: {
      template: "Mix du modèle",
      "club-bass": "Basses club",
      "studio-pop": "Pop studio",
      "live-stage": "Scène live",
      "acoustic-warm": "Acoustique doux"
    }
  },
  ja: {
    title: "BGM・サウンドミックス",
    lyricsLabel: "カスタム歌詞（任意）",
    lyricsPlaceholder: "ペットに歌わせたい短いフレーズ...",
    vibes: {
      template: "テンプレート標準",
      "club-bass": "クラブ重低音",
      "studio-pop": "スタジオポップ",
      "live-stage": "ライブ会場",
      "acoustic-warm": "温かなアコースティック"
    }
  },
  th: {
    title: "ดนตรีและมิกซ์เสียง",
    lyricsLabel: "เนื้อเพลงกำหนดเอง (ไม่บังคับ)",
    lyricsPlaceholder: "ท่อนเพลงสั้นๆ ที่อยากให้สัตว์เลี้ยงร้อง...",
    vibes: {
      template: "มิกซ์ตามเทมเพลต",
      "club-bass": "เบสแน่นสไตล์คลับ",
      "studio-pop": "ป๊อปสตูดิโอ",
      "live-stage": "คอนเสิร์ตสด",
      "acoustic-warm": "อะคูสติกอบอุ่น"
    }
  },
  nl: {
    title: "Muziek & geluidsmix",
    lyricsLabel: "Eigen songtekst (optioneel)",
    lyricsPlaceholder: "Korte aanstekelijke zangregel...",
    vibes: {
      template: "Sjabloonmix",
      "club-bass": "Club-bas",
      "studio-pop": "Studiopop",
      "live-stage": "Live-podium",
      "acoustic-warm": "Warm akoestisch"
    }
  },
  he: {
    title: "מוזיקה ומיקס סאונד",
    lyricsLabel: "מילות שיר מותאמות (אופציונלי)",
    lyricsPlaceholder: "שורת פזמון קצרה לשירה...",
    vibes: {
      template: "מיקס התבנית",
      "club-bass": "בס מועדון",
      "studio-pop": "פופ אולפני",
      "live-stage": "הופעה חיה",
      "acoustic-warm": "אקוסטי חמים"
    }
  },
  ko: {
    title: "배경음악 & 사운드 믹스",
    lyricsLabel: "직접 입력 가사 (선택)",
    lyricsPlaceholder: "반려동물이 부를 짧은 가사 한 줄...",
    vibes: {
      template: "템플릿 기본",
      "club-bass": "클럽 베이스",
      "studio-pop": "스튜디오 팝",
      "live-stage": "라이브 공연장",
      "acoustic-warm": "따뜻한 어쿠스틱"
    }
  },
  es: {
    title: "Música y mezcla de sonido",
    lyricsLabel: "Letra personalizada (opcional)",
    lyricsPlaceholder: "Frase corta y pegadiza para cantar...",
    vibes: {
      template: "Mezcla base",
      "club-bass": "Bajos de club",
      "studio-pop": "Pop de estudio",
      "live-stage": "Concierto en vivo",
      "acoustic-warm": "Acústico cálido"
    }
  },
  it: {
    title: "Musica e mix audio",
    lyricsLabel: "Testo personalizzato (opzionale)",
    lyricsPlaceholder: "Breve frase orecchiabile da cantare...",
    vibes: {
      template: "Mix modello",
      "club-bass": "Bassi da club",
      "studio-pop": "Pop da studio",
      "live-stage": "Palco live",
      "acoustic-warm": "Acustico caldo"
    }
  },
  ar: {
    title: "الموسيقى ومزج الصوت",
    lyricsLabel: "كلمات أغنية مخصصة (اختياري)",
    lyricsPlaceholder: "عبارة غنائية قصيرة ومبهجة...",
    vibes: {
      template: "مزيج القالب",
      "club-bass": "باس قوي",
      "studio-pop": "بوب استوديو",
      "live-stage": "مسرح مباشر",
      "acoustic-warm": "أكوستيك دافئ"
    }
  }
};

function petAudioControlCopy(locale: Locale): PetAudioControlCopy {
  return PET_AUDIO_CONTROL_COPY[locale] || PET_AUDIO_CONTROL_COPY.en;
}

function isPetAppTask(task: TaskItem) {
  return task.type === "Video" && task.settings?.studioApp === PET_APP_ID;
}

function ExpandIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 3h6v6" />
      <path d="M9 21H3v-6" />
      <path d="m21 3-7 7" />
      <path d="m3 21 7-7" />
    </svg>
  );
}

function StudioAppsHub({ model }: { model: StudioController }) {
  const copy = studioAppsCopy(model.studioI18n.locale);
  const { st } = model;
  const [hubFilter, setHubFilter] = useState<"all" | "video" | "audio">("all");
  const previewTiles = useMemo(
    () => [
      petAppTemplateById("tiktok-shuffle"),
      petAppTemplateById("disco-paw"),
      petAppTemplateById("pop-star-sing")
    ],
    []
  );

  const showPet = hubFilter === "all" || hubFilter === "video";
  const showTranslate = hubFilter === "all" || hubFilter === "video" || hubFilter === "audio";
  const showVoice = hubFilter === "all" || hubFilter === "audio";
  const showOutfit = hubFilter === "all" || hubFilter === "video";

  return (
    <div className="df-apps-shell" data-studio-apps-hub>
      <div className="df-apps-hub-header">
        <div className="df-apps-hub-heading">
          <h2>{copy.hubTitle}</h2>
          <p>{copy.hubSubtitle}</p>
        </div>
        <div className="df-apps-hub-tabs" role="group" aria-label={copy.hubTitle}>
          {(["all", "video", "audio"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              aria-pressed={hubFilter === tab}
              onClick={() => setHubFilter(tab)}
            >
              {tab === "all"
                ? st("studio.gallery.category.all")
                : tab === "video"
                  ? st("studio.templates.videos")
                  : copy.voiceAppBadge}
            </button>
          ))}
        </div>
      </div>

      <section className="df-apps-bento" aria-label={copy.hubTitle}>
        {showPet ? (
          <Link
            href="/studio?view=apps&app=pet-sing-dance"
            className="df-apps-bento-card df-apps-bento-card--hero"
            data-open-pet-app
          >
            <div className="df-apps-bento-cover df-apps-bento-cover--pet">
              <div className="df-apps-bento-collage">
                {previewTiles.map((tpl) => (
                  <div key={tpl.id} className="df-apps-collage-tile">
                    <img src={tpl.coverUrl} alt={copy.templates[tpl.id].title} loading="lazy" />
                  </div>
                ))}
              </div>
              <div className="df-apps-bento-cover-overlay">
                <span className="df-apps-card-badge df-apps-card-badge--hot">
                  <StudioIcon name="sparkles" className="h-3 w-3" />
                  <span>{copy.petAppBadge} · {copy.stageAudioBadge}</span>
                </span>
              </div>
            </div>
            <div className="df-apps-bento-body">
              <div className="df-apps-bento-text">
                <h3>{copy.petAppTitle}</h3>
                <p title={copy.petAppDescription}>{copy.petAppDescription}</p>
              </div>
              <span className="df-apps-bento-cta df-apps-bento-cta--primary">
                <span>{copy.hubOpenApp}</span>
                <StudioIcon name="chevron-right" className="h-4 w-4 rtl:rotate-180" />
              </span>
            </div>
          </Link>
        ) : null}

        {showTranslate ? (
          <Link
            href="/studio?view=apps&app=video-translation"
            className="df-apps-bento-card"
            data-open-video-translation-app
          >
            <div className="df-apps-bento-cover df-apps-bento-cover--translate" aria-hidden="true">
              <div className="df-apps-art-translate">
                <div className="df-apps-art-lang-flow">
                  <span className="df-apps-art-lang-pill df-apps-art-lang-pill--src">EN / ZH</span>
                  <span className="df-apps-art-arrow">→</span>
                  <span className="df-apps-art-lang-pill">日本語</span>
                  <span className="df-apps-art-lang-pill">ES</span>
                  <span className="df-apps-art-lang-pill">FR</span>
                  <span className="df-apps-art-lang-pill df-apps-art-lang-pill--more">+27</span>
                </div>
                <div className="df-apps-art-subbar">
                  <span className="df-apps-art-srt">SRT</span>
                  <span className="df-apps-art-track">
                    <i style={{ width: "74%" }} />
                  </span>
                  <span className="df-apps-art-time">00:42</span>
                </div>
              </div>
              <div className="df-apps-bento-cover-overlay">
                <span className="df-apps-card-badge df-apps-card-badge--hot">{copy.videoTranslateAppBadge}</span>
              </div>
            </div>
            <div className="df-apps-bento-body">
              <div className="df-apps-bento-text">
                <h3>{copy.videoTranslateAppTitle}</h3>
                <p title={copy.videoTranslateAppDescription}>{copy.videoTranslateAppDescription}</p>
              </div>
              <span className="df-apps-bento-cta">
                <span>{copy.hubOpenApp}</span>
                <StudioIcon name="chevron-right" className="h-4 w-4 rtl:rotate-180" />
              </span>
            </div>
          </Link>
        ) : null}

        {showVoice ? (
          <Link
            href="/studio?mode=audio&workflow=text-to-audio&provider=elevenlabs-tts"
            className="df-apps-bento-card"
            data-open-voice-app
          >
            <div className="df-apps-bento-cover df-apps-bento-cover--voice" aria-hidden="true">
              <div className="df-apps-art-wave">
                {[34, 62, 48, 88, 72, 96, 54, 82, 44, 90, 68, 52, 78, 40, 64, 36].map((height, idx) => (
                  <span key={idx} style={{ height: `${height}%` }} />
                ))}
              </div>
              <div className="df-apps-bento-cover-overlay">
                <span className="df-apps-card-badge df-apps-card-badge--teal">
                  <StudioIcon name="audio" className="h-3 w-3" />
                  <span>{copy.voiceAppBadge}</span>
                </span>
              </div>
            </div>
            <div className="df-apps-bento-body">
              <div className="df-apps-bento-text">
                <h3>{copy.voiceAppTitle}</h3>
                <p title={copy.voiceAppDescription}>{copy.voiceAppDescription}</p>
              </div>
              <span className="df-apps-bento-cta">
                <span>{copy.hubOpenApp}</span>
                <StudioIcon name="chevron-right" className="h-4 w-4 rtl:rotate-180" />
              </span>
            </div>
          </Link>
        ) : null}

        {showOutfit ? (
          <article className="df-apps-bento-card df-apps-bento-card--soon" aria-disabled="true">
            <div className="df-apps-bento-cover df-apps-bento-cover--soon" aria-hidden="true">
              <div className="df-apps-art-soon">
                <span className="df-apps-art-soon-icon">
                  <StudioIcon name="wand" className="h-6 w-6" />
                </span>
              </div>
              <div className="df-apps-bento-cover-overlay">
                <span className="df-apps-card-badge">{copy.hubComingSoon}</span>
              </div>
            </div>
            <div className="df-apps-bento-body">
              <div className="df-apps-bento-text">
                <h3>{copy.comingOutfitTitle}</h3>
                <p title={copy.comingOutfitDescription}>{copy.comingOutfitDescription}</p>
              </div>
            </div>
          </article>
        ) : null}
      </section>
    </div>
  );
}

function PetSingDanceWorkbench({ model }: { model: StudioController }) {
  const {
    accessToken,
    cacheCreditBalance,
    cloudMediaEnabled,
    creditBalance,
    localizeStudioError,
    pricingTime,
    refreshLiveAccessToken,
    setBillingGenerationContext,
    setBillingModalOpen,
    setCreditBalance,
    setPricingTime,
    setTasks,
    st,
    studioI18n,
    tasks,
    userId
  } = model;

  const copy = studioAppsCopy(studioI18n.locale);
  const audioCopy = petAudioControlCopy(studioI18n.locale);
  const onboardingCopy = studioOnboardingCopy(studioI18n.locale);
  const [petPhoto, setPetPhoto] = useState<{ dataUrl: string; name: string; file: File; uploadedUrl?: string } | null>(null);
  const [dragging, setDragging] = useState(false);
  const [rightTab, setRightTab] = useState<"templates" | "creations">("templates");
  const [category, setCategory] = useState<"all" | PetTemplateCategory>("all");
  const [templateId, setTemplateId] = useState<PetSingDanceTemplate["id"]>(PET_SING_DANCE_TEMPLATES[0].id);
  const [customPrompt, setCustomPrompt] = useState<string>(PET_SING_DANCE_TEMPLATES[0].prompt);
  const [audioVibe, setAudioVibe] = useState<PetAudioVibeId>("template");
  const [customLyrics, setCustomLyrics] = useState<string>(PET_SING_DANCE_TEMPLATES[0].defaultLyrics || "");
  const [previewTemplate, setPreviewTemplate] = useState<PetSingDanceTemplate | null>(null);
  const [provider, setProvider] = useState<PetAppProviderId>(PET_APP_DEFAULT_PROVIDER);
  const [duration, setDuration] = useState<string>(() => videoModelDefaultDuration(PET_APP_DEFAULT_PROVIDER));
  const [resolution, setResolution] = useState<string>("480p");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [pipelineStage, setPipelineStage] = useState<"idle" | "swapping" | "animating">("idle");
  const [swappedFrameCache, setSwappedFrameCache] = useState<Record<string, string>>({});
  const [swappedPreviewUrl, setSwappedPreviewUrl] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const railRef = useRef<HTMLElement | null>(null);
  const galleryRef = useRef<HTMLElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const uploadSeqRef = useRef(0);
  const unmountedRef = useRef(false);
  const submitLockRef = useRef(false);

  useEffect(() => {
    unmountedRef.current = false;
    return () => {
      unmountedRef.current = true;
      uploadSeqRef.current += 1;
    };
  }, []);

  const selectedTemplate = useMemo(() => petAppTemplateById(templateId), [templateId]);
  const visibleTemplates = useMemo(
    () => (category === "all" ? PET_SING_DANCE_TEMPLATES : PET_SING_DANCE_TEMPLATES.filter((item) => item.category === category)),
    [category]
  );

  const previewList = useMemo(
    () => (previewTemplate && visibleTemplates.some((item) => item.id === previewTemplate.id) ? visibleTemplates : PET_SING_DANCE_TEMPLATES),
    [previewTemplate, visibleTemplates]
  );
  const previewIndex = useMemo(
    () => (previewTemplate ? previewList.findIndex((item) => item.id === previewTemplate.id) : -1),
    [previewList, previewTemplate]
  );

  const stepPreview = useCallback(
    (delta: number) => {
      if (previewIndex < 0 || previewList.length <= 1) return;
      const next = (previewIndex + delta + previewList.length) % previewList.length;
      setPreviewTemplate(previewList[next]);
    },
    [previewIndex, previewList]
  );

  useEffect(() => {
    if (!previewTemplate) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPreviewTemplate(null);
      else if (event.key === "ArrowLeft") stepPreview(-1);
      else if (event.key === "ArrowRight") stepPreview(1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [previewTemplate, stepPreview]);

  const handleOpenTemplatePicker = useCallback(() => {
    setRightTab("templates");
    requestAnimationFrame(() => {
      galleryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  const durationOptions = useMemo(() => petAppDurationsForProvider(provider), [provider]);
  const resolutionOptions = useMemo(() => petAppResolutionsForProvider(provider), [provider]);
  const resolvedDuration = useMemo(() => normalizePetAppDuration(provider, duration), [provider, duration]);
  const resolvedResolution = useMemo(() => normalizePetAppResolution(provider, resolution), [provider, resolution]);
  const ratio = useMemo(() => petAppRatioForProvider(provider), [provider]);

  const swapCacheKey = petPhoto ? `${petPhoto.dataUrl}::${selectedTemplate.id}` : null;
  const cachedSwappedFrameUrl = swapCacheKey ? swappedFrameCache[swapCacheKey] || null : null;

  const sceneSwapCredits = useMemo(
    () => (cachedSwappedFrameUrl ? 0 : estimatePetSceneSwapCredits(selectedTemplate, pricingTime)),
    [cachedSwappedFrameUrl, selectedTemplate, pricingTime]
  );

  const videoCredits = useMemo(
    () =>
      estimatePetVideoCredits({
        provider,
        duration: resolvedDuration,
        resolution: resolvedResolution,
        pricingTime
      }),
    [provider, resolvedDuration, resolvedResolution, pricingTime]
  );

  const estimatedCredits = sceneSwapCredits + videoCredits;

  const petModelPickerOptions = useMemo<ModelPickerOption[]>(
    () =>
      PET_APP_PROVIDER_IDS.map((pid) => {
        const meta = PROVIDER_META[pid] || {
          label: petAppProviderLabel(pid),
          shortLabel: petAppProviderLabel(pid),
          speed: "Fast",
          quality: "Native audio",
          bestFor: ""
        };
        const optionDuration = normalizePetAppDuration(pid, resolvedDuration);
        const optionResolution = normalizePetAppResolution(pid, resolvedResolution);
        const optionCredits =
          pid === provider
            ? estimatedCredits
            : estimatePetAppCredits({
                provider: pid,
                duration: optionDuration,
                resolution: optionResolution,
                pricingTime,
                template: selectedTemplate,
                includeSceneSwap: !cachedSwappedFrameUrl
              });
        const badgeKey = modelPickerBadge("video", pid, PET_APP_DEFAULT_PROVIDER);
        const speedKey = modelPickerSpeedKey(meta.speed);
        const promoBadge =
          pid === HAPPY_WAN_PROVIDER && isHappyWanPromotion(pricingTime) ? st("studio.happyWan.promotion") : undefined;
        return {
          value: pid,
          label: meta.label,
          description: meta.bestFor,
          speed: speedKey ? st(speedKey) : meta.speed,
          quality: meta.quality,
          duration: optionDuration,
          credits: optionCredits,
          badge: promoBadge ?? (badgeKey ? st(badgeKey) : undefined),
          group: st(modelPickerGroup("video", "image-to-video", pid, PET_APP_DEFAULT_PROVIDER)),
          capabilities: ["audio"]
        };
      }),
    [cachedSwappedFrameUrl, estimatedCredits, pricingTime, provider, resolvedDuration, resolvedResolution, selectedTemplate, st]
  );

  const recentPetTasks = useMemo(() => tasks.filter(isPetAppTask).slice(0, 12), [tasks]);
  const runningPetCount = useMemo(
    () => recentPetTasks.filter((task) => task.status === "Queued" || task.status === "Running").length,
    [recentPetTasks]
  );
  const activeTask = useMemo(() => {
    if (activeTaskId) return tasks.find((task) => task.id === activeTaskId) || null;
    return recentPetTasks[0] || null;
  }, [activeTaskId, recentPetTasks, tasks]);

  const handleSelectProvider = useCallback((nextProvider: PetAppProviderId) => {
    setProvider(nextProvider);
    setDuration((prev) => normalizePetAppDuration(nextProvider, prev));
    setResolution((prev) => normalizePetAppResolution(nextProvider, prev));
  }, []);

  const handleSelectTemplate = useCallback(
    (tpl: PetSingDanceTemplate, scrollToControls = false) => {
      setTemplateId(tpl.id);
      setCustomPrompt(tpl.prompt);
      setCustomLyrics(tpl.defaultLyrics || "");
      setDuration(normalizePetAppDuration(provider, tpl.recommendedDuration));
      setErrorMessage("");
      if (scrollToControls && typeof window !== "undefined" && window.innerWidth <= 1024) {
        requestAnimationFrame(() => {
          railRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    },
    [provider]
  );

  const readPetFile = useCallback(
    async (file?: File | null) => {
      if (!file) return;
      const seq = ++uploadSeqRef.current;
      setErrorMessage("");
      if (!ALLOWED_IMAGE_TYPES.has(file.type) || file.size > MAX_IMAGE_BYTES) {
        setErrorMessage(copy.uploadInvalid);
        return;
      }
      try {
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => (typeof reader.result === "string" ? resolve(reader.result) : reject(new Error("read")));
          reader.onerror = () => reject(reader.error || new Error("read"));
          reader.readAsDataURL(file);
        });
        if (seq === uploadSeqRef.current && !unmountedRef.current) {
          setPetPhoto({ dataUrl, name: file.name, file });
          setStatusMessage("");
        }
      } catch {
        if (seq === uploadSeqRef.current && !unmountedRef.current) {
          setErrorMessage(copy.uploadFailed);
        }
      }
    },
    [copy.uploadFailed, copy.uploadInvalid]
  );

  const handleGenerate = useCallback(async (overrideToken?: string, overrideUserId?: string) => {
    if (submitLockRef.current) return;
    setErrorMessage("");
    setStatusMessage("");

    if (!petPhoto) {
      setErrorMessage(copy.uploadRequired);
      return;
    }

    if (!overrideToken && typeof creditBalance === "number" && creditBalance < estimatedCredits) {
      setBillingGenerationContext({
        requiredCredits: estimatedCredits,
        balance: creditBalance,
        providerLabel: petAppProviderLabel(provider)
      });
      setBillingModalOpen(true);
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);
    let idempotencyStorageKey: string | null = null;

    try {
      const liveToken = overrideToken || (await refreshLiveAccessToken());
      const effectiveUserId = overrideUserId || userId;
      if (!liveToken) {
        trackEvent("generate_login_required", { mode: "video", provider, workflow: "image-to-video", studio_app: PET_APP_ID }, accessToken);
        submitLockRef.current = false;
        if (!unmountedRef.current) setIsSubmitting(false);
        requestSignIn({
          title: onboardingCopy.authPetTitle,
          subtitle: onboardingCopy.authPetSubtitle,
          highlightBadge: onboardingCopy.authBadge,
          onSuccess: (session) => {
            if (!unmountedRef.current && session.access_token) {
              void handleGenerate(session.access_token, session.user?.id);
            }
          }
        });
        return;
      }

      const uploadedUrl = petPhoto.uploadedUrl
        ? petPhoto.uploadedUrl
        : cloudMediaEnabled
          ? (await uploadStudioMedia(petPhoto.file, "image", liveToken)) ?? (await uploadStudioDataUrl(petPhoto.dataUrl, "image", liveToken))
          : petPhoto.dataUrl;
      if (uploadedUrl && uploadedUrl !== petPhoto.dataUrl && !unmountedRef.current) {
        setPetPhoto((current) => (current && current.dataUrl === petPhoto.dataUrl ? { ...current, uploadedUrl } : current));
      }

      // Step 1/2 (Option 2B): Composite user's pet into the exact template scene first frame
      let swappedFrameUrl = cachedSwappedFrameUrl;
      if (!swappedFrameUrl) {
        if (!unmountedRef.current) {
          setRightTab("creations");
          setActiveTaskId(null);
          setSwappedPreviewUrl(selectedTemplate.coverUrl);
          setPipelineStage("swapping");
          setStatusMessage(copy.stageSceneSwap);
        }

        const swapPrompt = buildPetSceneSwapPrompt(selectedTemplate);
        const swapPayload = {
          mode: "image" as const,
          imageWorkflow: "image-to-image" as const,
          provider: PET_SCENE_SWAP_PROVIDER,
          ratio: PET_SCENE_SWAP_RATIO,
          duration: "single",
          outputFormat: PET_SCENE_SWAP_OUTPUT_FORMAT,
          thinkingLevel: PET_SCENE_SWAP_THINKING_LEVEL,
          numImages: 1,
          prompt: swapPrompt,
          imageUrls: [selectedTemplate.coverUrl, uploadedUrl],
          expectedCredits: sceneSwapCredits
        };
        const swapFingerprint = createIdempotencyFingerprint({
          ...swapPayload,
          imageUrls: [selectedTemplate.coverUrl, petPhoto.dataUrl],
          studioApp: PET_APP_ID,
          stage: "scene-swap",
          templateId: selectedTemplate.id
        });
        const swapIdempotency = getPersistentIdempotency(effectiveUserId, swapFingerprint);
        idempotencyStorageKey = swapIdempotency.storageKey;

        const swapResponse = await fetch("/api/generate", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${liveToken}`
          },
          body: JSON.stringify({
            ...swapPayload,
            idempotencyKey: swapIdempotency.idempotencyKey
          })
        });

        if (!swapResponse.ok) {
          const errorPayload = (await swapResponse.json().catch(() => null)) as {
            error?: string;
            code?: string;
            pricingTime?: number;
            refundedCredits?: number;
            balance?: number | null;
          } | null;
          if (swapResponse.status < 500 || errorPayload?.code === "provider_not_submitted" || typeof errorPayload?.refundedCredits === "number") {
            clearPersistentIdempotency(idempotencyStorageKey);
            idempotencyStorageKey = null;
          }
          if (errorPayload?.code === "provider_not_submitted" && typeof errorPayload.balance === "number") {
            setCreditBalance(errorPayload.balance);
            cacheCreditBalance(errorPayload.balance);
          }
          if (errorPayload?.code === "video_price_changed" || errorPayload?.code === "generation_price_changed") {
            setPricingTime(errorPayload.pricingTime || Date.now());
          }
          throw new Error(localizeStudioError(errorPayload?.error || st("studio.status.requestFailed"), swapResponse.status));
        }

        const swapSubmitted = (await swapResponse.json()) as {
          taskId: string;
          status: "queued" | "running" | "completed" | "failed";
          transport: "real" | "mock";
          statusUrl?: string | null;
          responseUrl?: string | null;
          balance?: number;
          failureReason?: string | null;
        };

        clearPersistentIdempotency(idempotencyStorageKey);
        idempotencyStorageKey = null;

        if (typeof swapSubmitted.balance === "number") {
          setCreditBalance(swapSubmitted.balance);
          cacheCreditBalance(swapSubmitted.balance);
        }

        if (swapSubmitted.status === "failed") {
          throw new Error(swapSubmitted.failureReason ? localizeStudioError(swapSubmitted.failureReason) : copy.stageFailed);
        }

        if (swapSubmitted.transport === "mock") {
          await new Promise((resolve) => setTimeout(resolve, 600));
          swappedFrameUrl = selectedTemplate.coverUrl;
        } else {
          const maxSwapAttempts = frontendPollAttempts("image", PET_SCENE_SWAP_PROVIDER);
          let swapFailure: string | null = null;
          for (let attempt = 0; attempt < maxSwapAttempts; attempt += 1) {
            await new Promise((resolve) => setTimeout(resolve, 1500));
            const statusRes = await fetch(
              `/api/generate/status?taskId=${encodeURIComponent(swapSubmitted.taskId)}&statusUrl=${encodeURIComponent(swapSubmitted.statusUrl || "")}&responseUrl=${encodeURIComponent(swapSubmitted.responseUrl || "")}`,
              { headers: { Authorization: `Bearer ${liveToken}` } }
            );
            if (!statusRes.ok) continue;
            const statusPayload = (await statusRes.json()) as {
              status?: string;
              result?: unknown;
              balance?: number | null;
              failureReason?: string;
            };
            if (typeof statusPayload.balance === "number") {
              setCreditBalance(statusPayload.balance);
              cacheCreditBalance(statusPayload.balance);
            }
            const rawStatus = (statusPayload.status || "").toUpperCase();
            if (rawStatus === "COMPLETED") {
              swappedFrameUrl = pickImageOutputUrls(statusPayload.result)[0] || pickMediaUrl(statusPayload.result);
              break;
            }
            if (["FAILED", "CANCELED", "ERROR"].includes(rawStatus)) {
              swapFailure = statusPayload.failureReason || copy.stageFailed;
              break;
            }
          }
          if (swapFailure || !swappedFrameUrl) {
            throw new Error(swapFailure ? localizeStudioError(swapFailure) : copy.stageFailed);
          }
        }

        if (swapCacheKey && swappedFrameUrl && !unmountedRef.current) {
          setSwappedFrameCache((prev) => ({ ...prev, [swapCacheKey]: swappedFrameUrl! }));
        }
      }

      if (!unmountedRef.current) {
        setSwappedPreviewUrl(swappedFrameUrl);
        setPipelineStage("animating");
        setStatusMessage(copy.stageSceneReady);
      }

      // Step 2/2: Animate the composited pet-in-scene first frame into a singing/dancing video
      const videoPrompt = buildPetVideoAnimationPrompt(selectedTemplate, customPrompt, {
        audioVibe,
        customLyrics: selectedTemplate.category === "sing" ? customLyrics : undefined
      });
      const requestPayload = {
        mode: "video" as const,
        videoWorkflow: "image-to-video" as const,
        provider,
        ratio,
        duration: resolvedDuration,
        resolution: resolvedResolution,
        generateAudio: true,
        prompt: videoPrompt,
        imageUrls: [swappedFrameUrl],
        expectedCredits: videoCredits
      };

      const fingerprint = createIdempotencyFingerprint({
        ...requestPayload,
        studioApp: PET_APP_ID,
        stage: "video",
        templateId: selectedTemplate.id,
        audioVibe,
        customLyrics: selectedTemplate.category === "sing" ? customLyrics.trim() : ""
      });
      const idempotency = getPersistentIdempotency(effectiveUserId, fingerprint);
      idempotencyStorageKey = idempotency.storageKey;

      const uploadedUrls = [swappedFrameUrl];

      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${liveToken}`
        },
        body: JSON.stringify({
          ...requestPayload,
          imageUrls: uploadedUrls,
          idempotencyKey: idempotency.idempotencyKey
        })
      });

      if (!response.ok) {
        const errorPayload = (await response.json().catch(() => null)) as {
          error?: string;
          code?: string;
          pricingTime?: number;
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
        if (errorPayload?.code === "video_price_changed" || errorPayload?.code === "generation_price_changed") {
          setPricingTime(errorPayload.pricingTime || Date.now());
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
        cost: typeof payload.estimatedCredits === "number" ? payload.estimatedCredits + sceneSwapCredits : estimatedCredits,
        title: `${copy.petAppTitle} · ${copy.templates[selectedTemplate.id].title}`,
        provider,
        prompt: videoPrompt,
        ratio,
        transport: payload.transport,
        createdAt: new Date().toISOString(),
        statusUrl: payload.statusUrl || null,
        responseUrl: payload.responseUrl || null,
        settings: {
          ...requestPayload,
          imageUrls: uploadedUrls,
          originalPetUrl: uploadedUrl,
          studioApp: PET_APP_ID,
          studioAppTemplate: selectedTemplate.id,
          audioVibe
        },
        failureReason: payload.failureReason || null
      };

      setTasks((prev) => [queuedTask, ...prev.filter((task) => task.id !== queuedTask.id)]);
      if (!unmountedRef.current) {
        setActiveTaskId(payload.taskId);
        setRightTab("creations");
        setStatusMessage(copy.stageQueued);
      }

      trackEvent(
        "generation_queued",
        {
          mode: "video",
          provider,
          workflow: "image-to-video",
          studio_app: PET_APP_ID,
          template: selectedTemplate.id,
          task_id: payload.taskId,
          transport: payload.transport,
          estimated_credits: estimatedCredits
        },
        liveToken
      );

      submitLockRef.current = false;
      if (!unmountedRef.current) {
        setIsSubmitting(false);
        setPipelineStage("idle");
      }

      if (payload.status === "failed") {
        if (!unmountedRef.current) setErrorMessage(payload.failureReason ? localizeStudioError(payload.failureReason) : copy.stageFailed);
        return;
      }

      if (payload.transport === "mock") {
        await new Promise((resolve) => setTimeout(resolve, 900));
        setTasks((prev) => prev.map((task) => (task.id === payload.taskId ? { ...task, status: "Running" } : task)));
        if (!unmountedRef.current) setStatusMessage(copy.stageRunning);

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
        if (!unmountedRef.current) setStatusMessage(copy.stageCompleted);
        return;
      }

      const maxAttempts = frontendPollAttempts("video", provider);
      let finalStatus: "COMPLETED" | "FAILED" | "CANCELED" | "ERROR" | null = null;
      let finalFailureReason: string | null = null;
      let finalActualCredits: number | null = null;

      for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 1800));
        const statusRes = await fetch(
          `/api/generate/status?taskId=${encodeURIComponent(payload.taskId)}&statusUrl=${encodeURIComponent(payload.statusUrl || "")}&responseUrl=${encodeURIComponent(payload.responseUrl || "")}`,
          { headers: { Authorization: `Bearer ${liveToken}` } }
        );
        if (!statusRes.ok) continue;

        const statusPayload = (await statusRes.json()) as {
          status?: string;
          result?: unknown;
          balance?: number | null;
          failureReason?: string;
          actualCredits?: number;
        };
        if (typeof statusPayload.balance === "number") {
          setCreditBalance(statusPayload.balance);
          cacheCreditBalance(statusPayload.balance);
        }

        const rawStatus = (statusPayload.status || "").toUpperCase();
        if (rawStatus === "IN_QUEUE") {
          setTasks((prev) => prev.map((task) => (task.id === payload.taskId ? { ...task, status: "Queued" } : task)));
          if (!unmountedRef.current) setStatusMessage(copy.stageQueued);
        } else if (rawStatus === "IN_PROGRESS") {
          setTasks((prev) => prev.map((task) => (task.id === payload.taskId ? { ...task, status: "Running" } : task)));
          if (!unmountedRef.current) setStatusMessage(copy.stageRunning);
        } else if (["COMPLETED", "FAILED", "CANCELED", "ERROR"].includes(rawStatus)) {
          if (rawStatus === "COMPLETED") {
            const mediaUrl = pickMediaUrl(statusPayload.result);
            setTasks((prev) =>
              prev.map((task) =>
                task.id === payload.taskId
                  ? { ...task, status: "Completed", mediaUrl, mediaUrls: pickImageOutputUrls(statusPayload.result) }
                  : task
              )
            );
          }
          finalStatus = rawStatus as "COMPLETED" | "FAILED" | "CANCELED" | "ERROR";
          finalFailureReason = statusPayload.failureReason || null;
          finalActualCredits = typeof statusPayload.actualCredits === "number" ? statusPayload.actualCredits : null;
          break;
        }
      }

      if (finalStatus === "COMPLETED") {
        if (!unmountedRef.current) setStatusMessage(copy.stageCompleted);
        trackEvent("generation_completed", { mode: "video", provider, studio_app: PET_APP_ID, task_id: payload.taskId, transport: "real" }, liveToken);
      } else if (finalStatus) {
        setTasks((prev) =>
          prev.map((task) =>
            task.id === payload.taskId
              ? { ...task, status: "Failed", cost: finalActualCredits ?? 0, failureReason: finalFailureReason }
              : task
          )
        );
        if (!unmountedRef.current) {
          setErrorMessage(finalFailureReason ? localizeStudioError(finalFailureReason) : copy.stageFailed);
          setStatusMessage("");
        }
      } else if (!unmountedRef.current) {
        setStatusMessage(st("studio.status.backgroundRunning"));
      }
    } catch (error) {
      if (!unmountedRef.current) {
        setErrorMessage(error instanceof Error ? localizeStudioError(error.message) : st("studio.status.submitFailed"));
        setStatusMessage("");
      }
    } finally {
      if (submitLockRef.current) {
        submitLockRef.current = false;
        if (!unmountedRef.current) {
          setIsSubmitting(false);
          setPipelineStage("idle");
        }
      }
    }
  }, [
    accessToken,
    audioVibe,
    cacheCreditBalance,
    cachedSwappedFrameUrl,
    cloudMediaEnabled,
    copy.petAppTitle,
    copy.stageCompleted,
    copy.stageFailed,
    copy.stageQueued,
    copy.stageRunning,
    copy.stageSceneReady,
    copy.stageSceneSwap,
    copy.templates,
    copy.uploadRequired,
    creditBalance,
    customLyrics,
    customPrompt,
    estimatedCredits,
    localizeStudioError,
    onboardingCopy.authBadge,
    onboardingCopy.authPetSubtitle,
    onboardingCopy.authPetTitle,
    petPhoto,
    provider,
    ratio,
    refreshLiveAccessToken,
    resolvedDuration,
    resolvedResolution,
    sceneSwapCredits,
    selectedTemplate,
    setBillingGenerationContext,
    setBillingModalOpen,
    setCreditBalance,
    setPricingTime,
    setTasks,
    st,
    swapCacheKey,
    userId,
    videoCredits
  ]);

  const templateCopy = copy.templates[selectedTemplate.id];
  const isTaskActive = activeTask && (activeTask.status === "Queued" || activeTask.status === "Running");
  const isTaskCompleted = activeTask?.status === "Completed" && Boolean(activeTask.mediaUrl);
  const activeTaskThumb =
    (isSubmitting && swappedPreviewUrl ? swappedPreviewUrl : null) ||
    (Array.isArray(activeTask?.settings?.imageUrls) && typeof activeTask?.settings?.imageUrls[0] === "string"
      ? activeTask.settings.imageUrls[0]
      : null) ||
    cachedSwappedFrameUrl ||
    petPhoto?.dataUrl ||
    selectedTemplate.coverUrl;

  return (
    <div className="df-apps-shell" data-pet-sing-dance-workbench>
      <div className="df-pet-topbar">
        <div className="df-pet-heading">
          <Link href="/studio?view=apps" className="df-pet-back">
            <StudioIcon name="chevron-left" className="h-4 w-4 rtl:rotate-180" />
            <span>{copy.backToApps}</span>
          </Link>
          <h2>{copy.petAppTitle}</h2>
          <span className="df-apps-card-badge df-apps-card-badge--hot">{copy.petAppBadge}</span>
        </div>
        <p className="text-xs text-[var(--df-muted)]">{copy.petAppTagline}</p>
      </div>

      <div className="df-pet-layout">
        {/* Left: Compact Higgsfield-style control rail */}
        <aside ref={railRef} className="df-pet-rail">
          {/* Selected Template Visual Hero Card */}
          <div className="df-pet-selected-card">
            <img src={selectedTemplate.coverUrl} alt={templateCopy.title} />
            <div className="df-pet-selected-scrim">
              <div className="df-pet-selected-top">
                <span className="df-pet-selected-pill">
                  {selectedTemplate.category === "dance" ? copy.filterDance : copy.filterSing}
                </span>
                <div className="df-pet-selected-btns">
                  <button
                    type="button"
                    className="df-pet-chip-btn"
                    onClick={() => setPreviewTemplate(selectedTemplate)}
                    aria-label={`${copy.previewAction} ${templateCopy.title}`}
                  >
                    <ExpandIcon className="h-3.5 w-3.5" />
                    <span>{copy.previewAction}</span>
                  </button>
                  <button
                    type="button"
                    className="df-pet-chip-btn"
                    onClick={handleOpenTemplatePicker}
                  >
                    <span>{copy.changeTemplate}</span>
                  </button>
                </div>
              </div>
              <div className="df-pet-selected-meta">
                <strong>{templateCopy.title}</strong>
                <span>{templateCopy.subtitle}</span>
              </div>
            </div>
          </div>

          {/* Step 1: Pet Photo Upload */}
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              data-pet-photo-input
              aria-label={copy.uploadTitle}
              onChange={(event) => {
                void readPetFile(event.target.files?.[0]);
                event.target.value = "";
              }}
            />

            {petPhoto ? (
              <div className="df-pet-uploaded">
                <img src={petPhoto.dataUrl} alt={petPhoto.name} />
                <div className="df-pet-uploaded-meta">
                  <strong title={petPhoto.name}>{petPhoto.name}</strong>
                  <div className="df-pet-uploaded-actions">
                    <button type="button" className="df-pet-mini-btn" onClick={() => fileInputRef.current?.click()}>
                      <StudioIcon name="upload" className="h-3.5 w-3.5" />
                      <span>{copy.uploadChange}</span>
                    </button>
                    <button
                      type="button"
                      className="df-pet-mini-btn"
                      onClick={() => {
                        uploadSeqRef.current += 1;
                        setPetPhoto(null);
                      }}
                    >
                      <StudioIcon name="x" className="h-3.5 w-3.5" />
                      <span>{copy.uploadRemove}</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div
                role="button"
                tabIndex={0}
                className="df-pet-dropzone"
                data-dragging={dragging}
                onClick={() => fileInputRef.current?.click()}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    fileInputRef.current?.click();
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
                  void readPetFile(event.dataTransfer.files?.[0]);
                }}
              >
                <span className="df-pet-dropzone-icon" aria-hidden="true">
                  <StudioIcon name="upload" className="h-5 w-5" />
                </span>
                <strong>{copy.uploadTitle}</strong>
                <span>{copy.uploadHint}</span>
              </div>
            )}
          </div>

          {/* Settings: Same Liquid Glass ModelPicker + StudioSelectField popovers as Video Workbench */}
          <div className="df-pet-settings">
            <div className="df-pet-model-picker-wrap">
              <ModelPicker
                variant="card"
                videoAppearance
                value={provider}
                options={petModelPickerOptions}
                translate={st}
                onChange={(next) => handleSelectProvider(next as PetAppProviderId)}
              />
            </div>

            <div className="df-pet-field-grid">
              <StudioSelectField
                icon="duration"
                label={copy.durationLabel}
                value={resolvedDuration}
                options={durationOptions.map((item) => ({ value: item, label: item }))}
                onValueChange={setDuration}
              />

              <StudioSelectField
                icon="resolution"
                label={copy.resolutionLabel}
                value={resolvedResolution}
                options={resolutionOptions.map((item) => ({ value: item, label: item.toUpperCase() }))}
                onValueChange={setResolution}
              />
            </div>

            <div className="df-pet-audio-box" data-pet-audio-box>
              <div className="df-pet-audio-header">
                <span>
                  <StudioIcon name="audio" className="h-3.5 w-3.5" />
                  {audioCopy.title}
                </span>
                <span className="df-pet-audio-tag">{copy.stageAudioBadge}</span>
              </div>
              <div className="df-pet-vibe-pills" role="group" aria-label={audioCopy.title}>
                {PET_AUDIO_VIBES.map((vibe) => (
                  <button
                    key={vibe.id}
                    type="button"
                    data-pet-audio-vibe={vibe.id}
                    aria-pressed={audioVibe === vibe.id}
                    onClick={() => setAudioVibe(vibe.id)}
                  >
                    {audioCopy.vibes[vibe.id]}
                  </button>
                ))}
              </div>
              {selectedTemplate.category === "sing" ? (
                <div className="df-pet-lyrics-field">
                  <label htmlFor="df-pet-lyrics-input">{audioCopy.lyricsLabel}</label>
                  <input
                    id="df-pet-lyrics-input"
                    type="text"
                    dir="auto"
                    maxLength={120}
                    className="df-pet-lyrics-input"
                    data-pet-lyrics-input
                    value={customLyrics}
                    placeholder={selectedTemplate.defaultLyrics || audioCopy.lyricsPlaceholder}
                    onChange={(event) => setCustomLyrics(event.target.value)}
                  />
                </div>
              ) : null}
            </div>

            <div className="df-pet-prompt-box">
              <div className="df-pet-prompt-header">
                <label htmlFor="df-pet-prompt-input">{copy.promptDetailsLabel}</label>
                {customPrompt.trim() !== selectedTemplate.prompt.trim() ? (
                  <button
                    type="button"
                    className="df-pet-prompt-reset"
                    onClick={() => setCustomPrompt(selectedTemplate.prompt)}
                  >
                    {copy.promptReset}
                  </button>
                ) : null}
              </div>
              <textarea
                id="df-pet-prompt-input"
                dir="auto"
                rows={4}
                className="df-pet-prompt-textarea"
                data-pet-prompt-input
                value={customPrompt}
                placeholder={selectedTemplate.prompt}
                onChange={(event) => setCustomPrompt(event.target.value)}
              />
              <p className="df-pet-prompt-hint">{copy.promptDetailsHint}</p>
            </div>
          </div>

          {errorMessage ? (
            <p role="alert" className="df-pet-alert df-pet-alert--error">
              {errorMessage}
            </p>
          ) : null}
          {!errorMessage && statusMessage ? (
            <p role="status" className="df-pet-alert df-pet-alert--ok">
              {statusMessage}
            </p>
          ) : null}

          <button
            type="button"
            className="df-pet-generate-btn"
            data-pet-generate
            disabled={isSubmitting}
            onClick={() => void handleGenerate()}
          >
            <StudioIcon name="sparkles" className="h-4 w-4" />
            <span>{isSubmitting ? copy.generatingButton : copy.generateButton}</span>
            <span className="df-pet-credit-chip">
              {estimatedCredits} {copy.creditsUnit}
            </span>
          </button>
        </aside>

        {/* Right: Higgsfield-grade 9:16 Visual Gallery + My Creations Cinema Stage */}
        <section ref={galleryRef} className="df-pet-gallery-area">
          <div className="df-pet-gallery-bar">
            <div className="df-pet-view-tabs" role="tablist" aria-label={copy.petAppTitle}>
              <button
                type="button"
                role="tab"
                aria-selected={rightTab === "templates"}
                onClick={() => setRightTab("templates")}
              >
                <StudioIcon name="sparkles" className="h-4 w-4" />
                <span>{copy.tabTemplates}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={rightTab === "creations"}
                onClick={() => setRightTab("creations")}
              >
                <StudioIcon name="video" className="h-4 w-4" />
                <span>{copy.tabCreations}</span>
                {runningPetCount > 0 ? (
                  <span className="df-pet-tab-badge df-pet-tab-badge--live">{runningPetCount}</span>
                ) : recentPetTasks.length > 0 ? (
                  <span className="df-pet-tab-badge">{recentPetTasks.length}</span>
                ) : null}
              </button>
            </div>

            {rightTab === "templates" ? (
              <div className="df-pet-filter-tabs" role="group" aria-label={copy.stepTemplate}>
                {(["all", "dance", "sing"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    aria-pressed={category === tab}
                    onClick={() => setCategory(tab)}
                  >
                    {tab === "all" ? copy.filterAll : tab === "dance" ? copy.filterDance : copy.filterSing}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          {rightTab === "templates" ? (
            <div className="df-pet-poster-grid">
              {visibleTemplates.map((tpl) => {
                const info = copy.templates[tpl.id];
                const selected = tpl.id === selectedTemplate.id;
                return (
                  <div key={tpl.id} className="df-pet-poster-card" data-selected={selected || undefined}>
                    <button
                      type="button"
                      className="df-pet-poster-select"
                      data-pet-template={tpl.id}
                      aria-pressed={selected}
                      onClick={() => handleSelectTemplate(tpl, true)}
                    >
                      <img src={tpl.coverUrl} alt={info.title} loading="lazy" />
                      <div className="df-pet-poster-overlay">
                        <div className="df-pet-poster-top">
                          {tpl.badge ? (
                            <span className="df-pet-poster-badge">{copy.badges[tpl.badge]}</span>
                          ) : (
                            <span className="df-pet-poster-badge">
                              {tpl.category === "dance" ? copy.filterDance : copy.filterSing}
                            </span>
                          )}
                        </div>
                        <div className="df-pet-poster-footer">
                          {selected ? (
                            <span className="df-pet-poster-selected-tag">
                              <StudioIcon name="check" className="h-3 w-3" />
                              <span>{copy.selectedLabel}</span>
                            </span>
                          ) : null}
                          <strong>{info.title}</strong>
                          <span>{info.subtitle}</span>
                        </div>
                      </div>
                    </button>
                    <button
                      type="button"
                      className="df-pet-poster-preview-btn"
                      aria-label={`${copy.previewAction} ${info.title}`}
                      title={copy.previewAction}
                      onClick={() => setPreviewTemplate(tpl)}
                    >
                      <ExpandIcon className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="df-pet-creations-view">
              {activeTask || isSubmitting ? (
                <div className="df-pet-creations-stage">
                  <div className="df-pet-stage-frame">
                    {isTaskCompleted && activeTask?.mediaUrl ? (
                      <video
                        key={activeTask.mediaUrl}
                        src={activeTask.mediaUrl}
                        controls
                        autoPlay
                        loop
                        playsInline
                        className="df-pet-stage-video"
                      />
                    ) : (
                      <>
                        <img src={activeTaskThumb} alt={templateCopy.title} className="df-pet-stage-image" />
                        {isTaskActive || isSubmitting ? (
                          <div className="df-pet-stage-loading" role="status" aria-live="polite">
                            <div className="df-pet-spinner" aria-hidden="true" />
                            <strong className="text-sm font-semibold">
                              {pipelineStage === "swapping"
                                ? copy.stageSceneSwap
                                : pipelineStage === "animating"
                                  ? copy.stageSceneReady
                                  : activeTask?.status === "Running"
                                    ? copy.stageRunning
                                    : copy.stageQueued}
                            </strong>
                            <span className="text-xs text-[var(--df-stage-muted)]">
                              {templateCopy.title} · {resolvedDuration} · {resolvedResolution.toUpperCase()}
                            </span>
                          </div>
                        ) : null}
                      </>
                    )}
                  </div>

                  {isTaskCompleted && activeTask?.mediaUrl ? (
                    <div className="df-pet-stage-actions">
                      <a
                        href={activeTask.mediaUrl}
                        download={`dreamface-pet-${selectedTemplate.id}.mp4`}
                        target="_blank"
                        rel="noreferrer"
                        className="df-pet-stage-action df-pet-stage-action--primary"
                      >
                        {copy.downloadVideo}
                      </a>
                      <Link href={studioProjectHref(activeTask.id)} className="df-pet-stage-action">
                        {copy.openInProjects}
                      </Link>
                      <button
                        type="button"
                        className="df-pet-stage-action"
                        onClick={() => setRightTab("templates")}
                      >
                        {copy.tryAnother}
                      </button>
                    </div>
                  ) : null}
                </div>
              ) : (
                <div className="df-pet-creations-empty">
                  <div className="df-pet-creations-empty-thumbs" aria-hidden="true">
                    {PET_SING_DANCE_TEMPLATES.slice(0, 3).map((tpl) => (
                      <img key={tpl.id} src={tpl.coverUrl} alt="" />
                    ))}
                  </div>
                  <h3>{copy.emptyCreationsTitle}</h3>
                  <p>{copy.emptyCreationsHint}</p>
                  <button
                    type="button"
                    className="df-pet-stage-action df-pet-stage-action--primary"
                    onClick={() => setRightTab("templates")}
                  >
                    {copy.tabTemplates}
                  </button>
                </div>
              )}

              {recentPetTasks.length > 0 ? (
                <div className="df-pet-recent">
                  <h3>{copy.recentTitle}</h3>
                  <div className="df-pet-recent-strip">
                    {recentPetTasks.map((task) => {
                      const thumbUrl =
                        Array.isArray(task.settings?.imageUrls) && typeof task.settings.imageUrls[0] === "string"
                          ? task.settings.imageUrls[0]
                          : null;
                      return (
                        <button
                          key={task.id}
                          type="button"
                          className="df-pet-recent-item"
                          aria-pressed={activeTask?.id === task.id}
                          onClick={() => setActiveTaskId(task.id)}
                        >
                          {task.mediaUrl ? (
                            <video src={task.mediaUrl} muted playsInline preload="metadata" />
                          ) : thumbUrl ? (
                            <img src={thumbUrl} alt={task.title || copy.petAppTitle} />
                          ) : null}
                          <span className="df-pet-recent-status">{task.status}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </section>
      </div>

      {/* Full-bleed 9:16 Reels-style Template Preview Modal (portal over entire Studio + mobile dock) */}
      {previewTemplate && typeof document !== "undefined"
        ? createPortal(
            <div
              className="studio-overlay df-pet-lightbox-backdrop"
              role="dialog"
              aria-modal="true"
              aria-label={copy.templates[previewTemplate.id].title}
              onClick={() => setPreviewTemplate(null)}
            >
              <div
                className="df-pet-lightbox"
                onClick={(event) => event.stopPropagation()}
                onTouchStart={(event) => {
                  touchStartXRef.current = event.touches[0]?.clientX ?? null;
                }}
                onTouchEnd={(event) => {
                  const startX = touchStartXRef.current;
                  touchStartXRef.current = null;
                  if (startX === null) return;
                  const endX = event.changedTouches[0]?.clientX ?? startX;
                  const delta = endX - startX;
                  if (Math.abs(delta) > 48) stepPreview(delta > 0 ? -1 : 1);
                }}
              >
                <img
                  key={previewTemplate.id}
                  src={previewTemplate.coverUrl}
                  alt={copy.templates[previewTemplate.id].title}
                  className="df-pet-lightbox-img"
                />

                <div className="df-pet-lightbox-top">
                  <span className="df-pet-lightbox-pill">
                    {previewTemplate.category === "dance" ? copy.filterDance : copy.filterSing}
                    {previewIndex >= 0 ? ` · ${previewIndex + 1} / ${previewList.length}` : ""}
                  </span>
                  <button
                    type="button"
                    className="df-pet-lightbox-close"
                    aria-label={copy.closePreview}
                    onClick={() => setPreviewTemplate(null)}
                  >
                    <StudioIcon name="x" className="h-4 w-4" />
                  </button>
                </div>

                {previewList.length > 1 ? (
                  <>
                    <button
                      type="button"
                      className="df-pet-lightbox-nav df-pet-lightbox-nav--prev"
                      aria-label="Previous"
                      onClick={() => stepPreview(-1)}
                    >
                      <StudioIcon name="chevron-left" className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      className="df-pet-lightbox-nav df-pet-lightbox-nav--next"
                      aria-label="Next"
                      onClick={() => stepPreview(1)}
                    >
                      <StudioIcon name="chevron-right" className="h-5 w-5" />
                    </button>
                  </>
                ) : null}

                <div className="df-pet-lightbox-bottom">
                  <div className="df-pet-lightbox-title-row">
                    <div>
                      <h3>{copy.templates[previewTemplate.id].title}</h3>
                      <p>{copy.templates[previewTemplate.id].subtitle}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="df-pet-generate-btn"
                    onClick={() => {
                      handleSelectTemplate(previewTemplate);
                      setPreviewTemplate(null);
                      if (typeof window !== "undefined" && window.innerWidth <= 1024) {
                        requestAnimationFrame(() => {
                          railRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                        });
                      }
                    }}
                  >
                    <StudioIcon name="check" className="h-4 w-4" />
                    <span>
                      {previewTemplate.id === selectedTemplate.id ? copy.selectedLabel : copy.useStyleAction}
                    </span>
                  </button>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </div>
  );
}

export function StudioAppsWorkspace({ model }: { model: StudioController }) {
  if (model.activeApp === PET_APP_ID) {
    return <PetSingDanceWorkbench model={model} />;
  }
  if (model.activeApp === VIDEO_TRANSLATION_APP_ID) {
    return <VideoTranslationWorkbench model={model} />;
  }
  return <StudioAppsHub model={model} />;
}
