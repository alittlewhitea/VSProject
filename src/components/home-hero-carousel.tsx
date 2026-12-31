"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { AuthLink } from "./auth-link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { defaultLocale, getLocaleFromPathname, localizeMarketingHref } from "../i18n/routing";
import { trackEvent } from "../lib/analytics";
import { ViewportVideo } from "./viewport-video";
import { GoogleIcon } from "./google-icon";
import googleStyles from "./google-sign-in.module.css";

type HomeHeroCarouselProps = {
  images?: string[];
};

const HERO_VIDEO_SRC = "https://media.dreamface.io/videos/Dreamface_home_ios.mp4";
const HERO_POSTER_SRC = "/images/home-hero-poster.webp";
const HERO_SIDE_POSTER_SRC = "/images/home-hero-poster-side.webp";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h13" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function HomeHeroCarousel(_props: HomeHeroCarouselProps) {
  const t = useTranslations();
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname || "") || defaultLocale;
  const localizedHref = (href: string) => localizeMarketingHref(locale, href);

  const sectionRef = useRef<HTMLElement | null>(null);
  const blobARef = useRef<HTMLDivElement | null>(null);
  const blobBRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const sideRef = useRef<HTMLDivElement | null>(null);
  const hudRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const transition = "transform 600ms cubic-bezier(0.22, 1, 0.36, 1)";
    const targets = [blobARef.current, blobBRef.current, frameRef.current, sideRef.current, hudRef.current];
    targets.forEach((el) => {
      if (el) el.style.transition = transition;
    });

    const onMove = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;

      if (blobARef.current) {
        blobARef.current.style.transform = `translate3d(${(nx * 26).toFixed(1)}px, ${(ny * 22).toFixed(1)}px, 0)`;
      }
      if (blobBRef.current) {
        blobBRef.current.style.transform = `translate3d(${(-nx * 30).toFixed(1)}px, ${(-ny * 24).toFixed(1)}px, 0)`;
      }
      if (frameRef.current) {
        frameRef.current.style.transform = `perspective(1000px) translate3d(${(nx * 9).toFixed(1)}px, ${(ny * 7).toFixed(1)}px, 0) rotateX(${(-ny * 2.8).toFixed(2)}deg) rotateY(${(nx * 3.6).toFixed(2)}deg)`;
      }
      if (sideRef.current) {
        sideRef.current.style.transform = `translate3d(${(nx * 16).toFixed(1)}px, ${(ny * 14).toFixed(1)}px, 0) rotate(5deg)`;
      }
      if (hudRef.current) {
        hudRef.current.style.transform = `translate3d(${(nx * 10).toFixed(1)}px, ${(ny * 8).toFixed(1)}px, 0)`;
      }
    };

    const onLeave = () => {
      if (blobARef.current) blobARef.current.style.transform = "translate3d(0, 0, 0)";
      if (blobBRef.current) blobBRef.current.style.transform = "translate3d(0, 0, 0)";
      if (frameRef.current) frameRef.current.style.transform = "perspective(1000px) translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)";
      if (sideRef.current) sideRef.current.style.transform = "translate3d(0, 0, 0) rotate(5deg)";
      if (hudRef.current) hudRef.current.style.transform = "translate3d(0, 0, 0)";
    };

    section.addEventListener("pointermove", onMove, { passive: true });
    section.addEventListener("pointerleave", onLeave);
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{ background: "var(--ob-hero-bg)" }}
      className="relative overflow-hidden rounded-[2rem] border border-[var(--ob-line)] shadow-[var(--ob-shadow)] sm:rounded-[2.5rem]"
    >
      <div ref={blobARef} className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="ob-blob -left-24 top-8 h-72 w-72 bg-[#2a9d8f] sm:h-96 sm:w-96" />
      </div>
      <div ref={blobBRef} className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="ob-blob -bottom-16 right-4 h-72 w-72 bg-[#e76f51] sm:h-80 sm:w-80" style={{ animationDelay: "-6s" }} />
      </div>

      <div className="relative grid items-center gap-6 px-4 py-6 sm:gap-10 sm:px-8 sm:py-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:px-12 lg:py-14">
        <div className="min-w-0 w-full max-w-2xl">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--ob-line)] bg-[var(--ob-chip-bg)] px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-[var(--ob-accent-gold)] uppercase backdrop-blur sm:px-3.5 sm:py-1.5 sm:text-xs">
            <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-[#e9c46a] to-[#e76f51]" aria-hidden="true" />
            <span className="truncate">{t("nav.creativeToolkit")}</span>
          </div>

          <h1 className="mt-4 break-words text-[clamp(2.1rem,9vw,4.1rem)] font-black leading-[1.05] tracking-[-0.04em] text-[var(--ob-fg)] sm:mt-5 lg:text-[clamp(3.6rem,5.4vw,6.2rem)] lg:leading-[0.98] lg:tracking-[-0.045em]">
            <span className="block">{t("hero.titleLine1")}</span>
            <span className="ob-grad mt-1 block">{t("hero.titleLine2")}</span>
          </h1>

          <p className="mt-4 max-w-xl text-[15px] font-medium leading-6 text-[var(--ob-mute)] sm:mt-7 sm:text-lg sm:leading-8">
            {t("hero.subtitle")}
          </p>

          <div className="mt-6 grid w-full min-w-0 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
            <AuthLink
              provider="google"
              authOptions={{ redirectOnSuccess: true }}
              data-home-google-sign-in
              href={localizedHref("/auth?provider=google&next=%2Fstudio%3Fview%3Dhome")}
              onClick={() => trackEvent("hero_slide_clicked", { slide: "heygen_style_home", target: "/auth", item: "google_signup" })}
              className={googleStyles.button}
            >
              <GoogleIcon />
              {t("hero.ctaGoogle")}
            </AuthLink>
            <Link
              href="/studio?view=home"
              prefetch={false}
              data-home-try-studio
              onClick={() => trackEvent("hero_slide_clicked", { slide: "heygen_style_home", target: "/studio?view=home", item: "get_started" })}
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-3 rounded-full bg-[#e9c46a] px-6 py-3 text-center text-sm font-black text-[#0f1c22] shadow-[0_18px_38px_rgba(233,196,106,0.28)] transition hover:-translate-y-0.5 hover:bg-[#edd086] sm:w-auto sm:px-7 sm:text-base"
            >
              <span>{t("hero.ctaPrimary")}</span>
              <span className="shrink-0"><ArrowIcon /></span>
            </Link>
          </div>

          <div className="ob-no-scrollbar mt-5 flex w-full min-w-0 gap-2 overflow-x-auto pb-0.5 sm:mt-8 sm:flex-wrap sm:overflow-visible">
            {[
              { label: t("nav.textToImage"), href: "/studio?mode=image&workflow=text-to-image" },
              { label: t("nav.textToVideo"), href: "/studio?mode=video&workflow=text-to-video" },
              { label: t("nav.imageToVideo"), href: "/studio?mode=video&workflow=image-to-video" },
              { label: t("nav.textToAudio"), href: "/studio?mode=audio&workflow=text-to-audio&provider=elevenlabs-tts" }
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                className="ob-chip shrink-0 whitespace-nowrap px-3.5 py-1.5 text-xs font-semibold sm:text-sm"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="relative mx-auto min-w-0 w-full max-w-[580px] py-1 lg:py-4">
          <div
            ref={frameRef}
            className="relative aspect-[4/3] overflow-hidden rounded-[22px] border border-[var(--ob-line)] bg-[var(--ob-media-bg)] shadow-[var(--ob-shadow)] will-change-transform sm:aspect-[5/4] sm:rounded-[28px]"
          >
            <img
              src={HERO_POSTER_SRC}
              alt="DreamFace AI creative video preview"
              width={720}
              height={1280}
              fetchPriority="high"
              decoding="sync"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <ViewportVideo
              src={HERO_VIDEO_SRC}
              deferUntilIdle
              className="relative h-full w-full object-cover"
              muted
              loop
              playsInline
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(15,28,34,0.16)_0%,transparent_24%,transparent_72%,rgba(15,28,34,0.46)_100%)]"
            />

            <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2 text-[11px] font-bold text-[#faf3e1] sm:inset-x-4 sm:top-4 sm:text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0f1c22]/55 px-2.5 py-1 backdrop-blur sm:px-3">
                <span className="h-2 w-2 rounded-full bg-[#2a9d8f]" />
                {t("nav.videoStudio")}
              </span>
              <span className="rounded-full border border-white/20 bg-[#0f1c22]/55 px-2.5 py-1 font-mono text-[10px] tracking-wide text-[#e9c46a] backdrop-blur sm:px-3 sm:text-[11px]">
                4K · AI
              </span>
            </div>

            <div
              ref={hudRef}
              className="pointer-events-none absolute inset-x-3 bottom-3 rounded-xl border border-white/20 bg-[#0f1c22]/[0.62] p-2.5 backdrop-blur-md sm:inset-x-4 sm:bottom-4 sm:rounded-2xl sm:p-3.5"
            >
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#faf3e1] sm:gap-3 sm:text-sm">
                <span className="truncate">{t("nav.textToVideoDescription")}</span>
                <span className="shrink-0 rounded-full border border-[#2a9d8f]/50 bg-[#2a9d8f]/35 px-2 py-0.5 text-[10px] font-bold text-[#9cf5e8] sm:px-2.5 sm:text-[11px]">
                  HD
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/15 sm:mt-2.5">
                <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#2a9d8f] via-[#e9c46a] to-[#e76f51]" />
              </div>
            </div>
          </div>

          <div
            ref={sideRef}
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 top-14 hidden h-40 w-28 rotate-[5deg] overflow-hidden rounded-2xl border border-[#e9c46a]/45 bg-[#172b32] shadow-[0_24px_52px_rgba(8,14,17,0.58)] sm:block lg:-right-5 lg:top-16 lg:h-48 lg:w-32"
          >
            <img
              src={HERO_SIDE_POSTER_SRC}
              alt=""
              width={256}
              height={256}
              decoding="async"
              className="h-full w-full scale-110 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
