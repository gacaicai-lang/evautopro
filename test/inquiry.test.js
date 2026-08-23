import test from "node:test";
import assert from "node:assert/strict";
import { onRequestGet, onRequestOptions, onRequestPost } from "../functions/api/inquiry.js";

class FakeKv {
  constructor({ failWrites = false } = {}) {
    this.values = new Map();
    this.failWrites = failWrites;
  }

  async get(key) {
    return this.values.get(key) ?? null;
  }

  async put(key, value) {
    if (this.failWrites) throw new Error("KV unavailable");
    this.values.set(key, value);
  }
}

function jsonRequest(body, headers = {}) {
  return new Request("https://evautopro.com/api/inquiry", {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify(body),
  });
}

test("rejects malformed request bodies", async () => {
  const request = new Request("https://evautopro.com/api/inquiry", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{",
  });
  const response = await onRequestPost({ request, env: {} });
  assert.equal(response.status, 400);
});

test("requires at least one reachable contact channel", async () => {
  const response = await onRequestPost({
    request: jsonRequest({ name: "Buyer", message: "Need a quote" }),
    env: {},
  });
  assert.equal(response.status, 400);
});

test("rejects a malformed email when no other contact channel exists", async () => {
  const response = await onRequestPost({
    request: jsonRequest({ email: "bad@", message: "Need a quote" }),
    env: { INQUIRIES: new FakeKv() },
  });
  assert.equal(response.status, 400);
});

test("silently accepts honeypot submissions without writing KV", async () => {
  const kv = new FakeKv();
  const response = await onRequestPost({
    request: jsonRequest({ honeypot: "filled" }),
    env: { INQUIRIES: kv },
  });
  assert.equal(response.status, 200);
  assert.equal(kv.values.size, 0);
});

test("fails closed when no durable channel is configured", async () => {
  const response = await onRequestPost({
    request: jsonRequest({ whatsapp: "+86 138 0000 0000", message: "Need a quote" }),
    env: {},
  });
  assert.equal(response.status, 503);
});

test("stores a valid inquiry in KV and returns a stable lead id", async () => {
  const kv = new FakeKv();
  const submissionId = "0d00c748-32be-4b1c-8d66-d61138f47872";
  const response = await onRequestPost({
    request: jsonRequest(
      {
        submission_id: submissionId,
        name: "Buyer",
        whatsapp: "+86 138 0000 0000",
        destination_country: "Germany",
        message: "Need a quote",
      },
      {
        "cf-ipcountry": "CN",
        "cf-connecting-ip": "192.0.2.10",
        referer: "https://evautopro.com/models",
      },
    ),
    env: { INQUIRIES: kv },
  });

  assert.equal(response.status, 202);
  const body = await response.json();
  assert.equal(body.ok, true);
  assert.equal(body.lead_id, submissionId);
  assert.equal(body.notification_pending, true);
  assert.equal(body.message, "Thank you! Your inquiry has been safely received.");

  const stored = JSON.parse(kv.values.get(`inquiry:${submissionId}`));
  assert.equal(stored.delivery_status, "saved");
  assert.equal(stored.notification_status, "pending");
  assert.equal(stored.destination_country, "Germany");
  assert.equal(stored.visitor_ip_country, "CN");
  assert.equal("ip" in stored, false);
  assert.equal("ua" in stored, false);
});

test("returns duplicate success without repeating storage", async () => {
  const kv = new FakeKv();
  const submissionId = "0d00c748-32be-4b1c-8d66-d61138f47872";
  const requestBody = {
    submission_id: submissionId,
    whatsapp: "+86 138 0000 0000",
    message: "Need a quote",
  };

  await onRequestPost({ request: jsonRequest(requestBody), env: { INQUIRIES: kv } });
  const response = await onRequestPost({ request: jsonRequest(requestBody), env: { INQUIRIES: kv } });

  assert.equal(response.status, 202);
  assert.equal((await response.json()).duplicate, true);
  assert.equal(kv.values.size, 1);
});

test("fails closed when KV is configured but unavailable", async () => {
  const response = await onRequestPost({
    request: jsonRequest({ whatsapp: "+86 138 0000 0000", message: "Need a quote" }),
    env: { INQUIRIES: new FakeKv({ failWrites: true }) },
  });
  assert.equal(response.status, 503);
});

test("rejects cross-origin, oversized, and unsupported submissions", async () => {
  const crossOrigin = await onRequestPost({
    request: jsonRequest(
      { whatsapp: "+86 138 0000 0000", message: "Need a quote" },
      { origin: "https://attacker.example" },
    ),
    env: { INQUIRIES: new FakeKv() },
  });
  const oversized = await onRequestPost({
    request: jsonRequest(
      { whatsapp: "+86 138 0000 0000", message: "Need a quote" },
      { "content-length": String(65 * 1024) },
    ),
    env: { INQUIRIES: new FakeKv() },
  });
  const unsupported = await onRequestPost({
    request: new Request("https://evautopro.com/api/inquiry", {
      method: "POST",
      headers: { "content-type": "text/plain" },
      body: "not supported",
    }),
    env: { INQUIRIES: new FakeKv() },
  });
  assert.equal(crossOrigin.status, 403);
  assert.equal(oversized.status, 413);
  assert.equal(unsupported.status, 415);
});

test("allowlists fields and drops direct identifiers and click ids", async () => {
  const kv = new FakeKv();
  const submissionId = "0d00c748-32be-4b1c-8d66-d61138f47872";
  const response = await onRequestPost({
    request: jsonRequest(
      {
        submission_id: submissionId,
        whatsapp: "+86 138 0000 0000",
        message: "Need a quote",
        unexpected_private_field: "must not persist",
        gclid: "click-id",
        first_touch_gclid: "first-click-id",
        first_touch_source: "google",
        first_touch_referrer: "https://search.example/?secret=value",
        source_page: "https://evautopro.com/cars/test?email=hidden@example.com",
      },
      {
        "cf-connecting-ip": "192.0.2.10",
        "user-agent": "Audit Browser",
      },
    ),
    env: { INQUIRIES: kv },
  });
  assert.equal(response.status, 202);
  const stored = JSON.parse(kv.values.get(`inquiry:${submissionId}`));
  assert.equal(stored.source_page, "/cars/test");
  assert.equal(stored.first_touch_source, "google");
  assert.equal("unexpected_private_field" in stored, false);
  assert.equal("gclid" in stored, false);
  assert.equal("first_touch_gclid" in stored, false);
  assert.equal("first_touch_referrer" in stored, false);
  assert.equal("ip" in stored, false);
  assert.equal("ua" in stored, false);
});

test("returns 200 only when a notification channel succeeds", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async () => new Response(JSON.stringify({ code: 0 }), {
    status: 200,
    headers: { "content-type": "application/json" },
  }));
  const response = await onRequestPost({
    request: jsonRequest({ whatsapp: "+86 138 0000 0000", message: "Need a quote" }),
    env: { INQUIRIES: new FakeKv(), FEISHU_WEBHOOK: "https://example.invalid/webhook" },
  });
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.notification_pending, false);
  assert.equal(fetchMock.mock.callCount(), 1);
});

test("preview blocks every external side effect even if production secrets are inherited", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("preview must not call an external service");
  });
  const kv = new FakeKv();
  const response = await onRequestPost({
    request: jsonRequest({
      email: "buyer@example.com",
      message: "Synthetic preview inquiry",
    }),
    env: {
      DEPLOYMENT_ENV: "preview",
      INQUIRIES: kv,
      FEISHU_WEBHOOK: "https://example.invalid/webhook",
      FEISHU_BASE_TOKEN: "preview-base",
      FEISHU_TABLE_ID: "preview-table",
      FEISHU_APP_ID: "preview-app",
      FEISHU_APP_SECRET: "must-not-be-used",
      RESEND_API_KEY: "must-not-be-used",
      INQUIRY_EMAIL_FROM: "preview@example.invalid",
      INQUIRY_EMAIL_TO: "preview@example.invalid",
    },
  });

  assert.equal(response.status, 202);
  assert.equal(fetchMock.mock.callCount(), 0);
  const body = await response.json();
  assert.equal(body.notification_pending, true);
  const stored = JSON.parse(kv.values.get(`inquiry:${body.lead_id}`));
  assert.equal(stored.email_domain_has_mx, null);
  assert.deepEqual(stored.channel_results, []);
});

test("explicit production kill switch blocks external notifications", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("kill switch must block external services");
  });
  const response = await onRequestPost({
    request: jsonRequest({ whatsapp: "+86 138 0000 0000", message: "Need a quote" }),
    env: {
      INQUIRIES: new FakeKv(),
      DISABLE_EXTERNAL_NOTIFICATIONS: "true",
      FEISHU_WEBHOOK: "https://example.invalid/webhook",
    },
  });
  assert.equal(response.status, 202);
  assert.equal(fetchMock.mock.callCount(), 0);
});

test("preflight allows only the production origin and required methods", async () => {
  const response = await onRequestOptions();
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("access-control-allow-origin"), "https://evautopro.com");
  assert.equal(response.headers.get("access-control-allow-methods"), "POST, OPTIONS");
});

test("non-POST requests return 405 instead of falling back to site HTML", async () => {
  const response = await onRequestGet();
  assert.equal(response.status, 405);
  assert.equal(response.headers.get("allow"), "POST, OPTIONS");
  assert.deepEqual(await response.json(), { error: "Method Not Allowed" });
});
