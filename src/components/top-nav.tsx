"use client";

import { AuthLink } from "./auth-link";
import Link from "next/link";
import {BrandMark} from "./brand-mark";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { HomeThemeToggle } from "./home-theme-toggle";
import { LanguageSwitcher } from "./language-switcher";
import { defaultLocale, getLocaleFromPathname, localizeMarketingHref, stripLocaleFromPathname } from "../i18n/routing";
import { trackEvent } from "../lib/analytics";
import { createBrowserSupabaseClient } from "../lib/supabase-client";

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
            ? "border-[#b6c8ff] bg-white/94 shadow-xl shadow-black/10 backdrop-blur"
            : "border-[#a8d8ff] bg-white/86 shadow-lg shadow-black/5"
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
          <span className={`hidden h-7 w-px ${isObsidian ? "bg-[var(--ob-line)]" : "bg-black/12"} ${compact ? "xl:block" : "lg:block"}`} />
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
                              locale === "zh-CN" ? "HappyWan · 45秒视频" : locale === "zh-TW" ? "HappyWan · 45秒影片" : "HappyWan · 45s Video",
                              locale === "zh-CN"
                                ? "阿里 ATH 最长 45 秒视频直出，原生音画同步 · 5 折延续至 1 月 14 日"
                                : locale === "zh-TW"
                                  ? "阿里 ATH 最長 45 秒影片直出，原生影音同步 · 5 折延續至 1 月 14 日"
                                  : "Alibaba ATH up to 45s single-pass video with native audio · 50% OFF through Jan 14",
                              locale === defaultLocale ? "/video/happy-wan" : `/${locale}/video/happy-wan`
                            ],
                            [
                              locale === "zh-CN" ? "Meta Muse Image 2" : locale === "zh-TW" ? "Meta Muse Image 2" : "Meta Muse Image 2",
                              locale === "zh-CN"
                                ? "Meta 写实摄影、精准文字排版与 10 图参考编辑 · 每张 3 积分"
                                : locale === "zh-TW"
                                  ? "Meta 寫實攝影、精準文字排版與 10 圖參考編輯 · 每張 3 點數"
                                  : "Meta photorealistic AI image generator, sharp typography & 10-ref editing · 3 credits/image",
                              locale === defaultLocale ? "/image/muse-image-2" : `/${locale}/image/muse-image-2`
                            ],
                            [
                              locale === "zh-CN" ? "Meta Muse Video 2" : locale === "zh-TW" ? "Meta Muse Video 2" : "Meta Muse Video 2",
                              locale === "zh-CN"
                                ? "Meta 原生音画同步 4–30 秒视频，20 图 + 5 音频参考 · 5 折至 1 月 1 日"
                                : locale === "zh-TW"
                                  ? "Meta 原生影音同步 4–30 秒影片，20 圖 + 5 音訊參考 · 5 折至 1 月 1 日"
                                  : "Meta 4–30s synchronized-audio video with 20 image + 5 audio refs · 50% OFF through Jan 1",
                              locale === defaultLocale ? "/video/muse-video-2" : `/${locale}/video/muse-video-2`
                            ],
                            ["AI Video Translator", "Dub videos into 30 languages with Seed Audio 1.5", "/video/seed-audio-1-5"]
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
