"use client";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { formatUsd } from "../lib/billing";
import { getPayPalWalletConfig } from "../lib/paypal-wallets-client";
import { mountPayPalCards, type CardCallbacks, type CardController } from "../lib/paypal-cards-client";
import { CreditShopIcon } from "./credit-shop-icon";
import styles from "./credit-shop.module.css";

type Translate = (key: string, values?: Record<string, string | number>) => string;
// CardFields supplies its own border, padding and auto-resizing wrapper. Keep
// the host in normal flow; a fixed height makes the next label overlap it.
const CARD_FIELD_HOST = "min-h-[78px] w-full min-w-0 [&_iframe]:block [&_iframe]:max-w-full";
const AVS_POSTAL_REQUIRED_COUNTRIES = new Set(["US", "GB", "CA"]);
const COUNTRY_CODES = "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(" ");

export function PayPalCardPayment({ amountCents, open, onOpenChange, disabled, callbacks, t }: {
  amountCents: number; open: boolean; onOpenChange: (open: boolean) => void; disabled: boolean; callbacks: CardCallbacks; t: Translate;
}) {
  const id = useId(), name = useRef<HTMLDivElement>(null), number = useRef<HTMLDivElement>(null), expiry = useRef<HTMLDivElement>(null), cvv = useRef<HTMLDivElement>(null);
  const controller = useRef<CardController | null>(null), callbackRef = useRef(callbacks);
  callbackRef.current = callbacks;
  const [status, setStatus] = useState("loading"), [attempt, setAttempt] = useState(0), [invalid, setInvalid] = useState(false);
  const [countryCode, setCountryCode] = useState("");
  const postalRequired = AVS_POSTAL_REQUIRED_COUNTRIES.has(countryCode);
  const countries = useMemo(() => {
    const names = new Intl.DisplayNames([document.documentElement.lang || "en"], { type: "region" });
    return COUNTRY_CODES.map(code => ({ code, name: names.of(code) || code })).sort((a, b) => a.name.localeCompare(b.name));
  }, [t]);
  useEffect(() => {
    if (!open) return;
    const abort = new AbortController();
    setStatus("loading"); setInvalid(false);
    void (async () => {
      try {
        const config = await getPayPalWalletConfig(attempt > 0);
        if (abort.signal.aborted) return;
        const detected = config.viewerCountry?.trim().toUpperCase() || "";
        if (detected && COUNTRY_CODES.includes(detected)) setCountryCode(current => current || detected);
        if (!name.current || !number.current || !expiry.current || !cvv.current) return;
        const card = await mountPayPalCards(config, {
          containers: { name: name.current, number: number.current, expiry: expiry.current, cvv: cvv.current },
          placeholders: { name: t("creditShop.cardName"), number: t("creditShop.cardNumber"), expiry: "MM / YY", cvv: "CVV" },
          signal: abort.signal,
          callbacks: {
            canStart: () => callbackRef.current.canStart?.() !== false,
            createOrder: () => callbackRef.current.createOrder(), capture: orderId => callbackRef.current.capture(orderId),
            onBusy: value => callbackRef.current.onBusy(value), onAuthorized: orderId => callbackRef.current.onAuthorized(orderId),
            onSuccess: receipt => callbackRef.current.onSuccess(receipt), onError: () => callbackRef.current.onError(),
            onInvalid: () => setInvalid(true)
          }
        });
        if (abort.signal.aborted) card.destroy();
        else { controller.current = card; setStatus(card.eligible ? "ready" : "unavailable"); }
      } catch { if (!abort.signal.aborted) setStatus("error"); }
    })();
    return () => { abort.abort(); controller.current?.destroy(); controller.current = null; };
  }, [open, attempt, amountCents]);
  return <div data-paypal-card-payment className="min-w-0">
    <button type="button" data-payment-provider="paypal-card" aria-expanded={open} aria-controls={`${id}-panel`} disabled={disabled} onClick={() => onOpenChange(!open)} className={open ? styles.methodBack : styles.cardMethod}>
      {open ? <CreditShopIcon name="arrow" /> : <svg aria-hidden="true" width="20" height="16" viewBox="0 0 20 16" fill="none"><rect x="1" y="1" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.5"/><path d="M2 5h16M4 11h4" stroke="currentColor" strokeWidth="1.5"/></svg>}
      {t(open ? "creditShop.chooseMethod" : "creditShop.cardTitle")}
    </button>
    <div id={`${id}-panel`} hidden={!open} data-card-status={status} className={styles.cardFormPanel}>
      <h3 className={styles.cardFormTitle}>{t("creditShop.cardTitle")}</h3>
      {status === "loading" ? <p role="status" className={styles.cardFormNote}>{t("creditShop.cardLoading")}</p> : null}
      {status === "unavailable" ? <p role="status" className={styles.cardFormNote}>{t("creditShop.cardUnavailable")}</p> : null}
      {status === "error" ? <div role="status"><p className={styles.cardFormNote}>{t("creditShop.walletLoadFailed")}</p><button type="button" data-card-load-retry disabled={disabled} onClick={() => setAttempt(value => value + 1)} className={styles.cardLoadRetry}>{t("creditShop.walletLoadRetry")}</button></div> : null}
      <form hidden={status !== "ready" && status !== "loading"} aria-busy={status === "loading"} onSubmit={event => {
        event.preventDefault(); if (disabled) return;
        const data = new FormData(event.currentTarget); setInvalid(false);
        const selectedCountry = String(data.get("countryCode") || countryCode || "").trim().toUpperCase();
        const postalCode = String(data.get("postalCode") || "").trim();
        if (!selectedCountry || (AVS_POSTAL_REQUIRED_COUNTRIES.has(selectedCountry) && !postalCode)) {
          setInvalid(true);
          return;
        }
        void controller.current?.submit({ countryCode: selectedCountry, ...(postalCode ? { postalCode } : {}) });
      }}>
        <fieldset disabled={disabled || status !== "ready"} inert={disabled || status !== "ready" || undefined} className="grid min-w-0 gap-3">
          <p className={styles.cardFormNote}>{t("creditShop.cardSecure")}</p>
          {[["name", name, "cardName"], ["number", number, "cardNumber"]] .map(([key, ref, label]) => <div key={key as string} className="min-w-0"><p className={styles.cardFieldLabel}>{t(`creditShop.${label}`)}</p><div ref={ref as typeof name} data-card-field={key as string} className={CARD_FIELD_HOST} /></div>)}
          <div className="grid min-w-0 grid-cols-2 gap-3">
            <div className="min-w-0"><p className={styles.cardFieldLabel}>{t("creditShop.cardExpiry")}</p><div ref={expiry} data-card-field="expiry" className={CARD_FIELD_HOST} /></div>
            <div className="min-w-0"><p className={styles.cardFieldLabel}>{t("creditShop.cardCvv")}</p><div ref={cvv} data-card-field="cvv" className={CARD_FIELD_HOST} /></div>
          </div>
          <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
            <label className={styles.cardAddressField}>{t("creditShop.cardCountry")}<select name="countryCode" autoComplete="billing country" required value={countryCode} onChange={event => setCountryCode(event.target.value)} className={styles.cardAddressControl}><option value="" disabled>{t("creditShop.cardChooseCountry")}</option>{countries.map(country => <option key={country.code} value={country.code}>{country.name}</option>)}</select></label>
            <label className={styles.cardAddressField}>{t("creditShop.cardPostal")}{postalRequired ? " *" : ""}<input name="postalCode" autoComplete="billing postal-code" required={postalRequired} aria-required={postalRequired || undefined} maxLength={32} className={styles.cardAddressControl} /></label>
          </div>
          {invalid ? <p role="alert" className="text-xs leading-5 text-red-700">{t("creditShop.cardInvalid")}</p> : null}
          <button type="submit" data-card-pay disabled={disabled} className={styles.cardSubmit}>{t("creditShop.cardPay", { amount: formatUsd(amountCents) })}</button>
        </fieldset>
      </form>
    </div>
  </div>;
}
