"use client";

import { useEffect } from "react";

export function ObsidianHomeEffects() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".obsidian-home");
    if (!root) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    let activeCard: HTMLElement | null = null;
    const onPointerMove = (event: PointerEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(".ob-card");
      if (!target) {
        activeCard = null;
        return;
      }
      activeCard = target;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      target.style.setProperty("--my", `${event.clientY - rect.top}px`);
    };

    if (finePointer) {
      root.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    const observers: IntersectionObserver[] = [];
    const grids = Array.from(root.querySelectorAll<HTMLElement>("[data-ob-stack-grid]"));

    if (!reducedMotion && typeof IntersectionObserver !== "undefined") {
      grids.forEach((grid) => {
        const cards = Array.from(grid.querySelectorAll<HTMLElement>(".ob-stack-card"));
        cards.forEach((card, index) => {
          card.style.setProperty("--ob-stack-y", `${-Math.min(index * 28, 96)}px`);
          card.style.setProperty("--ob-stack-s", `${Math.max(0.9, 1 - index * 0.02)}`);
          card.style.transitionDelay = `${index * 70}ms`;
        });
        grid.dataset.obArmed = "true";

        const obs = new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
              grid.dataset.obRevealed = "true";
              window.setTimeout(() => {
                cards.forEach((card) => {
                  card.style.transitionDelay = "0ms";
                });
              }, 900);
              obs.disconnect();
            }
          },
          { threshold: 0.14 }
        );
        obs.observe(grid);
        observers.push(obs);
      });
    }

    return () => {
      if (finePointer) {
        root.removeEventListener("pointermove", onPointerMove);
      }
      observers.forEach((obs) => obs.disconnect());
      activeCard = null;
      void activeCard;
    };
  }, []);

  return null;
}
