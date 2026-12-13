import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("analytics contract covers only the eleven continue-operating sites", async () => {
  const [contract, cockpit] = await Promise.all([
    readFile(new URL("audits/analytics-event-contract.json", root), "utf8").then(JSON.parse),
    readFile(new URL("website-cockpit/app/data.ts", root), "utf8"),
  ]);
  const continueDomains = cockpit.split("\n")
    .filter((line) => line.includes('businessUse:"继续运营"'))
    .map((line) => line.match(/domain:"([^"]+)"/)?.[1])
    .filter(Boolean)
    .sort();

  assert.equal(contract.scope, "continue-operating-only");
  assert.deepEqual([...contract.sites].sort(), continueDomains);
  assert.equal(contract.consentDefault, "denied");
  assert.equal(contract.pageLocationPolicy, "origin-and-path-only");
  assert.ok(contract.forbiddenEventParameters.includes("email"));
  assert.ok(contract.forbiddenEventParameters.includes("lead_id"));
});

test("EV Auto Pro analytics sends only allowlisted non-PII event fields", async () => {
  const [contract, layout] = await Promise.all([
    readFile(new URL("audits/analytics-event-contract.json", root), "utf8").then(JSON.parse),
    readFile(new URL("src/layouts/BaseLayout.astro", root), "utf8"),
  ]);
  const eventCalls = [...layout.matchAll(/gtag\('event',\s*'([^']+)',\s*\{([\s\S]*?)\}\);/g)];
  assert.ok(eventCalls.length >= 6);

  for (const [, eventName, objectBody] of eventCalls) {
    const keys = [...objectBody.matchAll(/(?:^|,)\s*([a-z_]+)\s*:/g)].map((match) => match[1]);
    assert.ok(keys.length > 0, eventName);
    for (const key of keys) {
      assert.ok(contract.allowedEventParameters.includes(key), `${eventName} contains non-allowlisted ${key}`);
      assert.ok(!contract.forbiddenEventParameters.includes(key), `${eventName} contains forbidden ${key}`);
    }
  }

  assert.doesNotMatch(layout, /gtag\('event',[\s\S]{0,240}\b(?:lead_id|submission_id|email|phone|whatsapp|message|gclid|fbclid|msclkid)\s*:/i);
  assert.match(layout, /analytics_storage: analyticsConsent === 'granted' \? 'granted' : 'denied'/);
  assert.match(layout, /analyticsPageLocation = window\.location\.origin \+ window\.location\.pathname/);
  assert.match(layout, /page_location: analyticsPageLocation/);
  assert.doesNotMatch(layout, /page_location:\s*window\.location\.(?:href|search)/);
});
