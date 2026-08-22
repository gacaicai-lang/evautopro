import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("build emits a real noindex 404 page", async () => {
  const html = await readFile(new URL("../dist/404.html", import.meta.url), "utf8");
  assert.match(html, /<title>Page Not Found \| EV Auto Pro<\/title>/);
  assert.match(html, /<meta name="robots" content="noindex,nofollow">/);
  assert.match(html, /404 · Page not found/);
  assert.doesNotMatch(html, /Your Trusted Partner for/);
});

test("build emits llms.txt as machine-readable text", async () => {
  const llms = await readFile(new URL("../dist/llms.txt", import.meta.url), "utf8");
  assert.match(llms, /^# EV Auto Pro/m);
  assert.match(llms, /https:\/\/evautopro\.com\/sitemap-index\.xml/);
  assert.doesNotMatch(llms, /<!doctype html>/i);
});

