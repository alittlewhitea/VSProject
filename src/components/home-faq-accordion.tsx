"use client";

import { useRef, useState } from "react";

export type HomeFaqItem = {
  q: string;
  a: string;
};

export function HomeFaqAccordion({ faqs }: { faqs: HomeFaqItem[] }) {
  const [openSet, setOpenSet] = useState<Record<number, boolean>>({ 0: true });
  const btnRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function toggle(index: number) {
    setOpenSet((current) => ({ ...current, [index]: !current[index] }));
  }

  function onKeyDown(index: number, event: React.KeyboardEvent<HTMLButtonElement>) {
    let next = -1;
    if (event.key === "ArrowDown") next = (index + 1) % faqs.length;
    else if (event.key === "ArrowUp") next = (index - 1 + faqs.length) % faqs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = faqs.length - 1;
    if (next >= 0) {
      event.preventDefault();
      btnRefs.current[next]?.focus();
    }
  }

  return (
    <div className="mt-6 grid items-start gap-2.5 sm:mt-8 sm:gap-3 lg:grid-cols-2">
      {faqs.map((faq, index) => {
        const isOpen = Boolean(openSet[index]);
        const btnId = `home-faq-btn-${index}`;
        const panelId = `home-faq-panel-${index}`;
        return (
          <div key={faq.q} className="ob-card rounded-2xl">
            <h4 className="m-0">
              <button
                ref={(el) => {
                  btnRefs.current[index] = el;
                }}
                type="button"
                id={btnId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                onKeyDown={(event) => onKeyDown(index, event)}
                className="ob-faq-btn flex w-full items-center justify-between gap-3 px-4 py-3.5 text-start text-[15px] font-bold leading-snug tracking-tight text-[var(--ob-fg)] transition-colors hover:text-[var(--ob-accent-gold)] sm:gap-4 sm:px-6 sm:py-5 sm:text-base"
              >
                <span>{faq.q}</span>
                <span
                  aria-hidden="true"
                  className="ob-faq-icon grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[var(--ob-line)] text-base font-bold text-[var(--ob-accent-gold)]"
                >
                  +
                </span>
              </button>
            </h4>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              aria-hidden={!isOpen}
              data-open={isOpen ? "true" : "false"}
              className="ob-faq-body"
            >
              <div className="ob-faq-inner">
                <p className="px-4 pb-4 pt-0 text-[13.5px] leading-6 text-[var(--ob-mute)] sm:px-6 sm:pb-5 sm:text-sm sm:leading-7">{faq.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
