import type { RowDataPacket } from "mysql2/promise";
import { mysqlExecute } from "./mysql";

const BREVO_API_BASE = "https://api.brevo.com/v3";
const DEFAULT_MARKETING_LIST_ID = 6;
const BREVO_TIMEOUT_MS = 4000;

const PT_COUNTRIES = new Set(["BR", "PT"]);
const DE_COUNTRIES = new Set(["DE", "AT", "CH"]);
const FR_COUNTRIES = new Set(["FR", "BE", "LU"]);
const ES_COUNTRIES = new Set([
  "ES", "AR", "MX", "CO", "CL", "PE", "VE", "EC", "GT",
  "CU", "BO", "DO", "HN", "PY", "SV", "NI", "CR", "PA", "UY"
]);
const AR_COUNTRIES = new Set([
  "SA", "EG", "AE", "YE", "IQ", "JO", "KW", "LB", "LY",
  "MA", "OM", "QA", "SY", "TN", "DZ", "BH", "PS", "SD"
]);

export function brevoLocaleForCountry(countryCode: string | null | undefined): string {
  const code = countryCode?.trim().toUpperCase();
  if (!code) return "en";
  if (PT_COUNTRIES.has(code)) return "pt";
  if (DE_COUNTRIES.has(code)) return "de";
  if (FR_COUNTRIES.has(code)) return "fr";
  if (ES_COUNTRIES.has(code)) return "es";
  if (AR_COUNTRIES.has(code)) return "ar";
  if (code === "JP") return "ja";
  return "en";
}

function getBrevoConfig() {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  if (!apiKey) return null;
  const parsedListId = Number(process.env.BREVO_MARKETING_LIST_ID || DEFAULT_MARKETING_LIST_ID);
  const listId = Number.isFinite(parsedListId) && parsedListId > 0 ? parsedListId : DEFAULT_MARKETING_LIST_ID;
  return { apiKey, listId };
}

async function brevoFetch(path: string, method: "POST" | "PUT", body: Record<string, unknown>, apiKey: string) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), BREVO_TIMEOUT_MS);
  try {
    await fetch(`${BREVO_API_BASE}${path}`, {
      method,
      headers: {
        "api-key": apiKey,
        "accept": "application/json",
        "content-type": "application/json"
      },
      body: JSON.stringify(body),
      signal: controller.signal,
      cache: "no-store"
    });
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Syncs an explicitly opted-in user to the Brevo marketing list.
 * Fire-and-forget safe: never throws and never blocks auth.
 */
export async function syncOptedInContactToBrevo(input: {
  email: string | null | undefined;
  credits: number;
  countryCode?: string | null;
  isPaid?: boolean;
}) {
  const cfg = getBrevoConfig();
  const email = input.email?.trim().toLowerCase();
  if (!cfg || !email || email.endsWith(".invalid")) return;

  const country = input.countryCode?.trim().toUpperCase() || "UNKNOWN";
  const locale = brevoLocaleForCountry(country);

  try {
    await brevoFetch(
      "/contacts",
      "POST",
      {
        email,
        updateEnabled: true,
        listIds: [cfg.listId],
        attributes: {
          CREDITS: input.credits,
          COUNTRY: country,
          LOCALE: locale,
          IS_PAID: input.isPaid === true
        }
      },
      cfg.apiKey
    );
  } catch {
    // Non-blocking: never break signup or auth on Brevo network issues.
  }
}

function parseMeta(raw: unknown): Record<string, unknown> {
  if (!raw) return {};
  if (typeof raw === "object") return raw as Record<string, unknown>;
  if (typeof raw === "string") {
    try {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? (parsed as Record<string, unknown>) : {};
    } catch {
      return {};
    }
  }
  return {};
}

/**
 * Updates CREDITS (and optionally IS_PAID) in Brevo only for users who
 * explicitly opted in to marketing emails. Fire-and-forget safe.
 */
export async function updateBrevoContactCreditsByUserId(
  userId: string,
  balance: number,
  options: { isPaid?: boolean } = {}
) {
  const cfg = getBrevoConfig();
  if (!cfg || !userId) return;

  try {
    const rows = await mysqlExecute<RowDataPacket[]>(
      "select email, raw_user_meta_data from users where id = ? limit 1",
      [userId]
    );
    const row = rows[0];
    const email = row?.email ? String(row.email).trim().toLowerCase() : null;
    if (!email || email.endsWith(".invalid")) return;

    const meta = parseMeta(row.raw_user_meta_data);
    if (meta.marketingOptIn !== true) return;

    const attributes: Record<string, unknown> = { CREDITS: balance };
    if (options.isPaid === true) attributes.IS_PAID = true;

    await brevoFetch(
      `/contacts/${encodeURIComponent(email)}`,
      "PUT",
      { attributes },
      cfg.apiKey
    );
  } catch {
    // Non-blocking: never break generation or billing on Brevo network issues.
  }
}
