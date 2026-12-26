"use client";

import { useEffect } from "react";

const GTM_ID = "GTM-WG68M9NW";

declare global {
  interface Window {
    __dreamfaceGtmLoaded?: boolean;
  }
}

function injectGtm() {
  if (typeof window === "undefined" || window.__dreamfaceGtmLoaded) return;
  window.__dreamfaceGtmLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);
}

const AD_ATTRIBUTION_PARAMS = [
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
  "msclkid",
  "ttclid",
  "utm_source",
  "utm_medium",
  "utm_campaign"
] as const;

const AD_REFERRER_PATTERN = /(?:^|\.)(?:facebook\.com|fb\.com|instagram\.com|tiktok\.com|google\.[a-z.]+|bing\.com|chatgpt\.com)$/i;
const IN_APP_AD_BROWSER_PATTERN = /\b(?:FBAN|FBAV|FBIOS|Instagram)\b/i;

function isImmediateTrackingVisit() {
  try {
    const params = new URLSearchParams(window.location.search);
    if (AD_ATTRIBUTION_PARAMS.some((key) => Boolean(params.get(key)))) return true;
  } catch { /* ignore invalid URL search */ }
  try {
    if (document.referrer) {
      const host = new URL(document.referrer).hostname;
      if (AD_REFERRER_PATTERN.test(host)) return true;
    }
  } catch { /* ignore invalid referrer */ }
  try {
    if (IN_APP_AD_BROWSER_PATTERN.test(navigator.userAgent || "")) return true;
  } catch { /* ignore restricted navigator */ }
  return false;
}

/**
 * Load GTM immediately for ad/campaign/in-app-browser traffic so Meta Pixel and
 * Google Ads PageView tags fire before mobile visitors bounce; for organic
 * visits, load on first interaction or a short 1.5s fallback timer.
 */
export function GtmLoader() {
  useEffect(() => {
    if (window.__dreamfaceGtmLoaded) return;

    if (isImmediateTrackingVisit()) {
      injectGtm();
      return;
    }

    const events = ["pointerdown", "keydown", "touchstart", "wheel"] as const;
    let fallbackTimer: number | null = null;
    let startPos: { x: number; y: number } | null = null;

    const cleanup = () => {
      for (const eventName of events) window.removeEventListener(eventName, trigger);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
      if (fallbackTimer !== null) {
        window.clearTimeout(fallbackTimer);
        fallbackTimer = null;
      }
    };

    const trigger = () => {
      cleanup();
      injectGtm();
    };

    const onScroll = () => {
      if (window.scrollY > 40) trigger();
    };

    const onMouseMove = (event: MouseEvent) => {
      if (!startPos) {
        startPos = { x: event.clientX, y: event.clientY };
        return;
      }
      if (Math.hypot(event.clientX - startPos.x, event.clientY - startPos.y) > 24) {
        trigger();
      }
    };

    for (const eventName of events) window.addEventListener(eventName, trigger, { once: true, passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    fallbackTimer = window.setTimeout(trigger, 1500);

    return cleanup;
  }, []);

  return null;
}
