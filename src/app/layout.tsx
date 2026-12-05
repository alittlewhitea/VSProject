import "./globals.css";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { NextIntlClientProvider } from "next-intl";
import { loadMessages, pickClientMessages, pickMarketingClientMessages } from "../i18n/messages";
import { defaultLocale, isLocale, isRtlLocale } from "../i18n/routing";
import { AuthDialogHost } from "../components/auth-dialog-host";
import { GrowthTracker } from "../components/growth-tracker";
import { GtmLoader } from "../components/gtm-loader";

export const metadata: Metadata = {
  title: {
    default: "DreamFace AI — AI Image, Video & Avatar Generator",
    template: "%s | DreamFace"
  },
  description:
    "DreamFace is an AI creative studio for text-to-image, image-to-image, and text-to-video generation with routed models, prompt references, credits, billing, and creation history.",
  keywords: [
    "DreamFace",
    "AI image generator",
    "AI video generator",
    "AI creative studio",
    "text to image",
    "image to image",
    "text to video",
    "AI image editing",
    "prompt gallery",
    "GPT Image 2",
    "Nano Banana 2.1",
    "FLUX Schnell"
  ],
  openGraph: {
    title: "DreamFace AI — AI Image, Video & Avatar Generator",
    description:
      "Create AI images and videos with text-to-image, image-to-image, text-to-video, model routing, credits, and organized creation history.",
    type: "website",
    siteName: "DreamFace"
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
  const locale = isLocale(requestLocale) ? requestLocale : defaultLocale;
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
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WG68M9NW"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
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
