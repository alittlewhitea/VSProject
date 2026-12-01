"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import homeSlidesCatalog from "../../../public/data/studio-home-template-slides.json";
import type { Locale } from "../../i18n/routing";
import { navigateStudio } from "../../lib/studio-navigation";
import { studioAppsCopy } from "./studio-apps-i18n";
import { StudioIcon } from "./studio-navigation";
import { studioTemplateCategoryLabel } from "./studio-template-labels";
import styles from "./studio-home-template-carousel.module.css";

type Slide = { id: string; category: string; label: string; title: string; imageUrl?: string; videoUrl?: string; posterUrl?: string; href?: string };
type Translate = (key: string) => string;

const INITIAL_SLIDES: Slide[] = Array.isArray(homeSlidesCatalog.items) ? (homeSlidesCatalog.items as Slide[]) : [];

const R2_CAROUSEL_POSTER_BY_ID: Record<string, string> = {
  "5c8a57f4-8339-5570-bb75-c68c722890a8": "https://media.dreamface.io/images/studio-carousel-product-shot-360.webp",
  "6089a97b-4e49-43ed-9338-09a9c63e2783": "https://media.dreamface.io/images/studio-carousel-motion-360.webp",
  "c9f0c947-946a-4e15-b124-b7031b432434": "https://media.dreamface.io/images/studio-carousel-ugc-360.webp",
  "a9af9e6c-f2ca-4bc6-8681-bb8e132a0af3": "https://media.dreamface.io/images/studio-carousel-tiktok-360.webp",
  "dreamface-pet-sing-dance-kittens": "https://media.dreamface.io/images/studio-carousel-pet-sing-dance-360.webp",
  "a7959412-402f-50a6-8388-675b190e4f71": "https://media.dreamface.io/images/studio-carousel-ads-360.webp",
  "3e34adf9-05aa-5196-9bd5-1828f143a5c5": "https://media.dreamface.io/images/studio-carousel-posters-360.webp",
  "580b26c1-9f92-57a2-b8b7-749043a43931": "https://media.dreamface.io/images/studio-carousel-marketplace-360.webp"
};

function slidePosterSrc(slide: Slide): string | undefined {
  const r2 = R2_CAROUSEL_POSTER_BY_ID[slide.id];
  if (r2) return r2;
  const fallback = slide.posterUrl || slide.imageUrl;
  return fallback?.replace("/width=1080,", "/width=360,");
}

function useCarouselInteractionReady() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (ready) return;
    let firstMouseX: number | null = null;
    let firstMouseY: number | null = null;

    const unlock = () => {
      setReady(true);
    };
    const onScroll = () => {
      if (window.scrollY > 40) unlock();
    };
    const onMouseMove = (event: MouseEvent) => {
      if (firstMouseX === null || firstMouseY === null) {
        firstMouseX = event.clientX;
        firstMouseY = event.clientY;
        return;
      }
      if (Math.hypot(event.clientX - firstMouseX, event.clientY - firstMouseY) > 24) {
        unlock();
      }
    };

    window.addEventListener("pointerdown", unlock, { passive: true, once: true });
    window.addEventListener("touchstart", unlock, { passive: true, once: true });
    window.addEventListener("keydown", unlock, { once: true });
    window.addEventListener("wheel", unlock, { passive: true, once: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("wheel", unlock);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [ready]);

  return [ready, setReady] as const;
}

function CarouselVideo({ slide }: { slide: Slide }) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const video = ref.current;
    if (!video || !slide.videoUrl) return;
    let visible = false;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const release = () => {
      video.pause();
      if (video.hasAttribute("src")) {
        video.removeAttribute("src");
        video.load();
      }
      setPlaying(false);
    };
    const sync = () => {
      if (!visible || document.hidden || motion.matches) { release(); return; }
      if (!video.hasAttribute("src")) video.src = slide.videoUrl!;
      void video.play().catch(() => undefined);
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
      release();
    };
  }, [slide.videoUrl]);
  return (
    <video
      ref={ref}
      data-carousel-video
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      className={playing ? `${styles.carouselVideo} ${styles.carouselVideoReady}` : styles.carouselVideo}
      onPlaying={() => setPlaying(true)}
    />
  );
}

export default function StudioHomeTemplateCarousel({ translate, locale = "en" }: { translate: Translate; locale?: Locale }) {
  const slides = INITIAL_SLIDES;
  const [activeCategory, setActiveCategory] = useState("pet-sing-dance");
  const [interactionReady, setInteractionReady] = useCarouselInteractionReady();
  const resolvedActive = slides.findIndex(slide => slide.category === activeCategory);
  const active = resolvedActive >= 0 ? resolvedActive : Math.max(0, slides.findIndex(slide => slide.category === "tiktok"));
  const appsCopy = studioAppsCopy(locale);
  const slideLabel = (slide: Slide) =>
    slide.category === "pet-sing-dance" ? appsCopy.petAppTitle : studioTemplateCategoryLabel(translate, slide.category);

  const move = (delta: number) => {
    setInteractionReady(true);
    setActiveCategory(category => {
      const index = Math.max(0, slides.findIndex(slide => slide.category === category));
      return slides[(index + delta + slides.length) % slides.length].category;
    });
  };
  const half = Math.floor(slides.length / 2);

  return <section data-home-template-carousel data-active-category={slides[active]?.category} className={styles.carousel} aria-roledescription="carousel" aria-label={translate("studio.templates.title")} onKeyDown={event => {
    if (event.altKey || event.ctrlKey || event.metaKey || !slides.length) return;
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); move((event.key === "ArrowRight" ? 1 : -1) * (rtl ? -1 : 1)); }
  }}>
    <div className={styles.stage}>
      {slides.map((slide, index) => {
        const distance = (index - active + slides.length + half) % slides.length - half;
        if (Math.abs(distance) > 2) return null;
        const isCenter = distance === 0;
        const isEdge = Math.abs(distance) === 2;
        const label = slideLabel(slide);
        const posterSrc = slidePosterSrc(slide);
        return <button
          type="button"
          key={slide.id}
          data-carousel-category={slide.category}
          data-carousel-edge={isEdge ? "true" : undefined}
          aria-label={label}
          aria-pressed={isCenter}
          onClick={() => {
            setInteractionReady(true);
            if (isCenter && slide.href) { navigateStudio(slide.href); return; }
            setActiveCategory(slide.category);
          }}
          className={styles.card}
          style={{ "--offset": distance, "--scale": 1 - Math.abs(distance) * .12, zIndex: 3 - Math.abs(distance) } as CSSProperties}
        >
          {posterSrc ? (
            <img
              src={posterSrc}
              alt=""
              width={230}
              height={230}
              loading={isEdge ? "lazy" : "eager"}
              fetchPriority={isCenter ? "high" : undefined}
              decoding="async"
            />
          ) : null}
          {isCenter && interactionReady && slide.videoUrl ? <CarouselVideo slide={slide} /> : null}
          <span><StudioIcon name={slide.videoUrl ? "video" : "image"} className="h-3.5 w-3.5" />{label}</span>
        </button>;
      })}
    </div>
    <div className={styles.controls}>
      <div className={styles.dots} role="group" aria-label={translate("studio.templates.title")}>{slides.map((slide, index) => <button type="button" key={slide.id} data-carousel-dot={slide.category} aria-label={slideLabel(slide)} aria-pressed={active === index} onClick={() => { setInteractionReady(true); setActiveCategory(slide.category); }}><span /></button>)}</div>
    </div>
  </section>;
}
