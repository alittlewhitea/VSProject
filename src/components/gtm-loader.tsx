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

const AD_ATTRIBUTION_PARAMS = ["gclid", "gbraid", "wbraid", "fbclid", "msclkid", "ttclid", "utm_source"] as const;

function hasAttributionParam() {
  try {
    const params = new URLSearchParams(window.location.search);
    return AD_ATTRIBUTION_PARAMS.some((key) => Boolean(params.get(key)));
  } catch {
    return false;
  }
}

/**
 * Load GTM on genuine user interaction (or right after load for paid/campaign
 * attribution visits) so third-party tags never block initial hydration/TTI
 * while preserving queued dataLayer events and ad conversion tracking.
 */
export function GtmLoader() {
  useEffect(() => {
    if (window.__dreamfaceGtmLoaded) return;

    const events = ["pointerdown", "keydown", "touchstart", "wheel"] as const;
    let idleId: number | null = null;
    let startPos: { x: number; y: number } | null = null;

    const cleanup = () => {
      for (const eventName of events) window.removeEventListener(eventName, trigger);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("load", scheduleAttributedLoad);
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

    const onMouseMove = (event: MouseEvent) => {
      if (!startPos) {
        startPos = { x: event.clientX, y: event.clientY };
        return;
      }
      if (Math.hypot(event.clientX - startPos.x, event.clientY - startPos.y) > 24) {
        trigger();
      }
    };

    const scheduleAttributedLoad = () => {
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(trigger, { timeout: 2500 });
      } else {
        window.setTimeout(trigger, 1200);
      }
    };

    for (const eventName of events) window.addEventListener(eventName, trigger, { once: true, passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    if (hasAttributionParam()) {
      if (document.readyState === "complete") scheduleAttributedLoad();
      else window.addEventListener("load", scheduleAttributedLoad, { once: true });
    }

    return cleanup;
  }, []);

  return null;
}
