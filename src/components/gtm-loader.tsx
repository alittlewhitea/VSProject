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
const PRODUCTION_ANALYTICS_HOSTS = new Set(["dreamface.io", "www.dreamface.io"]);
const INTERNAL_EXCLUDED_PATH_PATTERN = /^\/(?:admin|dev)(?:\/|$)/i;
const IMMEDIATE_CONVERSION_PATH_PATTERN = /^(?:\/[a-z]{2}(?:-[A-Z]{2})?)?\/(?:studio|auth|billing|price)(?:\/|$)/;

function isAllowedAnalyticsContext() {
  if (typeof window === "undefined") return false;
  try {
    const host = window.location.hostname.toLowerCase();
    if (!PRODUCTION_ANALYTICS_HOSTS.has(host)) return false;
    if (INTERNAL_EXCLUDED_PATH_PATTERN.test(window.location.pathname || "/")) return false;
    return true;
  } catch {
    return false;
  }
}

function isImmediateTrackingVisit() {
  try {
    if (IMMEDIATE_CONVERSION_PATH_PATTERN.test(window.location.pathname || "/")) return true;
  } catch { /* ignore invalid pathname */ }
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

const FBC_COOKIE_NAME = "_fbc";
const FBC_STORAGE_KEY = "dreamface_meta_fbc";
const FBC_MAX_AGE_SECONDS = 90 * 24 * 60 * 60;
const FBC_FORMAT_PATTERN = /^fb\.\d+\.\d+\.[A-Za-z0-9._~:/?#[\]@!$&'()*+,;=%-]{1,480}$/;

function readCookieValue(name: string): string | null {
  try {
    const prefix = `${name}=`;
    for (const part of document.cookie.split(";")) {
      const trimmed = part.trim();
      if (trimmed.startsWith(prefix)) {
        const value = decodeURIComponent(trimmed.slice(prefix.length).trim());
        return value || null;
      }
    }
  } catch { /* ignore restricted cookie access */ }
  return null;
}

function writeFbcCookie(value: string) {
  try {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${FBC_COOKIE_NAME}=${encodeURIComponent(value)}; path=/; max-age=${FBC_MAX_AGE_SECONDS}; SameSite=Lax${secure}`;
  } catch { /* ignore restricted cookie access */ }
}

/**
 * Persist Meta click attribution (`fbclid` -> `_fbc` cookie + localStorage) immediately
 * on landing so server-side Conversions API can attach `fbc` even when Meta Pixel is
 * blocked by EU consent banners or in-app browsers.
 */
function captureMetaClickId() {
  if (typeof window === "undefined") return;
  try {
    const fbclid = new URLSearchParams(window.location.search).get("fbclid")?.trim();
    if (fbclid && fbclid.length <= 450 && !/[\s;,]/.test(fbclid)) {
      const nextFbc = `fb.1.${Date.now()}.${fbclid}`;
      if (FBC_FORMAT_PATTERN.test(nextFbc)) {
        writeFbcCookie(nextFbc);
        try { window.localStorage.setItem(FBC_STORAGE_KEY, nextFbc); } catch { /* optional storage */ }
        return;
      }
    }
  } catch { /* ignore invalid URL search */ }

  const cookieFbc = readCookieValue(FBC_COOKIE_NAME);
  if (cookieFbc && FBC_FORMAT_PATTERN.test(cookieFbc)) {
    try { window.localStorage.setItem(FBC_STORAGE_KEY, cookieFbc); } catch { /* optional storage */ }
    return;
  }

  try {
    const storedFbc = window.localStorage.getItem(FBC_STORAGE_KEY);
    if (storedFbc && FBC_FORMAT_PATTERN.test(storedFbc)) {
      writeFbcCookie(storedFbc);
    }
  } catch { /* optional storage */ }
}

/**
 * Load GTM immediately for ad/campaign/in-app-browser traffic so Meta Pixel and
 * Google Ads PageView tags fire before mobile visitors bounce; for organic
 * visits, load on first interaction or a short 1.5s fallback timer.
 */
export function GtmLoader() {
  useEffect(() => {
    captureMetaClickId();

    if (!isAllowedAnalyticsContext()) return;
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
