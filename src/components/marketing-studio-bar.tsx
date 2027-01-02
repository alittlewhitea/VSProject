"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import type { Locale } from "../i18n/routing";

type StudioVideoWorkflow = "text-to-video" | "image-to-video" | "reference-to-video";
type StudioImageWorkflow = "text-to-image" | "image-to-image";

type MarketingStudioBarProps = {
  locale: Locale;
  mode?: "video" | "image";
  provider: string;
  modelName: string;
  defaultDuration?: string;
  defaultResolution?: string;
  promoLabel?: string | null;
};

type BarCopy = {
  backToStudio: string;
  tryInStudio: string;
  workflows: Record<StudioVideoWorkflow, string>;
  imageWorkflows: Record<StudioImageWorkflow, string>;
  dismiss: string;
};

const BAR_COPY: Record<Locale, BarCopy> = {
  en: {
    backToStudio: "Back to Studio",
    tryInStudio: "Use in Studio",
    workflows: { "text-to-video": "Text to Video", "image-to-video": "Image to Video", "reference-to-video": "Reference Video" },
    imageWorkflows: { "text-to-image": "Text to Image", "image-to-image": "Image to Image" },
    dismiss: "Close bar"
  },
  "zh-CN": {
    backToStudio: "返回工作台继续使用",
    tryInStudio: "立即在工作台使用",
    workflows: { "text-to-video": "文生视频", "image-to-video": "图生视频", "reference-to-video": "参考视频" },
    imageWorkflows: { "text-to-image": "文生图", "image-to-image": "图生图" },
    dismiss: "收起提示栏"
  },
  "zh-TW": {
    backToStudio: "返回工作台繼續使用",
    tryInStudio: "立即在工作台使用",
    workflows: { "text-to-video": "文生影片", "image-to-video": "圖生影片", "reference-to-video": "參考影片" },
    imageWorkflows: { "text-to-image": "文生圖", "image-to-image": "圖生圖" },
    dismiss: "收起提示列"
  },
  ja: {
    backToStudio: "Studio に戻る",
    tryInStudio: "Studio で使う",
    workflows: { "text-to-video": "テキスト→動画", "image-to-video": "画像→動画", "reference-to-video": "参照動画" },
    imageWorkflows: { "text-to-image": "テキスト→画像", "image-to-image": "画像→画像" },
    dismiss: "閉じる"
  },
  ko: {
    backToStudio: "Studio로 돌아가기",
    tryInStudio: "Studio에서 사용하기",
    workflows: { "text-to-video": "텍스트→영상", "image-to-video": "이미지→영상", "reference-to-video": "레퍼런스 영상" },
    imageWorkflows: { "text-to-image": "텍스트→이미지", "image-to-image": "이미지→이미지" },
    dismiss: "닫기"
  },
  es: {
    backToStudio: "Volver a Studio",
    tryInStudio: "Usar en Studio",
    workflows: { "text-to-video": "Texto a Video", "image-to-video": "Imagen a Video", "reference-to-video": "Video con Referencias" },
    imageWorkflows: { "text-to-image": "Texto a Imagen", "image-to-image": "Imagen a Imagen" },
    dismiss: "Cerrar"
  },
  fr: {
    backToStudio: "Retour au Studio",
    tryInStudio: "Ouvrir dans Studio",
    workflows: { "text-to-video": "Texte en Vidéo", "image-to-video": "Image en Vidéo", "reference-to-video": "Vidéo Référence" },
    imageWorkflows: { "text-to-image": "Texte en Image", "image-to-image": "Image en Image" },
    dismiss: "Fermer"
  },
  de: {
    backToStudio: "Zurück ins Studio",
    tryInStudio: "Im Studio starten",
    workflows: { "text-to-video": "Text zu Video", "image-to-video": "Bild zu Video", "reference-to-video": "Referenz-Video" },
    imageWorkflows: { "text-to-image": "Text zu Bild", "image-to-image": "Bild zu Bild" },
    dismiss: "Schließen"
  },
  "pt-BR": {
    backToStudio: "Voltar ao Studio",
    tryInStudio: "Usar no Studio",
    workflows: { "text-to-video": "Texto para Vídeo", "image-to-video": "Imagem para Vídeo", "reference-to-video": "Vídeo Referência" },
    imageWorkflows: { "text-to-image": "Texto para Imagem", "image-to-image": "Imagem para Imagem" },
    dismiss: "Fechar"
  },
  it: {
    backToStudio: "Torna allo Studio",
    tryInStudio: "Usa nello Studio",
    workflows: { "text-to-video": "Testo in Video", "image-to-video": "Immagine in Video", "reference-to-video": "Video Riferimento" },
    imageWorkflows: { "text-to-image": "Testo in Immagine", "image-to-image": "Immagine in Immagine" },
    dismiss: "Chiudi"
  },
  nl: {
    backToStudio: "Terug naar Studio",
    tryInStudio: "Gebruik in Studio",
    workflows: { "text-to-video": "Tekst naar Video", "image-to-video": "Beeld naar Video", "reference-to-video": "Referentievideo" },
    imageWorkflows: { "text-to-image": "Tekst naar Beeld", "image-to-image": "Beeld naar Beeld" },
    dismiss: "Sluiten"
  },
  ru: {
    backToStudio: "Назад в Студию",
    tryInStudio: "Открыть в Студии",
    workflows: { "text-to-video": "Текст в видео", "image-to-video": "Фото в видео", "reference-to-video": "Референс-видео" },
    imageWorkflows: { "text-to-image": "Текст в фото", "image-to-image": "Фото в фото" },
    dismiss: "Закрыть"
  },
  vi: {
    backToStudio: "Quay lại Studio",
    tryInStudio: "Dùng trong Studio",
    workflows: { "text-to-video": "Văn bản → Video", "image-to-video": "Ảnh → Video", "reference-to-video": "Video tham chiếu" },
    imageWorkflows: { "text-to-image": "Văn bản → Ảnh", "image-to-image": "Ảnh → Ảnh" },
    dismiss: "Đóng"
  },
  th: {
    backToStudio: "กลับไปยัง Studio",
    tryInStudio: "ใช้ใน Studio",
    workflows: { "text-to-video": "ข้อความเป็นวิดีโอ", "image-to-video": "ภาพเป็นวิดีโอ", "reference-to-video": "วิดีโออ้างอิง" },
    imageWorkflows: { "text-to-image": "ข้อความเป็นภาพ", "image-to-image": "ภาพเป็นภาพ" },
    dismiss: "ปิด"
  },
  ar: {
    backToStudio: "العودة إلى الاستوديو",
    tryInStudio: "استخدمه في الاستوديو",
    workflows: { "text-to-video": "نص إلى فيديو", "image-to-video": "صورة إلى فيديو", "reference-to-video": "فيديو مرجعي" },
    imageWorkflows: { "text-to-image": "نص إلى صورة", "image-to-image": "صورة إلى صورة" },
    dismiss: "إغلاق"
  },
  he: {
    backToStudio: "חזרה לסטודיו",
    tryInStudio: "פתיחה בסטודיו",
    workflows: { "text-to-video": "טקסט לווידאו", "image-to-video": "תמונה לווידאו", "reference-to-video": "וידאו מרפרנס" },
    imageWorkflows: { "text-to-image": "טקסט לתמונה", "image-to-image": "תמונה לתמונה" },
    dismiss: "סגירה"
  }
};

function copyForLocale(locale: Locale): BarCopy {
  return BAR_COPY[locale] ?? BAR_COPY.en;
}

function normalizeWorkflow(raw: string | null): StudioVideoWorkflow {
  if (raw === "image-to-video" || raw === "reference-to-video") return raw;
  return "text-to-video";
}

function normalizeImageWorkflow(raw: string | null): StudioImageWorkflow {
  return raw === "image-to-image" ? "image-to-image" : "text-to-image";
}

function imageWorkflowLabel(locale: Locale, workflow: StudioImageWorkflow) {
  return copyForLocale(locale).imageWorkflows[workflow];
}

function MarketingStudioBarInner({
  locale,
  mode = "video",
  provider,
  modelName,
  defaultDuration = "4s",
  defaultResolution = "720p",
  promoLabel
}: MarketingStudioBarProps) {
  const searchParams = useSearchParams();
  const fromStudio = searchParams.get("from") === "studio";
  const videoWorkflow = normalizeWorkflow(searchParams.get("workflow"));
  const imageWorkflow = normalizeImageWorkflow(searchParams.get("workflow"));
  const [dismissed, setDismissed] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (fromStudio) return;
    const onScroll = () => setScrolled(window.scrollY > 260);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [fromStudio]);

  if (dismissed || (!fromStudio && !scrolled)) return null;

  const copy = copyForLocale(locale);
  const studioHref =
    mode === "image"
      ? `/studio?${new URLSearchParams({ mode: "image", workflow: imageWorkflow, provider }).toString()}`
      : `/studio?${new URLSearchParams({
          mode: "video",
          workflow: videoWorkflow,
          provider,
          duration: defaultDuration,
          resolution: defaultResolution
        }).toString()}`;
  const workflowBadge = mode === "image" ? imageWorkflowLabel(locale, imageWorkflow) : copy.workflows[videoWorkflow];

  return (
    <div
      data-marketing-studio-bar
      data-from-studio={fromStudio ? "true" : "false"}
      className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-3 sm:bottom-5 sm:px-6"
    >
      <div className="pointer-events-auto flex max-w-full flex-wrap items-center justify-between gap-2.5 rounded-full border border-[#e9c46a]/40 bg-[var(--ob-nav-bg-scrolled)] px-3.5 py-2 text-xs text-[var(--ob-fg)] shadow-[0_18px_48px_rgba(8,14,17,0.38)] backdrop-blur-md sm:flex-nowrap sm:gap-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-2">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#2a9d8f]" aria-hidden="true" />
          <strong className="truncate text-[13px] font-bold text-[var(--ob-fg)]">{modelName}</strong>
          {fromStudio ? (
            <span className="hidden rounded-full border border-[var(--ob-line)] bg-[var(--ob-surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ob-mute)] sm:inline-flex">
              {workflowBadge}
            </span>
          ) : null}
          {promoLabel ? (
            <span className="hidden rounded-full border border-[#e9c46a]/40 bg-[#e9c46a]/15 px-2.5 py-0.5 text-[11px] font-bold text-[var(--ob-accent-gold)] md:inline-flex">
              {promoLabel}
            </span>
          ) : null}
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <Link
            href={studioHref}
            data-marketing-studio-return
            className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-[#e9c46a] px-3.5 py-1.5 text-[12px] font-extrabold text-[#0f1c22] shadow-[0_8px_20px_rgba(233,196,106,0.28)] transition hover:bg-[#f0d285]"
          >
            {fromStudio ? <span aria-hidden="true">←</span> : null}
            <span>{fromStudio ? copy.backToStudio : copy.tryInStudio}</span>
            {!fromStudio ? <span aria-hidden="true">↗</span> : null}
          </Link>
          <button
            type="button"
            aria-label={copy.dismiss}
            onClick={() => setDismissed(true)}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--ob-mute)] transition hover:bg-[var(--ob-surface)] hover:text-[var(--ob-fg)]"
          >
            ×
          </button>
        </div>
      </div>
    </div>
  );
}

export function MarketingStudioBar(props: MarketingStudioBarProps) {
  return (
    <Suspense fallback={null}>
      <MarketingStudioBarInner {...props} />
    </Suspense>
  );
}
