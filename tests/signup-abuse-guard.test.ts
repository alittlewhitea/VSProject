import test from "node:test";
import assert from "node:assert/strict";
import {
  canonicalizeSignupEmail,
  evaluateSignupBonusPolicy,
  hasExcessiveGmailDots,
  hasInvalidGmailLocalPart,
  hasPlusAliasEmail,
  isDisposableSignupEmail,
  isTrustedFreeBonusEmailDomain,
  isTrustedGoogleOAuthBonusDomain
} from "../src/lib/signup-abuse-guard";
import {
  getRequestCountryCode,
  hashSignupIp,
  normalizeIpForAbuseClaim,
  signupBonusCreditsForCountry
} from "../src/lib/credits";
import { verifyTurnstileToken } from "../src/lib/turnstile";
import { assertGenerationCapacity, GenerationCapacityError } from "../src/lib/generation-capacity";

test("disposable email guard catches Toboxes, rotating temp domains, and bundled blocklist", () => {
  for (const address of [
    "bot@toboxes.com",
    "u1@sub.toboxes.net",
    "x@my.toboxes.xyz",
    "a@mailpotus.com",
    "b@vedm.pro",
    "c@yxlbyb9g1w.asia",
    "d@mailinator.com",
    "e@sub.guerrillamail.com",
    "u1@kaopu1218.us",
    "u2@2kk.team",
    "u3@spoilmail.com",
    "u4@goodto.be-confident.store"
  ]) {
    assert.equal(isDisposableSignupEmail(address), true, `Expected disposable: ${address}`);
  }
  for (const legit of ["alice@gmail.com", "bob@outlook.com", "student@stanford.edu", "founder@acme-studio.io"]) {
    assert.equal(isDisposableSignupEmail(legit), false, `Expected non-disposable: ${legit}`);
  }
});

test("canonicalizeSignupEmail collapses Gmail dots and +aliases", () => {
  assert.equal(canonicalizeSignupEmail("A.l.i.c.e+bot99@googlemail.com"), "alice@gmail.com");
  assert.equal(canonicalizeSignupEmail("alice@gmail.com"), "alice@gmail.com");
  assert.equal(canonicalizeSignupEmail("user+promo@outlook.com"), "user@outlook.com");
  assert.equal(canonicalizeSignupEmail("user+tag@custom-company.io"), "user+tag@custom-company.io");
});

test("plus-alias and excessive Gmail dot-trick emails are blocked from free signup credits", () => {
  assert.equal(hasPlusAliasEmail("someone+eck@gmail.com"), true);
  assert.equal(hasPlusAliasEmail("USER+1@OUTLOOK.COM"), true);
  assert.equal(hasPlusAliasEmail("alice@gmail.com"), false);
  assert.equal(hasPlusAliasEmail("first.last@gmail.com"), false);

  assert.equal(hasExcessiveGmailDots("a.b.c.d@gmail.com"), true);
  assert.equal(hasExcessiveGmailDots("j.o.h.n.d.o.e@googlemail.com"), true);
  assert.equal(hasExcessiveGmailDots("alice..bob@gmail.com"), true);
  assert.equal(hasExcessiveGmailDots("first.last@gmail.com"), false);
  assert.equal(hasExcessiveGmailDots("first.middle.last@gmail.com"), false);
  assert.equal(hasExcessiveGmailDots("a.b.c.d@company.com"), false);

  assert.equal(hasInvalidGmailLocalPart("alice-1@gmail.com"), true);
  assert.equal(hasInvalidGmailLocalPart("alice_1@gmail.com"), true);
  assert.equal(hasInvalidGmailLocalPart("alice..bob@gmail.com"), true);
  assert.equal(hasInvalidGmailLocalPart(".alice@gmail.com"), true);
  assert.equal(hasInvalidGmailLocalPart("first.last@gmail.com"), false);
  assert.equal(hasInvalidGmailLocalPart("alice-1@company.com"), false);

  assert.deepEqual(
    evaluateSignupBonusPolicy({ countryCode: "US", countryBonusCredits: 100, email: "someone+eck@gmail.com", provider: "email" }),
    { credits: 0, reason: "plus_alias_email" }
  );
  assert.deepEqual(
    evaluateSignupBonusPolicy({ countryCode: "US", countryBonusCredits: 100, email: "someone+eck@gmail.com", provider: "google" }),
    { credits: 0, reason: "plus_alias_email" }
  );
  assert.deepEqual(
    evaluateSignupBonusPolicy({ countryCode: "US", countryBonusCredits: 100, email: "a.b.c.d@gmail.com", provider: "email" }),
    { credits: 0, reason: "gmail_dot_alias" }
  );
  assert.deepEqual(
    evaluateSignupBonusPolicy({ countryCode: "US", countryBonusCredits: 100, email: "first.last@gmail.com", provider: "email" }),
    { credits: 100, reason: "eligible" }
  );
});

test("missing, unknown, Tor, and spoofed country headers fail closed to 0 signup credits", () => {
  assert.equal(signupBonusCreditsForCountry(null), 0);
  assert.equal(signupBonusCreditsForCountry("US"), 100);
  assert.equal(signupBonusCreditsForCountry("IN"), 15);
  assert.equal(signupBonusCreditsForCountry("CN"), 15);

  assert.equal(getRequestCountryCode(new Headers()), null);
  assert.equal(getRequestCountryCode(new Headers({ "cf-ipcountry": "XX" })), null);
  assert.equal(getRequestCountryCode(new Headers({ "cf-ipcountry": "T1" })), null);
  assert.equal(getRequestCountryCode(new Headers({ "x-country-code": "US" })), null);
  assert.equal(getRequestCountryCode(new Headers({ "cf-ipcountry": "US" })), "US");
});

test("evaluateSignupBonusPolicy allows Gmail OTP in non-limited countries while restricting limited countries and Microsoft bulk domains", () => {
  const prevEmailBonus = process.env.SIGNUP_EMAIL_OTP_BONUS;
  delete process.env.SIGNUP_EMAIL_OTP_BONUS;
  try {
    assert.equal(
      evaluateSignupBonusPolicy({ countryCode: null, countryBonusCredits: 0, email: "alice@gmail.com", provider: "google" }).credits,
      0
    );
    assert.equal(
      evaluateSignupBonusPolicy({ countryCode: "US", countryBonusCredits: 100, email: "bot@toboxes.com", provider: "email" }).credits,
      0
    );
    assert.equal(
      evaluateSignupBonusPolicy({ countryCode: "US", countryBonusCredits: 100, email: "bot@brandnew-burner-999.xyz", provider: "email" }).credits,
      0
    );
    assert.deepEqual(
      evaluateSignupBonusPolicy({ countryCode: "US", countryBonusCredits: 100, email: "bot@outlook.com", provider: "email" }),
      { credits: 0, reason: "email_otp_disabled" }
    );
    // Gmail OTP in non-limited countries (e.g. US, ES) receives full starter credits.
    assert.deepEqual(
      evaluateSignupBonusPolicy({ countryCode: "US", countryBonusCredits: 100, email: "alice@gmail.com", provider: "email" }),
      { credits: 100, reason: "eligible" }
    );
    assert.deepEqual(
      evaluateSignupBonusPolicy({ countryCode: "ES", countryBonusCredits: 100, email: "maria@googlemail.com", provider: "email" }),
      { credits: 100, reason: "eligible" }
    );
    // Gmail OTP in limited countries remains 0 by default (must use Google OAuth for 15 credits).
    assert.deepEqual(
      evaluateSignupBonusPolicy({ countryCode: "IN", countryBonusCredits: 15, email: "alice@gmail.com", provider: "email" }),
      { credits: 0, reason: "email_otp_disabled" }
    );
    assert.deepEqual(
      evaluateSignupBonusPolicy({ countryCode: "CN", countryBonusCredits: 15, email: "alice@gmail.com", provider: "email" }),
      { credits: 0, reason: "email_otp_disabled" }
    );
    // Google OAuth custom / Workspace domains receive 0 starter credits (can still sign in and buy packs).
    assert.deepEqual(
      evaluateSignupBonusPolicy({ countryCode: "US", countryBonusCredits: 100, email: "founder@acme-company.com", provider: "google" }),
      { credits: 0, reason: "untrusted_email_domain" }
    );
    assert.deepEqual(
      evaluateSignupBonusPolicy({ countryCode: "US", countryBonusCredits: 100, email: "bot1@fresh-workspace.io", provider: "google", hostedDomain: "fresh-workspace.io" }),
      { credits: 0, reason: "workspace_domain" }
    );
    assert.deepEqual(
      evaluateSignupBonusPolicy({ countryCode: "US", countryBonusCredits: 100, email: "bot1@kaopu1218.us", provider: "google", hostedDomain: "kaopu1218.us" }),
      { credits: 0, reason: "disposable_email" }
    );
    assert.equal(isTrustedGoogleOAuthBonusDomain("founder@acme-company.com"), false);
    assert.equal(isTrustedGoogleOAuthBonusDomain("student@stanford.edu"), false);
    for (const consumerEmail of ["alice@gmail.com", "bob@yahoo.com", "user@outlook.com", "user@hotmail.com", "user@icloud.com", "user@t-online.de"]) {
      assert.equal(isTrustedGoogleOAuthBonusDomain(consumerEmail), true, `Expected trusted Google OAuth consumer domain: ${consumerEmail}`);
      assert.equal(
        evaluateSignupBonusPolicy({ countryCode: "US", countryBonusCredits: 100, email: consumerEmail, provider: "google" }).credits,
        100
      );
    }
    assert.equal(
      evaluateSignupBonusPolicy({ countryCode: "IN", countryBonusCredits: 15, email: "alice@gmail.com", provider: "google" }).credits,
      15
    );

    // When an operator explicitly enables a bounded Email-OTP bonus, Microsoft
    // bulk domains (outlook/hotmail/live/msn) remain excluded from trusted domains.
    process.env.SIGNUP_EMAIL_OTP_BONUS = "15";
    assert.equal(
      evaluateSignupBonusPolicy({ countryCode: "IN", countryBonusCredits: 15, email: "alice@gmail.com", provider: "email" }).credits,
      15
    );
    assert.equal(
      evaluateSignupBonusPolicy({ countryCode: "US", countryBonusCredits: 100, email: "student@mit.edu", provider: "email" }).credits,
      15
    );
    for (const msEmail of ["a@outlook.com", "b@hotmail.com", "c@live.com", "d@msn.com"]) {
      assert.equal(isTrustedFreeBonusEmailDomain(msEmail), false, `Expected Microsoft domain excluded: ${msEmail}`);
      assert.equal(
        evaluateSignupBonusPolicy({ countryCode: "US", countryBonusCredits: 100, email: msEmail, provider: "email" }).credits,
        0
      );
    }
    assert.equal(isTrustedFreeBonusEmailDomain("fixture@example.invalid"), true);
  } finally {
    if (prevEmailBonus === undefined) delete process.env.SIGNUP_EMAIL_OTP_BONUS;
    else process.env.SIGNUP_EMAIL_OTP_BONUS = prevEmailBonus;
  }
});

test("normalizeIpForAbuseClaim and hashSignupIp collapse IPv6 /64 prefixes and IPv4-mapped IPv6 addresses", () => {
  assert.equal(normalizeIpForAbuseClaim("203.0.113.5"), "203.0.113.5");
  assert.equal(normalizeIpForAbuseClaim("::ffff:203.0.113.5"), "203.0.113.5");
  assert.equal(hashSignupIp("::ffff:203.0.113.5"), hashSignupIp("203.0.113.5"));

  assert.equal(normalizeIpForAbuseClaim("2001:db8:abcd:1234::1"), "2001:0db8:abcd:1234::/64");
  assert.equal(normalizeIpForAbuseClaim("2001:0db8:abcd:1234:ffff:eeee:dddd:cccc"), "2001:0db8:abcd:1234::/64");
  assert.equal(hashSignupIp("2001:db8:abcd:1234::1"), hashSignupIp("2001:0db8:abcd:1234:9999:8888::42"));
  assert.notEqual(hashSignupIp("2001:db8:abcd:1234::1"), hashSignupIp("2001:db8:abcd:1235::1"));
});

test("verifyTurnstileToken skips when unconfigured and verifies against Cloudflare when configured", async () => {
  const prevSecret = process.env.TURNSTILE_SECRET_KEY;
  const prevFetch = globalThis.fetch;
  delete process.env.TURNSTILE_SECRET_KEY;
  try {
    assert.deepEqual(await verifyTurnstileToken(undefined, "203.0.113.1"), { ok: true, skipped: true });

    process.env.TURNSTILE_SECRET_KEY = "test-turnstile-secret";
    assert.deepEqual(await verifyTurnstileToken("", "203.0.113.1"), { ok: false, reason: "missing_token" });

    globalThis.fetch = (async () => Response.json({ success: true })) as typeof fetch;
    assert.deepEqual(await verifyTurnstileToken("valid-token", "203.0.113.1"), { ok: true });

    globalThis.fetch = (async () => Response.json({ success: false })) as typeof fetch;
    assert.deepEqual(await verifyTurnstileToken("bad-token", "203.0.113.1"), { ok: false, reason: "verification_failed" });
  } finally {
    if (prevSecret === undefined) delete process.env.TURNSTILE_SECRET_KEY;
    else process.env.TURNSTILE_SECRET_KEY = prevSecret;
    globalThis.fetch = prevFetch;
  }
});

test("assertGenerationCapacity caps unpaid free-bonus accounts to 1 concurrent task while paid accounts keep 5", async () => {
  const makeConnection = (activeCount: number, isPaid: boolean) => ({
    async execute(sql: string) {
      if (sql.startsWith("select id from generation_tasks")) {
        return [Array.from({ length: activeCount }, (_, i) => ({ id: `task-${i}` }))];
      }
      if (sql.startsWith("select id from credit_purchases")) {
        return [isPaid ? [{ id: 1 }] : []];
      }
      return [[]];
    }
  }) as any;

  // Unpaid free account: 0 active allowed, 1 active blocks a 2nd concurrent task.
  await assert.doesNotReject(() => assertGenerationCapacity(makeConnection(0, false), "free-user", { freeGranted: true }));
  await assert.rejects(
    () => assertGenerationCapacity(makeConnection(1, false), "free-user", { freeGranted: true }),
    (err: unknown) => err instanceof GenerationCapacityError && err.limit === 1
  );

  // Paid account: up to 4 active allowed, 5 active blocks.
  await assert.doesNotReject(() => assertGenerationCapacity(makeConnection(4, true), "paid-user", { freeGranted: true }));
  await assert.rejects(
    () => assertGenerationCapacity(makeConnection(5, true), "paid-user", { freeGranted: true }),
    (err: unknown) => err instanceof GenerationCapacityError && err.limit === 5
  );
});
