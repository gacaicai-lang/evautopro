#!/usr/bin/env node

import { createHash } from "node:crypto";

const [originArg, maxPagesArg = "150"] = process.argv.slice(2);
if (!originArg) {
  console.error("Usage: audit-static-site-public.mjs <https://example.com> [max-pages]");
  process.exit(2);
}

const origin = new URL(originArg).origin;
const maxPages = Math.max(1, Math.min(500, Number(maxPagesArg) || 150));
const assetPattern = /\.(?:avif|bmp|css|csv|docx?|eot|gif|ico|jpe?g|js|json|map|mp3|mp4|pdf|png|pptx?|svg|ttf|webm|webp|woff2?|xlsx?|xml)(?:$|[?#])/i;
const userAgent = "WebsiteCommandCenterStaticAudit/1.0";

function hash(value) {
  return createHash("sha256").update(value).digest("hex");
}

function decodeEntities(value = "") {
  return value
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">");
}

function firstMatch(html, pattern) {
  return decodeEntities(html.match(pattern)?.[1]?.replace(/\s+/g, " ").trim() ?? "");
}

function count(html, pattern) {
  return [...html.matchAll(pattern)].length;
}

function sameOriginPaths(html, baseUrl) {
  const paths = new Set();
  for (const match of html.matchAll(/<a\b[^>]*\bhref\s*=\s*["']([^"']+)["']/gi)) {
    const href = decodeEntities(match[1]).trim();
    if (!href || /^(?:#|data:|javascript:|mailto:|tel:)/i.test(href)) continue;
    try {
      const url = new URL(href, baseUrl);
      if (url.origin !== origin || assetPattern.test(url.pathname)) continue;
      url.hash = "";
      url.search = "";
      paths.add(url.pathname || "/");
    } catch {}
  }
  return paths;
}

async function get(pathname) {
  const requestedUrl = new URL(pathname, origin).href;
  try {
    const response = await fetch(requestedUrl, {
      redirect: "follow",
      headers: { "user-agent": userAgent, accept: "text/html,text/plain,application/xml;q=0.9,*/*;q=0.1" },
      signal: AbortSignal.timeout(25_000),
    });
    const contentType = response.headers.get("content-type") ?? "";
    const body = /(?:html|text|xml|json)/i.test(contentType) ? await response.text() : "";
    const isHtml = /html/i.test(contentType) || /<html\b/i.test(body);
    const finalUrl = new URL(response.url);
    const links = isHtml ? sameOriginPaths(body, finalUrl) : new Set();
    return {
      requestedPath: new URL(requestedUrl).pathname,
      finalPath: finalUrl.pathname,
      status: response.status,
      contentType,
      bytes: Buffer.byteLength(body),
      bodyHash: hash(body),
      body,
      links,
      headers: response.headers,
      isHtml,
    };
  } catch (error) {
    return { requestedPath: pathname, error: error instanceof Error ? error.message : String(error), body: "", links: new Set(), isHtml: false };
  }
}

function summarizePage(page) {
  const html = page.body;
  return {
    path: page.requestedPath,
    finalPath: page.finalPath,
    status: page.status,
    contentType: page.contentType,
    bytes: page.bytes,
    sha256: page.bodyHash,
    title: firstMatch(html, /<title\b[^>]*>([\s\S]*?)<\/title>/i),
    metaDescription: Boolean(html.match(/<meta\b[^>]*\bname\s*=\s*["']description["'][^>]*\bcontent\s*=\s*["'][^"']+["']/i)),
    metaRobots: firstMatch(html, /<meta\b[^>]*\bname\s*=\s*["']robots["'][^>]*\bcontent\s*=\s*["']([^"']+)["']/i),
    canonical: firstMatch(html, /<link\b[^>]*\brel\s*=\s*["']canonical["'][^>]*\bhref\s*=\s*["']([^"']+)["']/i),
    h1: count(html, /<h1\b/gi),
    forms: count(html, /<form\b/gi),
    inputs: count(html, /<(?:input|select|textarea)\b/gi),
    mailtoLinks: count(html, /href\s*=\s*["']mailto:/gi),
    telLinks: count(html, /href\s*=\s*["']tel:/gi),
    jsonLd: count(html, /<script\b[^>]*type\s*=\s*["']application\/ld\+json["']/gi),
    internalLinks: page.links.size,
    tracking: {
      ga: /googletagmanager\.com|google-analytics\.com|\bgtag\s*\(/i.test(html),
      gtm: /GTM-[A-Z0-9]+|\bdataLayer\b/i.test(html),
      clarity: /clarity\.ms|\bclarity\s*\(/i.test(html),
      plausible: /plausible\.io/i.test(html),
    },
  };
}

const queue = ["/"];
const queued = new Set(queue);
const crawled = [];
while (queue.length && crawled.length < maxPages) {
  const batchPaths = queue.splice(0, Math.min(8, maxPages - crawled.length));
  const batch = await Promise.all(batchPaths.map(get));
  for (const page of batch) {
    crawled.push(page);
    for (const link of page.links) {
      if (!queued.has(link) && queued.size < maxPages * 3) {
        queued.add(link);
        queue.push(link);
      }
    }
  }
}

const probePaths = ["/robots.txt", "/sitemap.xml", "/llms.txt", `/__missing-audit-${Date.now()}`];
const probes = await Promise.all(probePaths.map(get));
const home = crawled.find((page) => page.requestedPath === "/");
const pageSummaries = crawled.map(summarizePage);
const homeHeaders = home?.headers;
const special = Object.fromEntries(probes.map((probe) => {
  const label = probe.requestedPath.startsWith("/__missing-audit-") ? "missingPath" : probe.requestedPath.slice(1).replace(/\.[^.]+$/, "");
  return [label, {
    status: probe.status,
    contentType: probe.contentType,
    bytes: probe.bytes,
    finalPath: probe.finalPath,
    sameBodyAsHome: Boolean(home?.bodyHash && probe.bodyHash === home.bodyHash),
    looksLikeHtml: probe.isHtml,
  }];
}));

console.log(JSON.stringify({
  origin,
  auditedAt: new Date().toISOString(),
  scope: "Anonymous public GET crawl only; no forms submitted and no production state changed.",
  discoveredPaths: queued.size,
  crawledPages: crawled.length,
  errors: crawled.filter((page) => page.error).map((page) => ({ path: page.requestedPath, error: page.error })),
  statusCounts: Object.fromEntries([...new Set(pageSummaries.map((page) => page.status))].sort().map((status) => [status, pageSummaries.filter((page) => page.status === status).length])),
  formPages: pageSummaries.filter((page) => page.forms || page.inputs).map((page) => ({ path: page.path, forms: page.forms, inputs: page.inputs })),
  missingMetadata: {
    description: pageSummaries.filter((page) => page.status === 200 && !page.metaDescription).map((page) => page.path),
    canonical: pageSummaries.filter((page) => page.status === 200 && !page.canonical).map((page) => page.path),
    h1: pageSummaries.filter((page) => page.status === 200 && page.h1 !== 1).map((page) => ({ path: page.path, count: page.h1 })),
    jsonLd: pageSummaries.filter((page) => page.status === 200 && page.jsonLd === 0).map((page) => page.path),
  },
  tracking: pageSummaries.some((page) => Object.values(page.tracking).some(Boolean)),
  special,
  securityHeaders: {
    strictTransportSecurity: Boolean(homeHeaders?.get("strict-transport-security")),
    contentSecurityPolicy: Boolean(homeHeaders?.get("content-security-policy")),
    contentTypeOptions: homeHeaders?.get("x-content-type-options") ?? null,
    referrerPolicy: homeHeaders?.get("referrer-policy") ?? null,
    frameOptions: Boolean(homeHeaders?.get("x-frame-options")),
    permissionsPolicy: Boolean(homeHeaders?.get("permissions-policy")),
  },
  pages: pageSummaries,
}, null, 2));
