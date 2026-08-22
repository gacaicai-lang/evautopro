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

  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.ok, true);
  assert.equal(body.lead_id, submissionId);

  const stored = JSON.parse(kv.values.get(`inquiry:${submissionId}`));
  assert.equal(stored.delivery_status, "saved");
  assert.equal(stored.destination_country, "Germany");
  assert.equal(stored.visitor_ip_country, "CN");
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

  assert.equal(response.status, 200);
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
