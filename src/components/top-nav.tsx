"use client";

import { AuthLink } from "./auth-link";
import Link from "next/link";
import {BrandMark} from "./brand-mark";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { HomeThemeToggle } from "./home-theme-toggle";
import { LanguageSwitcher } from "./language-switcher";
import { defaultLocale, getLocaleFromPathname, localizeMarketingHref, stripLocaleFromPathname, type Locale } from "../i18n/routing";
import { trackEvent } from "../lib/analytics";
import { createBrowserSupabaseClient } from "../lib/supabase-client";

type NavFeaturedCopy = {
  kling45Title: string;
  kling45Desc: string;
  happyWanTitle: string;
  happyWanDesc: string;
  museImage2Desc: string;
  museVideo2Desc: string;
  translatorTitle: string;
  translatorDesc: string;
};

const NAV_FEATURED_COPY: Record<Locale, NavFeaturedCopy> = {
  en: {
    kling45Title: "Kling 4.5 Preview · 20 cr Draft",
    kling45Desc: "3–45s T2V/I2V/9-ref video · 480p Draft from 20 cr + 14-day 1-click 1080p upgrade",
    happyWanTitle: "HappyWan · 45s Video",
    happyWanDesc: "Alibaba ATH up to 45s single-pass video with native audio · 50% OFF through Jan 14",
    museImage2Desc: "Meta photorealistic AI image generator, sharp typography & 10-ref editing · 3 credits/image",
    museVideo2Desc: "Meta 4–30s synchronized-audio video with 20 image + 5 audio refs · 48 cr/4s",
    translatorTitle: "AI Video Translator",
    translatorDesc: "Dub videos into 30 languages with Seed Audio 1.5"
  },
  "zh-CN": {
    kling45Title: "Kling 4.5 Preview · 20 积分草稿",
    kling45Desc: "3–45 秒文/图/9 图参考视频 · 3 秒 480p 草稿仅 20 积分，14 天一键升 1080p",
    happyWanTitle: "HappyWan · 45秒视频",
    happyWanDesc: "阿里 ATH 最长 45 秒视频直出，原生音画同步 · 5 折延续至 1 月 14 日",
    museImage2Desc: "Meta 写实摄影、精准文字排版与 10 图参考编辑 · 每张 3 积分",
    museVideo2Desc: "Meta 原生音画同步 4–30 秒视频，20 图 + 5 音频参考 · 4 秒 48 积分",
    translatorTitle: "AI 视频配音翻译",
    translatorDesc: "使用 Seed Audio 1.5 将视频翻译配音为 30 种语言"
  },
  "zh-TW": {
    kling45Title: "Kling 4.5 Preview · 20 點數草稿",
    kling45Desc: "3–45 秒文/圖/9 圖參考影片 · 3 秒 480p 草稿僅 20 點數，14 天一鍵升 1080p",
    happyWanTitle: "HappyWan · 45秒影片",
    happyWanDesc: "阿里 ATH 最長 45 秒影片直出，原生影音同步 · 5 折延續至 1 月 14 日",
    museImage2Desc: "Meta 寫實攝影、精準文字排版與 10 圖參考編輯 · 每張 3 點數",
    museVideo2Desc: "Meta 原生影音同步 4–30 秒影片，20 圖 + 5 音訊參考 · 4 秒 48 點數",
    translatorTitle: "AI 影片配音翻譯",
    translatorDesc: "使用 Seed Audio 1.5 將影片翻譯配音為 30 種語言"
  },
  es: {
    kling45Title: "Kling 4.5 Preview · Borrador 20 cr",
    kling45Desc: "Video 3–45s con 9 refs · Borrador 480p desde 20 cr + mejora 1080p en 14 días",
    happyWanTitle: "HappyWan · Video 45s",
    happyWanDesc: "Video continuo de hasta 45s con audio nativo · 50% DTO hasta el 14 ene",
    museImage2Desc: "Generador fotorrealista de Meta, tipografía nítida y 10 refs · 3 créditos/img",
    museVideo2Desc: "Video Meta de 4–30s con audio nativo y 20 refs + 5 audios · 48 cr/4s",
    translatorTitle: "Traductor de Video IA",
    translatorDesc: "Dobla videos a 30 idiomas con Seed Audio 1.5"
  },
  "pt-BR": {
    kling45Title: "Kling 4.5 Preview · Rascunho 20 cr",
    kling45Desc: "Vídeo 3–45s com 9 refs · Rascunho 480p por 20 cr + upgrade 1080p em 14 dias",
    happyWanTitle: "HappyWan · Vídeo 45s",
    happyWanDesc: "Vídeo contínuo de até 45s com áudio nativo · 50% OFF até 14 jan",
    museImage2Desc: "Gerador fotorrealista da Meta, tipografia nítida e 10 refs · 3 créditos/img",
    museVideo2Desc: "Vídeo Meta de 4–30s com áudio nativo e 20 refs + 5 áudios · 48 cr/4s",
    translatorTitle: "Tradutor de Vídeo IA",
    translatorDesc: "Duble vídeos para 30 idiomas com Seed Audio 1.5"
  },
  fr: {
    kling45Title: "Kling 4.5 Preview · Brouillon 20 cr",
    kling45Desc: "Vidéo 3–45s avec 9 réfs · Brouillon 480p dès 20 cr + passage 1080p 14 jours",
    happyWanTitle: "HappyWan · Vidéo 45s",
    happyWanDesc: "Vidéo continue jusqu’à 45s avec audio natif · −50% jusqu’au 14 janv.",
    museImage2Desc: "Générateur photoréaliste Meta, typographie nette et 10 réfs · 3 crédits/img",
    museVideo2Desc: "Vidéo Meta 4–30s avec audio natif, 20 images + 5 audios · 48 cr/4s",
    translatorTitle: "Traducteur Vidéo IA",
    translatorDesc: "Doublez vos vidéos en 30 langues avec Seed Audio 1.5"
  },
  de: {
    kling45Title: "Kling 4.5 Preview · 20 Cr Entwurf",
    kling45Desc: "3–45s Video mit 9 Refs · 480p-Entwurf ab 20 Cr + 14 Tage 1080p-Upgrade",
    happyWanTitle: "HappyWan · 45s-Video",
    happyWanDesc: "Bis zu 45s Video in einem Durchgang mit nativem Audio · 50% Rabatt bis 14. Jan.",
    museImage2Desc: "Fotorealistischer Meta-Bildgenerator, scharfe Typografie & 10 Refs · 3 Credits/Bild",
    museVideo2Desc: "Meta 4–30s Video mit Synchron-Audio, 20 Bild- & 5 Audio-Refs · 48 Cr/4s",
    translatorTitle: "KI-Video-Übersetzer",
    translatorDesc: "Videos mit Seed Audio 1.5 in 30 Sprachen synchronisieren"
  },
  it: {
    kling45Title: "Kling 4.5 Preview · Bozza 20 cr",
    kling45Desc: "Video 3–45s con 9 ref · Bozza 480p da 20 cr + upgrade 1080p entro 14 giorni",
    happyWanTitle: "HappyWan · Video 45s",
    happyWanDesc: "Video continuo fino a 45s con audio nativo · 50% di sconto fino al 14 gen",
    museImage2Desc: "Generatore fotorealistico Meta, tipografia nitida e 10 ref · 3 crediti/img",
    museVideo2Desc: "Video Meta 4–30s con audio nativo, 20 immagini + 5 audio · 48 cr/4s",
    translatorTitle: "Traduttore Video IA",
    translatorDesc: "Doppia video in 30 lingue con Seed Audio 1.5"
  },
  nl: {
    kling45Title: "Kling 4.5 Preview · 20 cr Concept",
    kling45Desc: "3–45s video met 9 refs · 480p concept vanaf 20 cr + 14 dagen 1080p-upgrade",
    happyWanTitle: "HappyWan · 45s Video",
    happyWanDesc: "Tot 45s video in één keer met native audio · 50% korting t/m 14 jan",
    museImage2Desc: "Fotorealistische Meta-beeldgenerator, scherpe typografie & 10 refs · 3 credits/beeld",
    museVideo2Desc: "Meta 4–30s video met gesynchroniseerde audio en 20 beeld- + 5 audiorefs · 48 cr/4s",
    translatorTitle: "AI Video-vertaler",
    translatorDesc: "Synchroniseer video's in 30 talen met Seed Audio 1.5"
  },
  ru: {
    kling45Title: "Kling 4.5 Preview · Черновик 20 кр",
    kling45Desc: "Видео 3–45с и 9 реф. · Черновик 480p от 20 кр + апгрейд до 1080p 14 дней",
    happyWanTitle: "HappyWan · Видео до 45с",
    happyWanDesc: "Видео до 45с за один проход со звуком · скидка 50% до 14 янв",
    museImage2Desc: "Фотореалистичная генерация Meta, чёткий текст и до 10 референсов · 3 кр./фото",
    museVideo2Desc: "Видео Meta 4–30с со звуком, 20 фото и 5 аудио референсов · 48 кр/4с",
    translatorTitle: "ИИ-переводчик видео",
    translatorDesc: "Дубляж видео на 30 языков с Seed Audio 1.5"
  },
  ja: {
    kling45Title: "Kling 4.5 Preview・20crドラフト",
    kling45Desc: "3〜45秒・最大9枚参照 · 3秒480pドラフト20cr＋14日間1クリック1080p変換",
    happyWanTitle: "HappyWan・45秒動画",
    happyWanDesc: "最大45秒の一括生成・ネイティブ音声対応 · 1月14日まで50% OFF",
    museImage2Desc: "Meta 写実画像・高精細タイポグラフィ・最大10枚参照編集 · 3クレジット/枚",
    museVideo2Desc: "Meta 4〜30秒ネイティブ音声動画・画像20枚＋音声5件参照 · 4秒48クレジット",
    translatorTitle: "AI 動画翻訳・吹替",
    translatorDesc: "Seed Audio 1.5 で動画を30言語に吹き替え"
  },
  ko: {
    kling45Title: "Kling 4.5 Preview · 20크레딧 초안",
    kling45Desc: "3–45초·9장 참조 · 3초 480p 초안 20크레딧 + 14일 내 1080p 원클릭 업그레이드",
    happyWanTitle: "HappyWan · 45초 영상",
    happyWanDesc: "최대 45초 원패스 영상 및 네이티브 오디오 · 1월 14일까지 50% 할인",
    museImage2Desc: "Meta 사실적 사진, 선명한 타이포그래피 & 10장 참조 편집 · 장당 3크레딧",
    museVideo2Desc: "Meta 4–30초 싱크 오디오 영상, 이미지 20장 + 오디오 5개 참조 · 4초 48크레딧",
    translatorTitle: "AI 영상 더빙·번역",
    translatorDesc: "Seed Audio 1.5로 영상을 30개 언어로 더빙"
  },
  vi: {
    kling45Title: "Kling 4.5 Preview · Nháp 20 cr",
    kling45Desc: "Video 3–45s & 9 ảnh mẫu · Nháp 480p từ 20 cr + nâng cấp 1080p trong 14 ngày",
    happyWanTitle: "HappyWan · Video 45s",
    happyWanDesc: "Video liền mạch tối đa 45s có âm thanh gốc · Giảm 50% đến 14/1",
    museImage2Desc: "Tạo ảnh chân thực Meta, chữ sắc nét & chỉnh sửa 10 ảnh mẫu · 3 credit/ảnh",
    museVideo2Desc: "Video Meta 4–30s có âm thanh gốc, 20 ảnh + 5 audio mẫu · 48 cr/4s",
    translatorTitle: "Dịch & Lồng tiếng Video AI",
    translatorDesc: "Lồng tiếng video sang 30 ngôn ngữ với Seed Audio 1.5"
  },
  th: {
    kling45Title: "Kling 4.5 Preview · ร่าง 20 เครดิต",
    kling45Desc: "วิดีโอ 3–45 วิ & 9 ภาพอ้างอิง · ร่าง 480p เริ่ม 20 เครดิต + อัปเกรด 1080p 14 วัน",
    happyWanTitle: "HappyWan · วิดีโอ 45 วิ",
    happyWanDesc: "สร้างวิดีโอยาวสุด 45 วินาทีพร้อมเสียงในตัว · ลด 50% ถึง 14 ม.ค.",
    museImage2Desc: "สร้างภาพสมจริงจาก Meta ตัวอักษรคมชัดและอ้างอิงได้ 10 ภาพ · 3 เครดิต/ภาพ",
    museVideo2Desc: "วิดีโอ Meta 4–30 วิพร้อมเสียงซิงก์ อ้างอิง 20 ภาพ + 5 เสียง · 48 เครดิต/4วิ",
    translatorTitle: "แปลและพากย์วิดีโอ AI",
    translatorDesc: "พากย์วิดีโอเป็น 30 ภาษาด้วย Seed Audio 1.5"
  },
  ar: {
    kling45Title: "Kling 4.5 Preview · مسودة 20 رصيد",
    kling45Desc: "فيديو 3–45ث و9 صور · مسودة 480p بـ 20 رصيد + ترقية 1080p خلال 14 يومًا",
    happyWanTitle: "HappyWan · فيديو 45 ثانية",
    happyWanDesc: "فيديو حتى 45 ثانية بدفعة واحدة مع صوت أصلي · خصم 50% حتى 14 يناير",
    museImage2Desc: "توليد صور واقعية من Meta، نصوص دقيقة وتعديل حتى 10 مراجع · 3 رصيد/صورة",
    museVideo2Desc: "فيديو Meta 4–30 ثانية بصوت متزامن و20 صورة + 5 مقاطع صوت · 48 رصيد/4ث",
    translatorTitle: "مترجم الفيديو بالذكاء الاصطناعي",
    translatorDesc: "دبلجة الفيديو إلى 30 لغة عبر Seed Audio 1.5"
  },
  he: {
    kling45Title: "Kling 4.5 Preview · טיוטה 20 קר׳",
    kling45Desc: "וידאו 3–45 שנ׳ ו-9 תמונות · טיוטת 480p ב-20 קר׳ + שדרוג 1080p ל-14 יום",
    happyWanTitle: "HappyWan · וידאו 45 שנ׳",
    happyWanDesc: "וידאו רציף עד 45 שניות עם אודיו מובנה · 50% הנחה עד 14 בינואר",
    museImage2Desc: "מחולל תמונות פוטוריאליסטי מבית Meta, טיפוגרפיה חדה ו־10 רפרנסים · 3 קרדיטים לתמונה",
    museVideo2Desc: "וידאו Meta 4–30 שנ׳ עם אודיו מסונכרן, 20 תמונות + 5 קטעי אודיו · 48 קרדיטים/4שנ׳",
    translatorTitle: "מתרגם וידאו AI",
    translatorDesc: "דבבו סרטונים ל־30 שפות עם Seed Audio 1.5"
  }
};

export function TopNav({ compact = false, theme = "obsidian" }: { compact?: boolean; theme?: "default" | "obsidian" }) {
  const isObsidian = theme === "obsidian";
  const t = useTranslations();
  const pathname = usePathname();
  const cleanPathname = stripLocaleFromPathname(pathname || "/");
  const locale = getLocaleFromPathname(pathname || "") || defaultLocale;
  const localizedHref = (href: string) => localizeMarketingHref(locale, href);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("platform");
  const [email, setEmail] = useState<string | null>(null);
  const [platformMenuOpen, setPlatformMenuOpen] = useState(false);
  const platformCloseTimerRef = useRef<number | null>(null);

  function openPlatformMenu() {
    if (platformCloseTimerRef.current) {
      window.clearTimeout(platformCloseTimerRef.current);
      platformCloseTimerRef.current = null;
    }
    setPlatformMenuOpen(true);
  }

  function schedulePlatformMenuClose() {
    if (platformCloseTimerRef.current) window.clearTimeout(platformCloseTimerRef.current);
    platformCloseTimerRef.current = window.setTimeout(() => {
      setPlatformMenuOpen(false);
      platformCloseTimerRef.current = null;
    }, 180);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (platformCloseTimerRef.current) window.clearTimeout(platformCloseTimerRef.current);
    };
  }, []);

  useEffect(() => {
    let mounted = true;
    const supabase = createBrowserSupabaseClient();
    supabase.auth.getUser().then(({ data }) => {
      if (mounted) setEmail(data.user?.email ?? null);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user?.email ?? null);
    });
    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (cleanPathname !== "/") return;

    const ids = ["platform", "providers", "pricing"];
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0.2, 0.4, 0.65] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });

    return () => obs.disconnect();
  }, [cleanPathname]);

  return (
    <header
      className={`sticky top-2 z-20 mb-4 rounded-[1.35rem] border px-3 py-2.5 transition-all duration-300 sm:top-4 sm:mb-8 sm:rounded-[2rem] sm:px-6 sm:py-4 md:px-8 ${
        isObsidian
          ? scrolled
            ? "border-[#e9c46a]/40 bg-[var(--ob-nav-bg-scrolled)] text-[var(--ob-fg)] shadow-[var(--ob-shadow)] backdrop-blur-md"
            : "border-[var(--ob-line)] bg-[var(--ob-nav-bg)] text-[var(--ob-fg)] shadow-[var(--ob-shadow)] backdrop-blur-md"
          : scrolled
            ? "border-[#b6c8ff] bg-white/[0.94] shadow-xl shadow-black/10 backdrop-blur"
            : "border-[#a8d8ff] bg-white/[0.86] shadow-lg shadow-black/5"
      }`}
    >
      <div className="flex items-center justify-between gap-2 sm:gap-5">
        <div className={`flex min-w-0 items-center gap-3 sm:gap-4 ${compact ? "xl:gap-5" : "lg:gap-6"}`}>
          <Link
            href={localizedHref("/")}
            onClick={() => trackEvent("nav_clicked", { item: "logo", target: "/" })}
            className={`flex shrink-0 items-center gap-2 font-black leading-none tracking-tight sm:gap-2.5 sm:text-3xl ${
              isObsidian ? "text-lg text-[var(--ob-fg)]" : "text-xl"
            }`}
          >
            <BrandMark
              sizes="(min-width: 640px) 40px, 32px"
              alt=""
              width={40}
              height={40}
              className="h-8 w-8 shrink-0 rounded-[10px] object-cover shadow-[0_7px_18px_rgba(16,130,101,0.18)] sm:h-10 sm:w-10 sm:rounded-[13px]"
            />
            <span className={compact ? "max-[479px]:sr-only" : "max-[459px]:sr-only"}>{t("nav.logo")}</span>
          </Link>
          <span className={`hidden h-7 w-px ${isObsidian ? "bg-[var(--ob-line)]" : "bg-black/[0.12]"} ${compact ? "xl:block" : "lg:block"}`} />
          <nav className={`hidden items-center gap-4 whitespace-nowrap text-[15px] font-bold xl:gap-6 ${isObsidian ? "text-[var(--ob-mute)]" : "text-[#2f2f32]"} ${compact ? "xl:flex" : "lg:flex"}`}>
            <div onMouseEnter={openPlatformMenu} onMouseLeave={schedulePlatformMenuClose}>
              <a
                onClick={() => trackEvent("nav_clicked", { item: "platform", target: "/#platform" })}
                className={`rounded-full px-4 py-2 transition ${
                  isObsidian
                    ? `${platformMenuOpen ? "bg-[var(--ob-surface)] text-[var(--ob-accent-gold)]" : "hover:text-[var(--ob-fg)]"} ${cleanPathname === "/" && active === "platform" ? "text-[var(--ob-fg)]" : ""}`
                    : `${platformMenuOpen ? "bg-[#e8f7ff]" : ""} ${cleanPathname === "/" && active === "platform" ? "text-[#111]" : ""}`
                }`}
                href={localizedHref("/#platform")}
              >
                {t("nav.platform")}
              </a>
              {platformMenuOpen ? (
                <div
                  onMouseEnter={openPlatformMenu}
                  onMouseLeave={schedulePlatformMenuClose}
                  className="pointer-events-auto absolute left-6 right-6 top-full z-50 pt-2 opacity-100 transition duration-150"
                >
                  <div
                    className={`overflow-hidden rounded-[2rem] border ${
                      isObsidian
                        ? "border-[#e9c46a]/40 bg-[var(--ob-nav-menu-bg)] shadow-[var(--ob-shadow)]"
                        : "border-[#08bff1] bg-white shadow-[0_28px_90px_rgba(15,23,42,0.16)]"
                    }`}
                  >
                    <div className="grid gap-10 px-8 py-8 xl:grid-cols-[0.8fr_1.2fr]">
                      <div>
                        <p className={`text-xs font-black uppercase tracking-[0.16em] ${isObsidian ? "text-[var(--ob-accent-gold)]" : "text-[#303238]"}`}>{t("nav.products")}</p>
                        <div className={`mt-6 space-y-5 border-t pt-5 ${isObsidian ? "border-[var(--ob-line)]" : "border-[#1dc9ff]"}`}>
                          <Link
                            href="/studio?view=home"
                            prefetch={false}
                            className={`block rounded-2xl px-5 py-4 text-white ${
                              isObsidian
                                ? "bg-gradient-to-br from-[#264653] via-[#195e56] to-[#a43316] shadow-[0_18px_38px_rgba(8,14,17,0.28)]"
                                : "bg-[linear-gradient(120deg,#10bff3,#a3adff_58%,#f29df7)] shadow-[0_18px_38px_rgba(16,191,243,0.24)]"
                            }`}
                          >
                            <span className={`rounded-full px-3 py-1 text-[11px] font-black uppercase tracking-[0.12em] ${isObsidian ? "bg-[#e9c46a] text-[#0f1c22]" : "border border-white/35 bg-white/15"}`}>{t("nav.featured")}</span>
                            <span className="mt-3 block text-xl font-black text-[#faf3e1]">{t("nav.creativeToolkit")}</span>
                            <span className="mt-1 block text-sm font-semibold text-[#faf3e1]/85">{t("nav.creativeToolkitDescription")}</span>
                          </Link>
                          {[
                            [t("nav.imageStudio"), t("nav.imageStudioDescription"), "/studio?mode=image&workflow=text-to-image"],
                            [t("nav.videoStudio"), t("nav.videoStudioDescription"), "/studio?mode=video&workflow=text-to-video"],
                            [t("nav.audioGenerator"), t("nav.audioGeneratorDescription"), "/studio?mode=audio&workflow=text-to-music&provider=minimax-music-2.6"],
                            [t("nav.projects"), t("nav.projectsDescription"), "/studio?view=projects"]
                          ].map(([title, body, href]) => (
                            <Link key={title} href={href} prefetch={false} className={`block rounded-2xl px-4 py-2 transition ${isObsidian ? "hover:bg-[var(--ob-surface)]" : "hover:bg-[#f3f8ff]"}`}>
                              <span className={`block text-lg font-black ${isObsidian ? "text-[var(--ob-fg)]" : "text-[#202124]"}`}>{title}</span>
                              <span className={`mt-1 block text-sm font-semibold ${isObsidian ? "text-[var(--ob-mute)]" : "text-[#6b7280]"}`}>{body}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className={`text-xs font-black uppercase tracking-[0.16em] ${isObsidian ? "text-[var(--ob-accent-gold)]" : "text-[#303238]"}`}>{t("nav.create")}</p>
                        <div className={`mt-6 grid gap-x-10 gap-y-5 border-t pt-7 md:grid-cols-2 ${isObsidian ? "border-[var(--ob-line)]" : "border-[#1dc9ff]"}`}>
                          {[
                            [t("nav.textToImage"), t("nav.textToImageDescription"), "/studio?mode=image&workflow=text-to-image"],
                            [t("nav.imageToImage"), t("nav.imageToImageDescription"), "/studio?mode=image&workflow=image-to-image&provider=nano-banana-image"],
                            [t("nav.imageEnhance"), t("nav.imageEnhanceDescription"), "/studio?mode=image&workflow=enhance-cleanup&provider=topaz-image"],
                            [t("nav.backgroundRemove"), t("nav.backgroundRemoveDescription"), "/studio?mode=image&workflow=background-remove&provider=bria-background-remove"],
                            [t("nav.textToVideo"), t("nav.textToVideoDescription"), "/studio?mode=video&workflow=text-to-video"],
                            [t("nav.imageToVideo"), t("nav.imageToVideoDescription"), "/studio?mode=video&workflow=image-to-video"],
                            [t("nav.textToAudio"), t("nav.textToAudioDescription"), "/studio?mode=audio&workflow=text-to-audio&provider=elevenlabs-tts"],
                            [
                              (NAV_FEATURED_COPY[locale] ?? NAV_FEATURED_COPY.en).kling45Title,
                              (NAV_FEATURED_COPY[locale] ?? NAV_FEATURED_COPY.en).kling45Desc,
                              locale === defaultLocale ? "/video/kling-4-5" : `/${locale}/video/kling-4-5`
                            ],
                            [
                              (NAV_FEATURED_COPY[locale] ?? NAV_FEATURED_COPY.en).happyWanTitle,
                              (NAV_FEATURED_COPY[locale] ?? NAV_FEATURED_COPY.en).happyWanDesc,
                              locale === defaultLocale ? "/video/happy-wan" : `/${locale}/video/happy-wan`
                            ],
                            [
                              "Meta Muse Image 2",
                              (NAV_FEATURED_COPY[locale] ?? NAV_FEATURED_COPY.en).museImage2Desc,
                              locale === defaultLocale ? "/image/muse-image-2" : `/${locale}/image/muse-image-2`
                            ],
                            [
                              "Meta Muse Video 2",
                              (NAV_FEATURED_COPY[locale] ?? NAV_FEATURED_COPY.en).museVideo2Desc,
                              locale === defaultLocale ? "/video/muse-video-2" : `/${locale}/video/muse-video-2`
                            ],
                            [
                              (NAV_FEATURED_COPY[locale] ?? NAV_FEATURED_COPY.en).translatorTitle,
                              (NAV_FEATURED_COPY[locale] ?? NAV_FEATURED_COPY.en).translatorDesc,
                              "/video/seed-audio-1-5"
                            ]
                          ].map(([title, body, href]) => (
                            <Link key={title} href={href} prefetch={false} className={`block rounded-2xl px-4 py-3 transition ${isObsidian ? "hover:bg-[var(--ob-surface)]" : "hover:bg-[#f7fbff]"}`}>
                              <span className={`block text-lg font-black ${isObsidian ? "text-[var(--ob-fg)]" : "text-[#202124]"}`}>{title}</span>
                              <span className={`mt-1 block text-sm font-semibold ${isObsidian ? "text-[var(--ob-mute)]" : "text-[#6b7280]"}`}>{body}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                    <Link
                      href={localizedHref("/price")}
                      prefetch={false}
                      className={`flex items-center justify-between px-8 py-5 ${
                        isObsidian
                          ? "bg-gradient-to-r from-[#2a9d8f] via-[#e9c46a] to-[#f4a261] text-[#0f1c22]"
                          : "bg-[linear-gradient(90deg,#10bff3,#9cb3ff_58%,#f29df7)] text-white"
                      }`}
                    >
                      <span>
                        <span className={`rounded-full px-4 py-1 text-xs font-black uppercase tracking-[0.14em] ${isObsidian ? "bg-[#0f1c22]/15 text-[#0f1c22]" : "border border-white/40 bg-white/15"}`}>{t("nav.payAsYouGo")}</span>
                        <span className="ml-5 text-xl font-black">{t("nav.creditPacksForIndividuals")}</span>
                      </span>
                      <span className="text-2xl font-black">-&gt;</span>
                    </Link>
                  </div>
                </div>
              ) : null}
            </div>
            <a onClick={() => trackEvent("nav_clicked", { item: "providers", target: "/#providers" })} className={isObsidian ? (cleanPathname === "/" && active === "providers" ? "text-[var(--ob-accent-gold)]" : "transition hover:text-[var(--ob-fg)]") : cleanPathname === "/" && active === "providers" ? "text-[#111]" : ""} href={localizedHref("/#providers")}>{t("nav.providers")}</a>
            <Link prefetch={false} onClick={() => trackEvent("nav_clicked", { item: "gallery", target: "/gallery" })} className={isObsidian ? (pathname?.startsWith("/gallery") ? "text-[var(--ob-accent-gold)]" : "transition hover:text-[var(--ob-fg)]") : pathname?.startsWith("/gallery") ? "text-[#111]" : ""} href="/gallery">{t("nav.gallery")}</Link>
            <Link onClick={() => trackEvent("nav_clicked", { item: "pricing", target: "/price" })} className={isObsidian ? (cleanPathname.startsWith("/price") || cleanPathname.startsWith("/billing") || (cleanPathname === "/" && active === "pricing") ? "text-[var(--ob-accent-gold)]" : "transition hover:text-[var(--ob-fg)]") : cleanPathname.startsWith("/price") || cleanPathname.startsWith("/billing") || (cleanPathname === "/" && active === "pricing") ? "text-[#111]" : ""} href={localizedHref("/price")}>{t("nav.pricing")}</Link>
          </nav>
        </div>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          {email ? (
            <>
              {!compact ? <p className={`hidden max-w-[160px] truncate text-xs font-semibold 2xl:block ${isObsidian ? "text-[var(--ob-mute)]" : "text-[#5f6779]"}`}>{email}</p> : null}
              <button
                onClick={async () => {
                  const supabase = createBrowserSupabaseClient();
                  await supabase.auth.signOut();
                }}
                className={`hidden rounded-full border px-4 py-2 text-sm font-bold sm:inline-flex ${
                  isObsidian
                    ? "border-[var(--ob-line)] text-[var(--ob-fg)] transition hover:border-[#e9c46a]"
                    : "border-black/10 text-[#1d1d1f]"
                }`}
              >
                {t("nav.logout")}
              </button>
              <Link
                href="/studio?view=projects"
                onClick={() => trackEvent("nav_clicked", { item: "projects", target: "/studio?view=projects" })}
                className={`hidden rounded-full border px-4 py-2 text-sm font-bold md:inline-flex ${
                  isObsidian
                    ? "border-[var(--ob-line)] text-[var(--ob-fg)] transition hover:border-[#e9c46a]"
                    : "border-black/10 text-[#1d1d1f]"
                }`}
              >
                {t("nav.projects")}
              </Link>
              {isObsidian ? <HomeThemeToggle locale={locale} /> : null}
              <LanguageSwitcher theme={theme} />
              {!compact ? <Link href={localizedHref("/price")} onClick={() => trackEvent("nav_clicked", { item: "pricing", target: "/price" })} className={`hidden rounded-full border px-4 py-2 text-sm font-bold md:inline-flex lg:hidden ${isObsidian ? "border-[var(--ob-line)] text-[var(--ob-fg)]" : "border-black/10 text-[#1d1d1f]"}`}>
                {t("nav.pricing")}
              </Link> : null}
              <Link
                href="/studio?view=home"
                onClick={() => trackEvent("nav_clicked", { item: "open_studio", target: "/studio?view=home" })}
                className={`inline-flex items-center justify-center whitespace-nowrap px-3.5 py-2 text-center text-xs font-black leading-none transition-transform duration-150 active:scale-[0.97] sm:px-5 sm:py-2.5 sm:text-sm ${
                  isObsidian
                    ? "min-h-[36px] rounded-full bg-[#e9c46a] text-[#0f1c22] shadow-[0_10px_24px_rgba(233,196,106,0.28)] hover:bg-[#edd086]"
                    : "rounded-2xl bg-[#0b0b0d] text-white"
                }`}
              >
                <span className="sm:hidden">{t("nav.studio")}</span>
                <span className="hidden sm:inline">{t("nav.openStudio")}</span>
              </Link>
            </>
          ) : (
            <>
              {isObsidian ? <HomeThemeToggle locale={locale} /> : null}
              <LanguageSwitcher theme={theme} />
              <AuthLink
                href={localizedHref("/auth?next=%2Fstudio%3Fview%3Dhome")}
                authOptions={{ redirectOnSuccess: cleanPathname === "/" }}
                onClick={() => trackEvent("nav_clicked", { item: "sign_in", target: "/auth" })}
                className={`inline-flex items-center justify-center whitespace-nowrap rounded-full border px-2.5 py-1.5 text-center text-xs font-bold leading-none sm:px-4 sm:py-2 sm:text-sm ${
                  isObsidian
                    ? "min-h-[36px] min-w-[44px] border-[var(--ob-line)] text-[var(--ob-fg)] transition hover:border-[#e9c46a] hover:text-[var(--ob-accent-gold)]"
                    : "border-black/10 text-[#1d1d1f]"
                }`}
              >
                {t("nav.login")}
              </AuthLink>
              <Link
                href="/studio?view=home"
                prefetch={false}
                onClick={() => trackEvent("nav_clicked", { item: "open_studio", target: "/studio?view=home" })}
                className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap px-3 py-2 text-center text-xs font-black leading-none transition-transform duration-150 active:scale-[0.97] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm ${
                  isObsidian
                    ? "min-h-[36px] rounded-full bg-[#e9c46a] text-[#0f1c22] shadow-[0_10px_24px_rgba(233,196,106,0.28)] hover:bg-[#edd086]"
                    : "rounded-2xl bg-[#0b0b0d] text-white"
                }`}
              >
                <span className="sm:hidden">{t("nav.studio")}</span>
                <span className="hidden sm:inline">{t("nav.openStudio")}</span>
                <span aria-hidden="true" className="hidden sm:inline">-&gt;</span>
              </Link>
            </>
          )}
        </div>
      </div>

      {isObsidian ? (
        <nav
          aria-label={t("nav.platform")}
          className="ob-no-scrollbar mt-2.5 flex items-center gap-2 overflow-x-auto border-t border-[var(--ob-line)] pt-2.5 text-xs font-bold lg:hidden"
        >
          <a
            href={localizedHref("/#platform")}
            onClick={() => trackEvent("nav_clicked", { item: "platform", target: "/#platform" })}
            className="ob-chip shrink-0 px-3 py-1.5 whitespace-nowrap"
          >
            {t("nav.platform")}
          </a>
          <a
            href={localizedHref("/#providers")}
            onClick={() => trackEvent("nav_clicked", { item: "providers", target: "/#providers" })}
            className="ob-chip shrink-0 px-3 py-1.5 whitespace-nowrap"
          >
            {t("nav.providers")}
          </a>
          <Link
            href="/gallery"
            prefetch={false}
            onClick={() => trackEvent("nav_clicked", { item: "gallery", target: "/gallery" })}
            className="ob-chip shrink-0 px-3 py-1.5 whitespace-nowrap"
          >
            {t("nav.gallery")}
          </Link>
          <Link
            href={localizedHref("/price")}
            onClick={() => trackEvent("nav_clicked", { item: "pricing", target: "/price" })}
            className="ob-chip shrink-0 px-3 py-1.5 whitespace-nowrap"
          >
            {t("nav.pricing")}
          </Link>
          {email ? (
            <Link
              href="/studio?view=projects"
              onClick={() => trackEvent("nav_clicked", { item: "projects", target: "/studio?view=projects" })}
              className="ob-chip shrink-0 px-3 py-1.5 whitespace-nowrap md:hidden"
            >
              {t("nav.projects")}
            </Link>
          ) : null}
        </nav>
      ) : null}
    </header>
  );
}
