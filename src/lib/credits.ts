import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { canonicalizeSignupEmail, evaluateSignupBonusPolicy } from "./signup-abuse-guard";
import { updateBrevoContactCreditsByUserId } from "./brevo-marketing";

export const SIGNUP_BONUS_CREDITS = 100;
export const LIMITED_REGION_SIGNUP_BONUS_CREDITS = 15;
export const UNKNOWN_COUNTRY_SIGNUP_BONUS_CREDITS = 0;
const LIMITED_SIGNUP_BONUS_COUNTRIES = new Set([
  "AF",
  "AO",
  "AQ",
  "BD",
  "BF",
  "BI",
  "BJ",
  "BO",
  "BT",
  "CD",
  "CF",
  "CG",
  "CI",
  "CM",
  "CN",
  "DJ",
  "EG",
  "EH",
  "ER",
  "ET",
  "GH",
  "GM",
  "GN",
  "GW",
  "HN",
  "HT",
  "ID",
  "IN",
  "IO",
  "IQ",
  "IR",
  "JO",
  "KE",
  "KG",
  "KH",
  "KI",
  "KM",
  "KP",
  "LA",
  "LB",
  "LK",
  "LR",
  "LS",
  "MA",
  "MG",
  "ML",
  "MM",
  "MR",
  "MW",
  "MZ",
  "NA",
  "NE",
  "NG",
  "NI",
  "NP",
  "PG",
  "PH",
  "PK",
  "PS",
  "RU",
  "RW",
  "SB",
  "SD",
  "SL",
  "SN",
  "SO",
  "SS",
  "ST",
  "SV",
  "SY",
  "SZ",
  "TD",
  "TG",
  "TJ",
  "TL",
  "TN",
  "TZ",
  "UG",
  "UZ",
  "VE",
  "VN",
  "VU",
  "WS",
  "YE",
  "ZM",
  "ZW"
]);

type CreditAccount = { user_id: string; balance: number; free_granted: boolean };
type EnsureCreditAccountOptions = {
  signupBonusCredits?: number;
  signupBonusReferenceId?: string | null;
};
type CreditApplyResult = {
  balance: number;
  ledger_id: number | string | null;
  duplicate: boolean;
  applied: boolean;
};
export type CreditLedgerEntry = {
  id: number | string;
  amount: number;
  reason: string;
  reference_id: string | null;
  created_at: string;
};

const devCreditAccounts = new Map<string, CreditAccount>();
const devCreditLedger = new Map<string, CreditLedgerEntry[]>();

function canUseDevCreditFallback() {
  return process.env.NODE_ENV !== "production";
}

export function getDevCreditAccount(userId: string) {
  const existing = devCreditAccounts.get(userId);
  if (existing) return existing;

  const account = {
    user_id: userId,
    balance: SIGNUP_BONUS_CREDITS,
    free_granted: true
  };
  devCreditAccounts.set(userId, account);
  return account;
}

export function addDevCredits(userId: string, amount: number) {
  const account = getDevCreditAccount(userId);
  const next = { ...account, balance: account.balance + amount };
  devCreditAccounts.set(userId, next);
  addDevLedgerEntry(userId, amount, "manual_top_up_dev");
  return next.balance;
}

function addDevLedgerEntry(userId: string, amount: number, reason: string, referenceId?: string) {
  const entries = devCreditLedger.get(userId) || [];
  if (referenceId && entries.some((entry) => entry.reason === reason && entry.reference_id === referenceId)) {
    return;
  }
  entries.unshift({
    id: `dev_${Date.now()}_${entries.length}`,
    amount,
    reason,
    reference_id: referenceId || null,
    created_at: new Date().toISOString()
  });
  devCreditLedger.set(userId, entries.slice(0, 50));
}

export function getDevCreditLedger(userId: string) {
  return devCreditLedger.get(userId) || [];
}

export function getRequestIp(headers: Headers) {
  const candidates = [
    headers.get("cf-connecting-ip"),
    headers.get("x-real-ip"),
    headers.get("x-forwarded-for")?.split(",")[0],
    headers.get("forwarded")?.match(/for="?([^;,"]+)/i)?.[1]
  ];
  return candidates.map((value) => value?.trim()).find(Boolean) || null;
}

function cleanCountryCode(value: string | null) {
  const code = value?.trim().toUpperCase();
  // Reject Cloudflare unknown ("XX") and Tor exit node ("T1") codes.
  return code && /^[A-Z]{2}$/.test(code) && code !== "XX" && code !== "T1" ? code : null;
}

export function getRequestCountryCode(headers: Headers) {
  // Only trust edge-injected geo headers; ignore client-spoofable X-Country-Code.
  return (
    cleanCountryCode(headers.get("cf-ipcountry")) ||
    cleanCountryCode(headers.get("x-vercel-ip-country")) ||
    cleanCountryCode(headers.get("cloudfront-viewer-country"))
  );
}

export function signupBonusCreditsForCountry(countryCode: string | null) {
  // Fail closed: missing/unknown/Tor country receives 0 free signup credits.
  if (!countryCode) return UNKNOWN_COUNTRY_SIGNUP_BONUS_CREDITS;
  return LIMITED_SIGNUP_BONUS_COUNTRIES.has(countryCode)
    ? LIMITED_REGION_SIGNUP_BONUS_CREDITS
    : SIGNUP_BONUS_CREDITS;
}

function signupIpSecret() {
  const secret = process.env.SIGNUP_IP_SECRET || process.env.AUTH_SESSION_SECRET || process.env.MYSQL_PASSWORD;
  if (!secret && process.env.NODE_ENV === "production") throw new Error("Signup signing is not configured.");
  return secret || "local-signup-ip-secret";
}

function expandIpv6Groups(ip: string): string[] | null {
  const withoutZone = ip.split("%")[0].trim().toLowerCase();
  const [head, tail, extra] = withoutZone.split("::");
  if (extra !== undefined) return null;

  const parsePart = (part: string): string[] | null => {
    if (!part) return [];
    const tokens = part.split(":");
    const groups: string[] = [];
    for (let i = 0; i < tokens.length; i += 1) {
      const token = tokens[i];
      if (token.includes(".")) {
        if (i !== tokens.length - 1 || isIP(token) !== 4) return null;
        const octets = token.split(".").map((n) => Number.parseInt(n, 10));
        groups.push(((octets[0] << 8) | octets[1]).toString(16).padStart(4, "0"));
        groups.push(((octets[2] << 8) | octets[3]).toString(16).padStart(4, "0"));
      } else if (/^[0-9a-f]{1,4}$/.test(token)) {
        groups.push(token.padStart(4, "0"));
      } else {
        return null;
      }
    }
    return groups;
  };

  const left = parsePart(head);
  const right = tail !== undefined ? parsePart(tail) : [];
  if (!left || !right) return null;
  if (tail === undefined) return left.length === 8 ? left : null;
  const missing = 8 - (left.length + right.length);
  if (missing < 1) return null;
  return [...left, ...Array(missing).fill("0000"), ...right];
}

/**
 * Normalizes IP addresses for free-credit and daily-free deduplication:
 * - IPv4 addresses stay exact (preserves existing claim hashes).
 * - IPv4-mapped IPv6 (`::ffff:1.2.3.4`) collapses to the underlying IPv4.
 * - Native IPv6 collapses to its canonical `/64` prefix so rotating host
 *   suffixes inside a single residential or VPS `/64` cannot farm bonuses.
 */
export function normalizeIpForAbuseClaim(ip: string): string {
  const cleaned = ip.trim().toLowerCase().replace(/^\[|\]$/g, "");
  if (!cleaned) return "";
  const version = isIP(cleaned);
  if (version === 4) return cleaned;
  if (version === 6) {
    const groups = expandIpv6Groups(cleaned);
    if (!groups) return cleaned;
    if (
      groups[0] === "0000" &&
      groups[1] === "0000" &&
      groups[2] === "0000" &&
      groups[3] === "0000" &&
      groups[4] === "0000" &&
      groups[5] === "ffff"
    ) {
      const hi = Number.parseInt(groups[6], 16);
      const lo = Number.parseInt(groups[7], 16);
      return `${(hi >> 8) & 0xff}.${hi & 0xff}.${(lo >> 8) & 0xff}.${lo & 0xff}`;
    }
    return `${groups[0]}:${groups[1]}:${groups[2]}:${groups[3]}::/64`;
  }
  return cleaned;
}

export function hashSignupIp(ip: string) {
  return createHmac("sha256", signupIpSecret()).update(normalizeIpForAbuseClaim(ip)).digest("hex");
}

export async function claimSignupBonusForIp(admin: any, userId: string, ip: string | null) {
  if (!ip) {
    return { allowed: false, ipHash: null, duplicateUserId: null };
  }

  const ipHash = hashSignupIp(ip);
  const { error } = await admin.from("signup_ip_claims").insert({
    ip_hash: ipHash,
    user_id: userId
  });

  if (!error) {
    return { allowed: true, ipHash, duplicateUserId: null };
  }

  if (error.code !== "23505") {
    throw error;
  }

  const { data, error: selectError } = await admin
    .from("signup_ip_claims")
    .select("user_id")
    .eq("ip_hash", ipHash)
    .maybeSingle();

  if (selectError) {
    throw selectError;
  }

  const duplicateUserId = typeof data?.user_id === "string" ? data.user_id : null;
  return {
    allowed: duplicateUserId === userId,
    ipHash,
    duplicateUserId
  };
}

export async function getCreditAccount(admin: any, userId: string) {
  const { data, error } = await admin
    .from("user_credit_accounts")
    .select("user_id, balance, free_granted")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return (data as CreditAccount | null) || null;
}

export async function ensureCreditAccount(admin: any, userId: string, options: EnsureCreditAccountOptions = {}) {
  const signupBonusCredits = Math.max(0, Math.trunc(options.signupBonusCredits || 0));
  try {
    const existing = await getCreditAccount(admin, userId);
    if (existing) {
      return existing;
    }

    const { data, error } = await admin
      .from("user_credit_accounts")
      .upsert(
        {
          user_id: userId,
          balance: signupBonusCredits,
          free_granted: signupBonusCredits > 0
        },
        { onConflict: "user_id", ignoreDuplicates: true }
      )
      .select("user_id, balance, free_granted")
      .maybeSingle();

    if (error) {
      throw error;
    }

    if (!data) {
      const { data: selected, error: selectedError } = await admin
        .from("user_credit_accounts")
        .select("user_id, balance, free_granted")
        .eq("user_id", userId)
        .single();

      if (selectedError) {
        throw selectedError;
      }
      return selected as CreditAccount;
    }

    if (signupBonusCredits > 0) {
      await admin.from("credit_ledger").insert({
        user_id: userId,
        amount: signupBonusCredits,
        reason: "signup_bonus",
        reference_id: options.signupBonusReferenceId || null
      });
    }

    return data as CreditAccount;
  } catch (error) {
    if (canUseDevCreditFallback()) {
      return getDevCreditAccount(userId);
    }
    throw error;
  }
}

export type SignupCreditContext = {
  email?: string | null;
  provider?: "email" | "google" | null;
  hostedDomain?: string | null;
  deviceId?: string | null;
};

async function claimSignupKey(admin: any, userId: string, claimKey: string) {
  const { error } = await admin.from("signup_ip_claims").insert({
    ip_hash: claimKey,
    user_id: userId
  });
  if (!error) return { allowed: true, duplicateUserId: null as string | null };
  if (error.code !== "23505") throw error;
  const { data, error: selectError } = await admin
    .from("signup_ip_claims")
    .select("user_id")
    .eq("ip_hash", claimKey)
    .maybeSingle();
  if (selectError) throw selectError;
  const duplicateUserId = typeof data?.user_id === "string" ? data.user_id : null;
  return { allowed: duplicateUserId === userId, duplicateUserId };
}

export async function ensureSignupCreditAccount(
  admin: any,
  userId: string,
  headers: Headers,
  context: SignupCreditContext = {}
) {
  const existingAccount = await getCreditAccount(admin, userId);
  if (existingAccount) return existingAccount;

  let email = context.email;
  let provider = context.provider;
  let hostedDomain = context.hostedDomain;
  if ((provider === undefined || email === undefined || hostedDomain === undefined) && typeof admin?.from === "function") {
    try {
      const { data: userRow } = await admin
        .from("users")
        .select("email, provider, raw_user_meta_data")
        .eq("id", userId)
        .maybeSingle();
      if (email === undefined && typeof userRow?.email === "string") email = userRow.email;
      if (provider === undefined && (userRow?.provider === "email" || userRow?.provider === "google")) {
        provider = userRow.provider;
      }
      if (hostedDomain === undefined && userRow?.raw_user_meta_data) {
        const meta = typeof userRow.raw_user_meta_data === "string"
          ? JSON.parse(userRow.raw_user_meta_data)
          : userRow.raw_user_meta_data;
        if (meta && typeof meta === "object" && typeof (meta as { hd?: unknown }).hd === "string") {
          hostedDomain = (meta as { hd: string }).hd;
        }
      }
    } catch {
      // Isolated fixtures without a users table fall back to caller context.
    }
  }

  const countryCode = getRequestCountryCode(headers);
  const countryBonusCredits = signupBonusCreditsForCountry(countryCode);
  const evaluation = evaluateSignupBonusPolicy({
    countryCode,
    countryBonusCredits,
    email,
    provider,
    hostedDomain
  });

  if (evaluation.credits <= 0) {
    return ensureCreditAccount(admin, userId, {
      signupBonusCredits: 0,
      signupBonusReferenceId: null
    });
  }

  const signupClaim = await claimSignupBonusForIp(admin, userId, getRequestIp(headers));
  let allowed = signupClaim.allowed;

  const canonicalEmail = canonicalizeSignupEmail(email);
  if (allowed && canonicalEmail) {
    const emailClaim = await claimSignupKey(admin, userId, `email:${hashSignupIp(canonicalEmail)}`);
    if (!emailClaim.allowed) allowed = false;
  }

  if (
    allowed &&
    canonicalEmail &&
    email &&
    email.trim().toLowerCase() !== canonicalEmail &&
    typeof admin?.from === "function"
  ) {
    try {
      const { data: baseUser } = await admin
        .from("users")
        .select("id")
        .eq("email", canonicalEmail)
        .maybeSingle();
      if (typeof baseUser?.id === "string" && baseUser.id !== userId) {
        allowed = false;
      }
    } catch {
      // Isolated fixtures without a users table skip legacy canonical lookup.
    }
  }

  if (allowed && context.deviceId) {
    const deviceClaim = await claimSignupKey(admin, userId, `device:${hashSignupIp(context.deviceId)}`);
    if (!deviceClaim.allowed) allowed = false;
  }

  return ensureCreditAccount(admin, userId, {
    signupBonusCredits: allowed ? evaluation.credits : 0,
    signupBonusReferenceId: allowed ? signupClaim.ipHash : null
  });
}

async function applyCreditLedgerOnce(
  admin: any,
  userId: string,
  amount: number,
  reason: string,
  referenceId: string | null,
  allowNegative = false
) {
  const { data, error } = await admin.rpc("apply_credit_ledger_once", {
    p_user_id: userId,
    p_amount: amount,
    p_reason: reason,
    p_reference_id: referenceId,
    p_allow_negative: allowNegative
  });

  if (error) {
    throw error;
  }

  const result = Array.isArray(data) ? data[0] : data;
  if (!result || typeof result.balance !== "number") {
    throw new Error("Credit ledger operation did not return a balance.");
  }

  return result as CreditApplyResult;
}

async function addCreditsLegacy(admin: any, userId: string, amount: number, reason: string, referenceId?: string) {
  const account = await ensureCreditAccount(admin, userId);
  const nextBalance = account.balance + amount;

  if (canUseDevCreditFallback() && devCreditAccounts.has(userId)) {
    devCreditAccounts.set(userId, { ...account, balance: nextBalance });
    addDevLedgerEntry(userId, amount, reason, referenceId);
    return nextBalance;
  }

  const { error } = await admin
    .from("user_credit_accounts")
    .update({
      balance: nextBalance,
      updated_at: new Date().toISOString()
    })
    .eq("user_id", userId);

  if (error) {
    throw error;
  }

  await admin.from("credit_ledger").insert({
    user_id: userId,
    amount,
    reason,
    reference_id: referenceId || null
  });

  return nextBalance;
}

function isPaidCreditReason(reason: string) {
  return /purchase|paypal|stripe|dodo|subscription|pack|checkout|topup|top_up/i.test(reason);
}

export async function addCreditsWithStatus(admin: any, userId: string, amount: number, reason: string, referenceId?: string): Promise<{ balance: number; applied: boolean; duplicate: boolean }> {
  await ensureCreditAccount(admin, userId);

  if (canUseDevCreditFallback() && devCreditAccounts.has(userId)) {
    const existed = Boolean(
      referenceId && (devCreditLedger.get(userId) || []).some((entry) => entry.reason === reason && entry.reference_id === referenceId)
    );
    const balance = await addCreditsLegacy(admin, userId, amount, reason, referenceId);
    return { balance, applied: !existed, duplicate: existed };
  }

  const result = await applyCreditLedgerOnce(admin, userId, amount, reason, referenceId || null);
  void updateBrevoContactCreditsByUserId(userId, result.balance, { isPaid: isPaidCreditReason(reason) });
  return { balance: result.balance, applied: result.applied === true && !result.duplicate, duplicate: result.duplicate === true };
}

export async function addCredits(admin: any, userId: string, amount: number, reason: string, referenceId?: string) {
  const result = await addCreditsWithStatus(admin, userId, amount, reason, referenceId);
  return result.balance;
}

export async function refundCredits(admin: any, userId: string, amount: number, reason: string, referenceId: string) {
  if (canUseDevCreditFallback() && devCreditAccounts.has(userId)) {
    const alreadyRefunded = getDevCreditLedger(userId).some(
      (entry) => entry.reason === reason && entry.reference_id === referenceId
    );
    if (alreadyRefunded) return getDevCreditAccount(userId).balance;
    const account = getDevCreditAccount(userId);
    const balance = account.balance + amount;
    devCreditAccounts.set(userId, { ...account, balance });
    addDevLedgerEntry(userId, amount, reason, referenceId);
    return balance;
  }

  return addCredits(admin, userId, amount, reason, referenceId);
}

export async function listCreditLedger(admin: any, userId: string) {
  if (canUseDevCreditFallback() && devCreditAccounts.has(userId)) {
    return getDevCreditLedger(userId);
  }

  const { data, error } = await admin
    .from("credit_ledger")
    .select("id, amount, reason, reference_id, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    throw error;
  }

  return (data || []) as CreditLedgerEntry[];
}

export async function spendCredits(admin: any, userId: string, amount: number, reason: string, referenceId?: string) {
  const account = await ensureCreditAccount(admin, userId);

  if (account.balance < amount) {
    return {
      ok: false as const,
      balance: account.balance
    };
  }

  if (canUseDevCreditFallback() && devCreditAccounts.has(userId)) {
    if (referenceId) {
      const existingCharge = getDevCreditLedger(userId).some(
        (entry) => entry.reason === reason && entry.reference_id === referenceId
      );
      if (existingCharge) {
        return {
          ok: true as const,
          balance: account.balance,
          duplicate: true as const
        };
      }
    }
    const nextBalance = account.balance - amount;
    devCreditAccounts.set(userId, { ...account, balance: nextBalance });
    addDevLedgerEntry(userId, -amount, reason, referenceId);
    return {
      ok: true as const,
      balance: nextBalance
    };
  }

  const result = await applyCreditLedgerOnce(admin, userId, -amount, reason, referenceId || null);
  if (!result.applied && !result.duplicate) {
    return {
      ok: false as const,
      balance: result.balance
    };
  }

  if (result.applied) {
    void updateBrevoContactCreditsByUserId(userId, result.balance);
  }

  return {
    ok: true as const,
    balance: result.balance,
    duplicate: result.duplicate ? (true as const) : undefined
  };
}
