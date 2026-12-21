export type TurnstileVerificationResult =
  | { ok: true; skipped?: boolean }
  | { ok: false; reason: "missing_token" | "verification_failed" | "unavailable" };

const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export function isTurnstileServerConfigured(): boolean {
  return Boolean(process.env.TURNSTILE_SECRET_KEY?.trim());
}

/**
 * Verifies a Cloudflare Turnstile response token when TURNSTILE_SECRET_KEY is
 * configured. When unconfigured (local dev or before keys are provisioned),
 * returns `{ ok: true, skipped: true }` without making any network call.
 */
export async function verifyTurnstileToken(
  token: unknown,
  remoteIp?: string | null
): Promise<TurnstileVerificationResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) {
    return { ok: true, skipped: true };
  }
  const responseToken = typeof token === "string" ? token.trim() : "";
  if (!responseToken || responseToken.length > 2048) {
    return { ok: false, reason: "missing_token" };
  }

  try {
    const form = new URLSearchParams({
      secret,
      response: responseToken
    });
    if (remoteIp && remoteIp !== "unknown") {
      form.set("remoteip", remoteIp);
    }

    const res = await fetch(TURNSTILE_VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: form,
      cache: "no-store",
      signal: AbortSignal.timeout(5_000)
    });
    if (!res.ok) {
      return { ok: false, reason: "unavailable" };
    }
    const payload = (await res.json().catch(() => null)) as { success?: unknown } | null;
    if (payload?.success === true) {
      return { ok: true };
    }
    return { ok: false, reason: "verification_failed" };
  } catch {
    return { ok: false, reason: "unavailable" };
  }
}
