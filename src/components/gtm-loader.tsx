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

/**
 * Load GTM on first user interaction or after initial page settle so third-party
 * tags never block mobile hydration/TTI while preserving all queued dataLayer events.
 */
export function GtmLoader() {
  useEffect(() => {
    if (window.__dreamfaceGtmLoaded) return;

    const events = ["pointerdown", "keydown", "touchstart", "wheel"] as const;
    let timer: number | null = null;
    let idleId: number | null = null;

    const cleanup = () => {
      for (const eventName of events) window.removeEventListener(eventName, trigger);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("load", scheduleFallback);
      if (timer !== null) window.clearTimeout(timer);
      if (idleId !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
    };

    const trigger = () => {
      cleanup();
      injectGtm();
    };

    const onScroll = () => {
      if (window.scrollY > 40) trigger();
    };

    const scheduleFallback = () => {
      timer = window.setTimeout(() => {
        if (typeof window.requestIdleCallback === "function") {
          idleId = window.requestIdleCallback(trigger, { timeout: 3000 });
        } else {
          trigger();
        }
      }, 20000);
    };

    for (const eventName of events) window.addEventListener(eventName, trigger, { once: true, passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    if (document.readyState === "complete") scheduleFallback();
    else window.addEventListener("load", scheduleFallback, { once: true });

    return cleanup;
  }, []);

  return null;
}
