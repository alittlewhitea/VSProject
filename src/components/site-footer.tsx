import Link from "next/link";
import { BrandMark } from "./brand-mark";
import { headers } from "next/headers";
import { getTranslations } from "next-intl/server";
import { defaultLocale, isLocale } from "../i18n/routing";
import { LEGAL_DOCUMENTS } from "../lib/legal";

const SOCIAL_LINKS = [
  {
    name: "YouTube",
    href: "https://www.youtube.com/@DreamfaceLTD",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z" />
      </svg>
    )
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/dreamface/",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
      </svg>
    )
  },
  {
    name: "GitHub",
    href: "https://github.com/DreamFace-ai",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
        <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61a3.18 3.18 0 0 0-1.33-1.76c-1.09-.74.08-.73.08-.73a2.52 2.52 0 0 1 1.84 1.24 2.55 2.55 0 0 0 3.49 1 2.56 2.56 0 0 1 .76-1.61c-2.66-.3-5.47-1.33-5.47-5.93a4.64 4.64 0 0 1 1.24-3.22 4.31 4.31 0 0 1 .12-3.17s1.01-.32 3.3 1.23a11.38 11.38 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23a4.31 4.31 0 0 1 .12 3.17 4.64 4.64 0 0 1 1.24 3.22c0 4.61-2.81 5.63-5.48 5.92a2.87 2.87 0 0 1 .82 2.23v3.3c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
      </svg>
    )
  }
] as const;

export async function SiteFooter({ theme = "obsidian" }: { theme?: "default" | "obsidian" } = {}) {
  const isObsidian = theme === "obsidian";
  const requestLocale = (await headers()).get("x-dreamface-locale");
  const locale = isLocale(requestLocale) ? requestLocale : defaultLocale;
  const t = await getTranslations({ locale });

  const lp = (path: string) => (locale === defaultLocale ? path : `/${locale}${path}`);

  const createLinks = [
    {
      href: locale === "es" || locale === "pt-BR" ? `/${locale}/video/text-to-video` : "/video/text-to-video",
      label: t("footer.links.textToVideo")
    },
    { href: "/image/text-to-image", label: t("footer.links.textToImage") },
    { href: "/video/image-to-video", label: t("footer.links.imageToVideo") },
    { href: "/avatar/ai-avatar-generator", label: t("footer.links.aiAvatarVideos") },
    { href: lp("/video/examples"), label: t("footer.links.videoExamples") },
    { href: lp("/video/gemini-omni"), label: "Gemini Omni" },
    { href: lp("/video/seedance-2"), label: "Seedance 2.0" },
    { href: lp("/video/seedance-2-5-flash"), label: t("footer.links.seedanceFlashGuide") },
    { href: lp("/video/happy-wan"), label: "HappyWan" },
    { href: lp("/video/muse-video-2"), label: "Meta Muse Video 2" },
    { href: lp("/image/muse-image-2"), label: "Meta Muse Image 2" },
    { href: lp("/video/seed-audio-1-5"), label: t("footer.links.seedAudioTranslation") }
  ];

  const compareLinks = [
    { href: lp("/compare/dreamface-vs-higgsfield"), label: "DreamFace vs Higgsfield" },
    { href: lp("/compare/dreamface-vs-runway"), label: "DreamFace vs Runway" },
    { href: lp("/compare/dreamface-vs-kling-ai"), label: "DreamFace vs Kling AI" },
    { href: lp("/compare/dreamface-vs-pika"), label: "DreamFace vs Pika" },
    { href: lp("/compare/dreamface-vs-artlist"), label: "DreamFace vs Artlist" },
    { href: lp("/compare/dreamface-vs-heygen"), label: "DreamFace vs HeyGen" }
  ];

  const headingCls = isObsidian
    ? "text-xs font-bold uppercase tracking-[0.12em] text-[var(--ob-accent-gold)]"
    : "text-xs font-bold uppercase tracking-[0.12em] text-[#17191f]";
  const linkCls = isObsidian
    ? "block text-[13.5px] leading-5 text-[var(--ob-mute)] transition hover:text-[var(--ob-fg)]"
    : "block text-[13.5px] leading-5 text-[#4f5a67] transition hover:text-[#111318]";

  return (
    <footer
      style={isObsidian ? { background: "var(--ob-footer-bg)" } : undefined}
      className={`overflow-hidden border ${
        isObsidian
          ? "mt-12 rounded-[1.5rem] border-[var(--ob-line)] px-5 py-8 shadow-[var(--ob-shadow)] sm:mt-20 sm:rounded-[2rem] sm:px-10 sm:py-12"
          : "mt-20 rounded-[2rem] border-black/[0.06] bg-gradient-to-br from-[#e5f5fb] via-[#effaff] to-[#f4f2ff] px-6 py-10 shadow-[0_18px_50px_rgba(15,23,42,0.05)] sm:px-10 sm:py-12"
      }`}
    >
      <div className="grid gap-8 lg:grid-cols-[1.35fr_2.65fr] lg:gap-12">
        <div className="flex flex-col justify-between">
          <div>
            <Link href={locale === defaultLocale ? "/" : `/${locale}`} className="inline-flex items-center gap-3">
              <BrandMark
                loading="lazy"
                alt={t("footer.brand")}
                width={48}
                height={48}
                className="h-12 w-12 rounded-2xl object-cover shadow-[0_10px_24px_rgba(16,130,101,0.16)]"
              />
              <span className={`text-lg font-black tracking-[-0.03em] ${isObsidian ? "text-[var(--ob-fg)]" : "text-[#14171c]"}`}>DreamFace</span>
            </Link>
            <p className={`mt-4 max-w-sm text-sm leading-6 ${isObsidian ? "text-[var(--ob-mute)]" : "text-[#506170]"}`}>{t("footer.description")}</p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition hover:-translate-y-0.5 ${
                  isObsidian
                    ? "border-[var(--ob-line)] bg-[var(--ob-chip-bg)] text-[var(--ob-fg)] hover:border-[#e9c46a] hover:text-[var(--ob-accent-gold)]"
                    : "border-black/10 bg-white/70 text-[#3c4654] shadow-[0_2px_8px_rgba(15,23,42,0.04)] hover:border-black/20 hover:bg-white hover:text-[#111318]"
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-5 gap-y-7 sm:grid-cols-4 sm:gap-x-8 sm:gap-y-9">
          <div>
            <p className={headingCls}>{t("footer.create")}</p>
            <ul className="mt-4 space-y-2.5">
              {createLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkCls}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Link
              href={lp("/compare")}
              className={`inline-block text-xs font-bold uppercase tracking-[0.12em] transition ${
                isObsidian ? "text-[var(--ob-accent-gold)] hover:text-[var(--ob-fg)]" : "text-[#17191f] hover:text-[#0894c2]"
              }`}
            >
              {t("footer.compare")}
            </Link>
            <ul className="mt-4 space-y-2.5">
              {compareLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkCls}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={headingCls}>{t("footer.company")}</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="/about" className={linkCls}>
                  {t("footer.about")}
                </Link>
              </li>
              <li>
                <Link href={lp("/price")} className={linkCls}>
                  {t("nav.pricing")}
                </Link>
              </li>
              <li>
                <Link href="/about#contact" className={linkCls}>
                  {t("footer.contact")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className={headingCls}>{t("footer.licenseTerms")}</p>
            <ul className="mt-4 space-y-2.5">
              {LEGAL_DOCUMENTS.map((document) => (
                <li key={document.slug}>
                  <Link href={`/legal/${document.slug}`} className={linkCls}>
                    {t(`footer.legal.${document.slug}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div
        className={`mt-10 flex flex-col gap-2 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between ${
          isObsidian ? "border-[var(--ob-line)] text-[var(--ob-mute)]" : "border-black/[0.08] text-[#667180]"
        }`}
      >
        <p>{t("footer.copyright")}</p>
        <div className={`flex flex-wrap items-center gap-x-4 gap-y-1 font-medium ${isObsidian ? "text-[var(--ob-mute)]" : "text-[#5a6675]"}`}>
          <a href="mailto:support@dreamface.io" className={`transition ${isObsidian ? "hover:text-[var(--ob-accent-gold)]" : "hover:text-[#111318]"}`}>
            support@dreamface.io
          </a>
          <span>dreamface.io</span>
        </div>
      </div>
    </footer>
  );
}
