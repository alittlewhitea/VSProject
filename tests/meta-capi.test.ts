import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import {
  buildFbcFromFbclid,
  buildMetaCapiPayload,
  extractMetaRequestContext,
  hashMetaValue,
  metaGenerationEventId,
  metaPurchaseEventId,
  postMetaCapiPayload,
  sanitizeFbc,
  sanitizeFbp
} from "../src/lib/meta-capi";

test("hashMetaValue trims, lowercases, and SHA-256 hashes input", () => {
  const expected = createHash("sha256").update("maria@example.com").digest("hex");
  assert.equal(hashMetaValue("  Maria@Example.COM  "), expected);
  assert.equal(hashMetaValue("   "), null);
  assert.equal(hashMetaValue(null), null);
});

test("fbc and fbp builders/sanitizers enforce Meta formats", () => {
  assert.equal(buildFbcFromFbclid("IwAR12345_abc-XYZ", 1767000000123), "fb.1.1767000000123.IwAR12345_abc-XYZ");
  assert.equal(buildFbcFromFbclid("bad;cookie"), null);
  assert.equal(sanitizeFbc("fb.1.1767000000123.IwAR123"), "fb.1.1767000000123.IwAR123");
  assert.equal(sanitizeFbc("not-an-fbc"), null);
  assert.equal(sanitizeFbp("fb.1.1767000000123.9876543210"), "fb.1.1767000000123.9876543210");
  assert.equal(sanitizeFbp("fb.1.abc.def"), null);
});

test("extractMetaRequestContext reads cookies, IP, UA, country, and strips secrets from referer", () => {
  const headers = new Headers({
    cookie: "_fbc=fb.1.1767000000000.ClickId99; _fbp=fb.1.1767000000000.1234567890",
    "cf-connecting-ip": "83.44.12.9",
    "cf-ipcountry": "ES",
    "user-agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0) Instagram",
    referer: "https://dreamface.io/es/studio?token=secret123&mode=video"
  });
  const ctx = extractMetaRequestContext(headers, null, "/studio");
  assert.equal(ctx.fbc, "fb.1.1767000000000.ClickId99");
  assert.equal(ctx.fbp, "fb.1.1767000000000.1234567890");
  assert.equal(ctx.clientIp, "83.44.12.9");
  assert.equal(ctx.countryCode, "ES");
  assert.equal(ctx.clientUserAgent, "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0) Instagram");
  assert.equal(ctx.eventSourceUrl, "https://dreamface.io/es/studio?mode=video");
});

test("buildMetaCapiPayload hashes PII, preserves fbc/fbp/IP/UA, and includes test_event_code when set", () => {
  const payload = buildMetaCapiPayload({
    eventName: "generation_completed",
    eventId: metaGenerationEventId("tsk_abc123"),
    eventTime: 1767000000,
    eventSourceUrl: "https://dreamface.io/studio",
    userId: "user-42",
    email: "  User@DreamFace.io ",
    context: {
      fbc: "fb.1.1767000000000.ClickId99",
      fbp: "fb.1.1767000000000.1234567890",
      clientIp: "83.44.12.9",
      clientUserAgent: "TestUA/1.0",
      countryCode: "es"
    },
    customData: { value: 0, currency: "USD" },
    testEventCode: "TEST12345"
  });

  assert.equal(payload.test_event_code, "TEST12345");
  assert.equal(payload.data.length, 1);
  const event = payload.data[0] as Record<string, any>;
  assert.equal(event.event_name, "generation_completed");
  assert.equal(event.event_id, "gen_tsk_abc123");
  assert.equal(event.event_time, 1767000000);
  assert.equal(event.action_source, "website");
  assert.equal(event.event_source_url, "https://dreamface.io/studio");
  assert.deepEqual(event.user_data.em, [hashMetaValue("user@dreamface.io")]);
  assert.deepEqual(event.user_data.external_id, [hashMetaValue("user-42")]);
  assert.deepEqual(event.user_data.country, [hashMetaValue("es")]);
  assert.equal(event.user_data.fbc, "fb.1.1767000000000.ClickId99");
  assert.equal(event.user_data.fbp, "fb.1.1767000000000.1234567890");
  assert.equal(event.user_data.client_ip_address, "83.44.12.9");
  assert.equal(event.user_data.client_user_agent, "TestUA/1.0");
  assert.deepEqual(event.custom_data, { value: 0, currency: "USD" });

  // Synthetic .invalid email must never be hashed or sent.
  const synthetic = buildMetaCapiPayload({
    eventName: "Purchase",
    eventId: metaPurchaseEventId("ORDER_99"),
    eventTime: 1767000000,
    eventSourceUrl: "https://dreamface.io/billing",
    userId: "user-42",
    email: "qa@example.invalid",
    context: {}
  });
  assert.equal((synthetic.data[0] as Record<string, any>).event_id, "purchase_ORDER_99");
  assert.equal((synthetic.data[0] as Record<string, any>).user_data.em, undefined);
  assert.equal("test_event_code" in synthetic, false);
});

test("postMetaCapiPayload retries twice on 5xx and succeeds on third attempt", async () => {
  let calls = 0;
  let capturedUrl = "";
  const mockFetch = (async (input: string | URL | Request) => {
    calls += 1;
    capturedUrl = String(input);
    if (calls < 3) {
      return new Response(JSON.stringify({ error: { message: "Temporary failure" } }), { status: 503 });
    }
    return new Response(JSON.stringify({ events_received: 1, fbtrace_id: "trace_ok" }), { status: 200 });
  }) as typeof fetch;

  const result = await postMetaCapiPayload(
    { data: [{ event_name: "generation_completed", event_id: "gen_tsk_retry" }] },
    { eventName: "generation_completed", eventId: "gen_tsk_retry" },
    {
      config: { datasetId: "1065458066575380", accessToken: "secret_token", graphVersion: "v21.0", testEventCode: null },
      fetchImpl: mockFetch,
      retryDelaysMs: [0, 0]
    }
  );

  assert.equal(calls, 3);
  assert.equal(result.sent, true);
  assert.equal(result.attempts, 3);
  assert.equal(result.eventsReceived, 1);
  assert.equal(result.fbtraceId, "trace_ok");
  assert.equal(capturedUrl, "https://graph.facebook.com/v21.0/1065458066575380/events?access_token=secret_token");
});

test("postMetaCapiPayload does not retry 4xx errors and retries network failures twice", async () => {
  let badReqCalls = 0;
  const badReqFetch = (async () => {
    badReqCalls += 1;
    return new Response(JSON.stringify({ error: { message: "Invalid parameter", fbtrace_id: "trace_400" } }), { status: 400 });
  }) as typeof fetch;

  const badResult = await postMetaCapiPayload(
    { data: [] },
    { eventName: "Purchase", eventId: "purchase_bad" },
    {
      config: { datasetId: "1065458066575380", accessToken: "secret_token", graphVersion: "v21.0", testEventCode: "TEST1" },
      fetchImpl: badReqFetch,
      retryDelaysMs: [0, 0]
    }
  );
  assert.equal(badReqCalls, 1);
  assert.equal(badResult.sent, false);
  assert.equal(badResult.status, 400);

  let netCalls = 0;
  const netFetch = (async () => {
    netCalls += 1;
    throw new Error("ECONNRESET");
  }) as typeof fetch;

  const netResult = await postMetaCapiPayload(
    { data: [] },
    { eventName: "CompleteRegistration", eventId: "reg_net" },
    {
      config: { datasetId: "1065458066575380", accessToken: "secret_token", graphVersion: "v21.0", testEventCode: null },
      fetchImpl: netFetch,
      retryDelaysMs: [0, 0]
    }
  );
  assert.equal(netCalls, 3);
  assert.equal(netResult.sent, false);
  assert.equal(netResult.attempts, 3);
  assert.equal(netResult.error, "ECONNRESET");
});
