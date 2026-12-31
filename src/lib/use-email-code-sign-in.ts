"use client";

import { useRef, useState } from "react";
import { EMAIL_CODE_LENGTH, normalizeSignInEmail } from "./auth-email-policy";
import { useEmailSignInCooldown } from "./use-email-sign-in-cooldown";
import { createBrowserSupabaseClient } from "./supabase-client";
import { trackEvent } from "./analytics";
import { isTurnstileClientEnabled } from "../components/turnstile-widget";

const codeFailure = {
  invalid_code: "invalidCode",
  expired_code: "expiredCode",
  used_code: "expiredCode",
  code_rate_limited: "codeRateLimited"
} as const;
type EmailError = (typeof codeFailure)[keyof typeof codeFailure] | "invalid" | "deliveryUnconfirmed" | "turnstileRequired" | "error";

const LAST_SIGNIN_EMAIL_KEY = "dreamface_last_signin_email";

function readRememberedEmail() {
  if (typeof window === "undefined") return "";
  try {
    return normalizeSignInEmail(window.localStorage.getItem(LAST_SIGNIN_EMAIL_KEY)) || "";
  } catch {
    return "";
  }
}

function rememberSignInEmail(address: string) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LAST_SIGNIN_EMAIL_KEY, address);
  } catch { /* optional browser storage */ }
}

export function useEmailCodeSignIn({ next, surface, marketingOptIn, initialEmail, onVerified }: { next: string; surface: "dialog" | "page"; marketingOptIn?: boolean; initialEmail?: string; onVerified?: () => void }) {
  const [email, setEmail] = useState(() => normalizeSignInEmail(initialEmail) || readRememberedEmail());
  const [code, setCode] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<EmailError | null>(null);
  const [busy, setBusy] = useState<"send" | "verify" | null>(null);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const inFlight = useRef(false);
  const { remaining, startCooldown } = useEmailSignInCooldown(email);

  async function send() {
    if (inFlight.current || remaining > 0) return;
    const address = normalizeSignInEmail(email);
    if (!address) { setError("invalid"); return; }
    rememberSignInEmail(address);
    if (isTurnstileClientEnabled && !turnstileToken) {
      setError("turnstileRequired");
      return;
    }
    inFlight.current = true;
    setBusy("send");
    setError(null);
    trackEvent("login_started", { method: "email", surface, next });
    try {
      const result = await createBrowserSupabaseClient().auth.signInWithOtp({
        email: address,
        ...(turnstileToken ? { turnstileToken } : {})
      });
      startCooldown(address, result.retryAfterSeconds);
      if (result.turnstileFailed) {
        setError("turnstileRequired");
        trackEvent("login_failed", { method: "email", surface });
        return;
      }
      if (result.error && !result.recentEmail && !result.codePending) throw result.error;
      setEmail(address);
      if (!result.recentEmail) setCode("");
      setSent(true);
      if (result.codePending) setError("deliveryUnconfirmed");
      if (!result.error) trackEvent("login_email_code_sent", { method: "email", surface, next });
    } catch {
      setError("error");
      trackEvent("login_failed", { method: "email", surface });
    } finally {
      inFlight.current = false;
      setBusy(null);
      if (isTurnstileClientEnabled) {
        setTurnstileToken("");
        setTurnstileResetKey((value) => value + 1);
      }
    }
  }

  async function verify() {
    if (inFlight.current || !sent || code.length !== EMAIL_CODE_LENGTH) return;
    inFlight.current = true;
    setBusy("verify");
    setError(null);
    try {
      const result = await createBrowserSupabaseClient().auth.verifyEmailCode({ email, code, marketingOptIn: marketingOptIn === true });
      if (result.ok) { onVerified?.(); return; }
      setError(codeFailure[result.error as keyof typeof codeFailure] || "error");
      trackEvent("login_failed", { method: "email", surface });
    } catch {
      setError("error");
      trackEvent("login_failed", { method: "email", surface });
    } finally {
      inFlight.current = false;
      setBusy(null);
    }
  }

  return {
    email, code, sent, busy, error, remaining, send, verify,
    turnstileToken, turnstileResetKey,
    setTurnstileToken(token: string) { setTurnstileToken(token); if (token && error === "turnstileRequired") setError(null); },
    changeEmail(value: string) { setEmail(value); setError(null); },
    changeCode(value: string) { setCode(value.replace(/\D/g, "").slice(0, EMAIL_CODE_LENGTH)); setError(null); },
    useDifferentEmail() { setSent(false); setCode(""); setError(null); }
  };
}
