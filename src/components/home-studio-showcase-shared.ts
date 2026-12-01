export type HomeShowcaseMode = "video" | "image" | "avatar" | "audio";

export type HomeShowcaseSlide = {
  id: string;
  key: "ugc" | "tiktok" | "pet-sing-dance" | "ads" | "motion";
  posterUrl: string;
  videoUrl?: string;
  href: string;
  hot?: boolean;
};

export type HomeShowcasePill = {
  id: string;
  emoji: string;
  label: string;
  mode: HomeShowcaseMode;
  prompt: string;
};

export type HomeStudioShowcaseCopy = {
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  subtitle: string;
  hotBadge: string;
  cardTry: string;
  cardOpen: string;
  slides: Record<HomeShowcaseSlide["key"], string>;
  modes: Record<HomeShowcaseMode, string>;
  placeholders: Record<HomeShowcaseMode, string>;
  submitLabel: string;
  pills: [HomeShowcasePill, HomeShowcasePill, HomeShowcasePill, HomeShowcasePill];
  carouselAriaLabel: string;
  promptAriaLabel: string;
  modeGroupAriaLabel: string;
};

export const HOME_SHOWCASE_MODES: readonly HomeShowcaseMode[] = ["video", "image", "avatar", "audio"] as const;

export const HOME_SHOWCASE_SLIDES: readonly HomeShowcaseSlide[] = [
  {
    id: "home-showcase-ugc",
    key: "ugc",
    posterUrl: "https://media.dreamface.io/images/home-showcase-ugc-poster.webp",
    videoUrl: "https://media.dreamface.io/videos/home-showcase-ugc.mp4",
    href: "/studio?mode=video&workflow=text-to-video"
  },
  {
    id: "home-showcase-tiktok",
    key: "tiktok",
    posterUrl: "https://media.dreamface.io/images/home-showcase-tiktok-poster.webp",
    videoUrl: "https://media.dreamface.io/videos/home-showcase-tiktok.mp4",
    href: "/studio?mode=video&workflow=image-to-video"
  },
  {
    id: "home-showcase-pet-sing-dance",
    key: "pet-sing-dance",
    posterUrl: "https://media.dreamface.io/images/studio-pet-sing-dance-carousel-poster.webp",
    videoUrl: "https://media.dreamface.io/videos/studio-pet-sing-dance-carousel.mp4",
    href: "/studio?view=apps&app=pet-sing-dance",
    hot: true
  },
  {
    id: "home-showcase-ads",
    key: "ads",
    posterUrl: "https://media.dreamface.io/images/home-showcase-ads-poster.webp",
    href: "/studio?mode=image&workflow=text-to-image"
  },
  {
    id: "home-showcase-motion",
    key: "motion",
    posterUrl: "https://media.dreamface.io/images/home-showcase-motion-poster.webp",
    videoUrl: "https://media.dreamface.io/videos/home-showcase-motion.mp4",
    href: "/studio?mode=video&workflow=text-to-video"
  }
] as const;

export function buildHomeShowcaseStudioHref(mode: HomeShowcaseMode, prompt: string): string {
  const workflow =
    mode === "avatar"
      ? "avatar-video"
      : mode === "image"
        ? "text-to-image"
        : mode === "audio"
          ? "text-to-audio"
          : "text-to-video";
  const params = new URLSearchParams({ mode, workflow });
  const trimmed = prompt.trim();
  if (trimmed) {
    params.set("prompt", trimmed.slice(0, 800));
  }
  return `/studio?${params.toString()}`;
}
