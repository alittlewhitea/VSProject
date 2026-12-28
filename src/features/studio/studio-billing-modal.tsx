"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useStudioDialog } from "./use-studio-dialog";
import { studioChromeCopy } from "./studio-chrome-i18n";
import { CreditPackGrid } from "../../components/credit-pack-grid";
import type { CreditPaymentProvider } from "../../lib/billing";
import type { Locale } from "../../i18n/routing";
import styles from "../../components/credit-shop.module.css";

type Translate = (key: string, values?: Record<string, string | number | null | undefined>) => string;
export type GenerationBillingContext = { requiredCredits: number; balance: number; providerLabel: string };
type StudioBillingModalProps = {
  accessToken?: string | null;
  locale?: Locale;
  open: boolean; t: Translate; loadingItem: string | null; message: string; creditBalance: number | null;
  generationContext: GenerationBillingContext | null; scrollRef: RefObject<HTMLDivElement | null>;
  onClose: () => void; onCreditCheckout: (packId: string, provider: CreditPaymentProvider) => void;
  onPaymentContinue?: () => void;
};

export function StudioBillingModal({ open, locale = "en", t, loadingItem, message, creditBalance, generationContext, scrollRef, onClose, onCreditCheckout, onPaymentContinue, accessToken }: StudioBillingModalProps) {
  const dialogRef = useRef<HTMLElement | null>(null);
  useStudioDialog(open, dialogRef, {
    onClose, canClose: !loadingItem,
    suspended: () => Boolean(document.querySelector("[data-credit-payment-dialog]"))
  });
  useEffect(() => {
    if (!open || typeof window === "undefined") return;
    if (!window.matchMedia("(max-width: 767px)").matches) return;
    const frame = window.requestAnimationFrame(() => {
      const container = scrollRef.current;
      const target = container?.querySelector<HTMLElement>('[data-pack-id="creator"]');
      if (!container || !target) return;
      const containerRect = container.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      const offsetTop = targetRect.top - containerRect.top + container.scrollTop;
      const desiredTop = Math.max(0, offsetTop - Math.max(16, (container.clientHeight - targetRect.height) / 2));
      container.scrollTo({ top: desiredTop, behavior: "auto" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [open, scrollRef]);
  if (!open) return null;
  const close = () => { if (!loadingItem) onClose(); };
  const shortfall = generationContext ? Math.max(0, generationContext.requiredCredits - generationContext.balance) : 0;
  const chrome = studioChromeCopy(locale);
  return (
    <div className={`${styles.modalBackdrop} ${styles.studioTheme}`} onClick={close}>
      <section ref={dialogRef} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="credit-shop-title" className={styles.modal} onClick={event => event.stopPropagation()}>
        <button type="button" aria-label={t("studio.billing.close")} disabled={Boolean(loadingItem)} onClick={close} className={styles.close}>×</button>
        <div ref={scrollRef} className={styles.modalScroll}>
          <CreditPackGrid appearance="studio" titleId="credit-shop-title" balance={creditBalance} t={t} loadingPack={loadingItem?.replace(/^credits:/, "") || null} onCheckout={onCreditCheckout} shortfall={shortfall} accessToken={accessToken} message={message} onPaymentComplete={generationContext ? onPaymentContinue : undefined} paymentContinueLabel={t("studio.action.generate")}>
            {generationContext ? <div className={styles.shortfallBanner}>
              <p className={styles.shortfallTitle}>{t("studio.cost.insufficientTitle", { credits: shortfall.toLocaleString() })}</p>
              <p className={styles.shortfallBody}>{generationContext.providerLabel} · {t("studio.cost.insufficientBody", { required: generationContext.requiredCredits.toLocaleString(), balance: generationContext.balance.toLocaleString() })}</p>
              {generationContext.balance >= 3 ? <p className={styles.shortfallBody} style={{ opacity: 0.82, fontSize: "12px", marginTop: "6px" }}>
                {generationContext.balance >= 15
                  ? chrome.shortfallTipBoth(generationContext.balance.toLocaleString(locale))
                  : chrome.shortfallTipImage(generationContext.balance.toLocaleString(locale), Math.floor(generationContext.balance / 3))}
              </p> : null}
            </div> : null}
          </CreditPackGrid>
        </div>
      </section>
    </div>
  );
}
