import "./globals.css";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { NextIntlClientProvider } from "next-intl";
import { loadMessages, pickClientMessages, pickMarketingClientMessages } from "../i18n/messages";
import { resolveRequestLocale } from "../i18n/locale-preference";
import { isLocale, isRtlLocale } from "../i18n/routing";
import { AuthDialogHost } from "../components/auth-dialog-host";
import { GrowthTracker } from "../components/growth-tracker";
import { GtmLoader } from "../components/gtm-loader";
import { absoluteUrl, siteUrl } from "../lib/site-url";

const DEFAULT_OG_IMAGE = absoluteUrl(siteUrl(), "/images/home-hero-poster.webp");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "DreamFace AI — AI Video, Image & Avatar Generator (Pay-As-You-Go)",
    template: "%s | DreamFace"
  },
  description:
    "Create AI videos, photorealistic images, talking avatars, and voiceovers in one browser studio with Meta Muse Video 2, Meta Muse Image 2, Happy Wan, Seedance 2.5, Kling, and HeyGen. One-time credit packs, no subscription.",
  keywords: [
    "DreamFace",
    "DreamFace AI",
    "AI video generator",
    "AI image generator",
    "AI avatar generator",
    "Meta Muse Video 2",
    "Meta Muse Image 2",
    "Happy Wan AI",
    "image to video AI",
    "text to video AI",
    "text to image AI",
    "pay as you go AI studio",
    "no subscription AI video generator"
  ],
  openGraph: {
    title: "DreamFace AI — AI Video, Image & Avatar Generator",
    description:
      "All-in-one pay-as-you-go AI creative studio featuring Meta Muse 2, Happy Wan, Seedance, Kling, and HeyGen. One-time credit packs with no subscription.",
    type: "website",
    siteName: "DreamFace",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 675,
        alt: "DreamFace AI Creative Studio — AI Video, Image & Avatar Generator"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "DreamFace AI — AI Video, Image & Avatar Generator",
    description:
      "Create AI videos, images, and talking avatars with Meta Muse 2, Happy Wan, Seedance, Kling & HeyGen. Pay-as-you-go credits, no subscription.",
    images: [DEFAULT_OG_IMAGE]
  },
  manifest: "/site.webmanifest?v=20261110-clean",
  icons: {
    icon: [
      { url: "/favicon.ico?v=20261110-clean", sizes: "any" },
      { url: "/icons/favicon-16x16.png?v=20261110-clean", sizes: "16x16", type: "image/png" },
      { url: "/icons/favicon-32x32.png?v=20261110-clean", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon-48x48.png?v=20261110-clean", sizes: "48x48", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png?v=20261110-clean", sizes: "180x180", type: "image/png" }]
  }
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const headerStore = await headers();
  const requestLocale = headerStore.get("x-dreamface-locale");
  const requestPath = headerStore.get("x-dreamface-pathname") || "";
  const locale = isLocale(requestLocale) ? requestLocale : resolveRequestLocale(headerStore);
  const needsBillingMessages =
    requestPath === "/billing" ||
    requestPath.startsWith("/billing/") ||
    requestPath === "/price" ||
    requestPath.startsWith("/price/") ||
    requestPath === "/studio" ||
    requestPath.startsWith("/studio/");
  // Keep marketing client messages mounted in RootLayout so soft navigations
  // from /[locale]/* routes to non-prefixed routes (e.g. /legal/*, /about)
  // never fall back to an empty NextIntlClientProvider dictionary.
  const messages = (needsBillingMessages ? pickClientMessages : pickMarketingClientMessages)(await loadMessages(locale));

  return (
    <html lang={locale} dir={isRtlLocale(locale) ? "rtl" : "ltr"} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("dreamface.studio.appearance");if(t==="light"||t==="dark"){document.documentElement.dataset.studioTheme=t;}}catch(e){}`
          }}
        />
      </head>
      <body>
        {process.env.NODE_ENV === "production" && !/^\/(?:admin|dev)(?:\/|$)/i.test(requestPath) ? (
          <noscript>
            <iframe
              src="https://www.googletagmanager.com/ns.html?id=GTM-WG68M9NW"
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        ) : null}
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
          <AuthDialogHost />
          <GrowthTracker />
          <GtmLoader />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
