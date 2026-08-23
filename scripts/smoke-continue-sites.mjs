#!/usr/bin/env node

import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const cockpit = readFileSync(resolve(root, "website-cockpit/app/data.ts"), "utf8");
const continueLines = cockpit.split("\n").filter((line) => line.includes('businessUse:"继续运营"'));
const domains = continueLines.map((line) => line.match(/domain:"([^"]+)"/)?.[1]).filter(Boolean).sort();

assert.equal(domains.length, 10, "public smoke scope must match the 10-site continue-operating queue");
assert.ok(continueLines.every((line) => line.includes("productionAuthorized:false")), "public checks cannot run as production authorization");

const timeoutMs = 20_000;
const userAgent = "WebsiteCommandCenter-ReadOnlySmoke/1.0";

function sha256(value) {
  return createHash("sha256").update(value).digest("hex");
}

function trackerNames(html) {
  const checks = [
    ["GA4", /googletagmanager\.com\/gtag\/js\?[^"'<>\s]*id=G-[A-Z0-9]+/i],
    ["GTM", /googletagmanager\.com\/gtm\.js|GTM-[A-Z0-9]{5,}/i],
    ["Clarity", /https?:\/\/www\.clarity\.ms\/tag\/|clarity\.ms\/collect/i],
    ["Plausible", /https?:\/\/(?:www\.)?plausible\.io\/js\//i],
    ["Matomo", /(?:_paq\.push|matomo\.php|matomo\.js)/i],
    ["Umami", /umami\.(?:is|js)|data-website-id=["'][0-9a-f-]{20,}/i],
  ];
  return checks.filter(([, pattern]) => pattern.test(html)).map(([name]) => name);
}

async function get(base, path) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(new URL(path, base), {
      method: "GET",
      redirect: "follow",
      headers: { accept: "text/html,application/xml,text/plain;q=0.9,*/*;q=0.1", "user-agent": userAgent },
      signal: controller.signal,
    });
    const body = await response.text();
    return {
      ok: true,
      status: response.status,
      finalUrl: response.url,
      contentType: response.headers.get("content-type") ?? "",
      headers: Object.fromEntries(response.headers),
      body,
      bytes: Buffer.byteLength(body),
      sha256: sha256(body),
    };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : String(error), status: 0, finalUrl: "", contentType: "", headers: {}, body: "", bytes: 0, sha256: "" };
  } finally {
    clearTimeout(timer);
  }
}

function endpointSummary(result, kind) {
  const isHtml = /text\/html/i.test(result.contentType) || /<!doctype html|<html\b/i.test(result.body);
  const isXml = /(?:application|text)\/xml/i.test(result.contentType) || /<(?:urlset|sitemapindex)\b/i.test(result.body);
  return {
    status: result.status,
    finalUrl: result.finalUrl,
    contentType: result.contentType,
    bytes: result.bytes,
    validShape: kind === "xml" ? result.status === 200 && isXml : result.status === 200 && !isHtml,
    error: result.ok ? undefined : result.error,
  };
}

async function inspect(domain) {
  const base = `https://${domain}/`;
  const [home, robots, sitemap, sitemapIndex, wpSitemap, llms, missing] = await Promise.all([
    get(base, "/"),
    get(base, "/robots.txt"),
    get(base, "/sitemap.xml"),
    get(base, "/sitemap-index.xml"),
    get(base, "/wp-sitemap.xml"),
    get(base, "/llms.txt"),
    get(base, "/.well-known/website-command-center-missing-20260823"),
  ]);
  const html = home.body;
  const headerNames = ["strict-transport-security", "content-security-policy", "x-content-type-options", "referrer-policy", "permissions-policy", "x-frame-options"];
  const presentSecurityHeaders = headerNames.filter((name) => Boolean(home.headers[name]));
  const htmlNoindex = /<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex|<meta[^>]+content=["'][^"']*noindex[^"']*["'][^>]+name=["']robots/i.test(html);

  return {
    domain,
    readOnly: true,
    home: {
      status: home.status,
      finalUrl: home.finalUrl,
      contentType: home.contentType,
      bytes: home.bytes,
      sha256: home.sha256,
      forms: (html.match(/<form\b/gi) ?? []).length,
      noindex: htmlNoindex || /noindex/i.test(home.headers["x-robots-tag"] ?? ""),
      trackers: trackerNames(html),
      securityHeaders: presentSecurityHeaders,
      error: home.ok ? undefined : home.error,
    },
    robots: endpointSummary(robots, "text"),
    sitemaps: {
      standard: endpointSummary(sitemap, "xml"),
      index: endpointSummary(sitemapIndex, "xml"),
      wordpress: endpointSummary(wpSitemap, "xml"),
    },
    llms: endpointSummary(llms, "text"),
    missingPath: {
      status: missing.status,
      finalUrl: missing.finalUrl,
      soft404: missing.status === 200,
      soft404SameBody: missing.status === 200 && missing.sha256 === home.sha256,
      error: missing.ok ? undefined : missing.error,
    },
  };
}

const results = [];
for (let index = 0; index < domains.length; index += 3) {
  results.push(...await Promise.all(domains.slice(index, index + 3).map(inspect)));
}

const summary = {
  sitesChecked: results.length,
  homeOnline: results.filter((site) => site.home.status === 200).length,
  productionNoindex: results.filter((site) => site.home.noindex).length,
  robotsValid: results.filter((site) => site.robots.validShape).length,
  sitemapValid: results.filter((site) => Object.values(site.sitemaps).some((entry) => entry.validShape)).length,
  llmsValid: results.filter((site) => site.llms.validShape).length,
  true404: results.filter((site) => site.missingPath.status === 404).length,
  trackerDetected: results.filter((site) => site.home.trackers.length > 0).length,
  allSixSecurityHeaders: results.filter((site) => site.home.securityHeaders.length === 6).length,
};

process.stdout.write(`${JSON.stringify({
  checkedAt: new Date().toISOString(),
  scope: "continue-operating-only",
  methods: ["GET"],
  formSubmissions: 0,
  productionChanges: 0,
  summary,
  sites: results,
}, null, 2)}\n`);
