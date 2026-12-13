#!/usr/bin/env node

import { access, readFile, readdir } from "node:fs/promises";
import { dirname, extname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outputRoot = resolve(process.argv[2] || join(root, "dist"));

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(path));
    if (entry.isFile()) files.push(path);
  }
  return files;
}

function routeForFile(file) {
  const rel = relative(outputRoot, file).split(sep).join("/");
  if (rel === "index.html") return "/";
  if (rel.endsWith("/index.html")) return `/${rel.slice(0, -"index.html".length)}`;
  return `/${rel}`;
}

function first(html, pattern) {
  return html.match(pattern)?.[1]?.trim() ?? "";
}

async function resolvesInternalPath(pathname) {
  const decoded = decodeURIComponent(pathname);
  const clean = decoded.replace(/^\/+/, "");
  const candidates = [];
  if (!clean) candidates.push(join(outputRoot, "index.html"));
  else if (decoded.endsWith("/")) candidates.push(join(outputRoot, clean, "index.html"));
  else if (extname(clean)) candidates.push(join(outputRoot, clean));
  else candidates.push(join(outputRoot, clean, "index.html"), join(outputRoot, `${clean}.html`));
  for (const candidate of candidates) {
    try {
      await access(candidate);
      return true;
    } catch {}
  }
  return false;
}

const files = await walk(outputRoot);
const htmlFiles = files.filter((file) => file.endsWith(".html"));
// Search-engine ownership proofs (Google HTML-file verification) are not content pages.
const isVerificationFile = (file) => /[\\/]google[0-9a-f]{16}\.html$/.test(file);
const contentFiles = htmlFiles.filter((file) => !/[\\/]404\.html$/.test(file) && !/[\\/]admin[\\/]index\.html$/.test(file) && !isVerificationFile(file));
const titles = new Map();
const canonicals = new Map();
const issues = [];
let formCount = 0;

for (const file of contentFiles) {
  const route = routeForFile(file);
  const html = await readFile(file, "utf8");
  const title = first(html, /<title>([^<]+)<\/title>/i);
  const description = first(html, /<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i)
    || first(html, /<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i);
  const canonical = first(html, /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)
    || first(html, /<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i);
  const h1Count = (html.match(/<h1\b/gi) ?? []).length;
  const jsonLdBlocks = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map((match) => match[1].trim());

  if (!title) issues.push({ route, code: "missing-title" });
  if (!description) issues.push({ route, code: "missing-description" });
  if (!canonical.startsWith("https://evautopro.com/")) issues.push({ route, code: "invalid-canonical", value: canonical });
  if (h1Count !== 1) issues.push({ route, code: "h1-count", value: h1Count });
  if (!/<meta[^>]+property=["']og:title["']/i.test(html)) issues.push({ route, code: "missing-og-title" });
  if (!/<meta[^>]+property=["']og:description["']/i.test(html)) issues.push({ route, code: "missing-og-description" });
  if (!/<meta[^>]+property=["']og:url["']/i.test(html)) issues.push({ route, code: "missing-og-url" });
  if (jsonLdBlocks.length === 0) issues.push({ route, code: "missing-jsonld" });
  for (const block of jsonLdBlocks) {
    try { JSON.parse(block); } catch { issues.push({ route, code: "invalid-jsonld" }); }
  }
  if (/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html)) issues.push({ route, code: "unexpected-noindex" });

  if (title) {
    if (titles.has(title)) issues.push({ route, code: "duplicate-title", other: titles.get(title) });
    else titles.set(title, route);
  }
  if (canonical) {
    if (canonicals.has(canonical)) issues.push({ route, code: "duplicate-canonical", other: canonicals.get(canonical) });
    else canonicals.set(canonical, route);
  }

  const forms = [...html.matchAll(/<form\b[^>]*>/gi)];
  formCount += forms.length;
  if (forms.length > 0) {
    if (!html.includes("/api/inquiry")) issues.push({ route, code: "form-api-missing" });
    const formIds = forms.map((match) => match[0].match(/\bid=["']([^"']+)["']/i)?.[1]).filter(Boolean);
    if (formIds.length !== forms.length || new Set(formIds).size !== forms.length) issues.push({ route, code: "form-id" });
  }

  const internalLinks = [...html.matchAll(/href=["'](\/[^"'#?]*)(?:[?#][^"']*)?["']/gi)].map((match) => match[1]);
  for (const pathname of new Set(internalLinks)) {
    if (pathname.startsWith("//") || pathname.startsWith("/api/")) continue;
    if (!await resolvesInternalPath(pathname)) issues.push({ route, code: "broken-internal-link", value: pathname });
  }
}

const sitemapFiles = files.filter((file) => /sitemap(?:-index|-\d+)?\.xml$/.test(file));
const sitemapXml = (await Promise.all(sitemapFiles.map((file) => readFile(file, "utf8")))).join("\n");
for (const file of contentFiles) {
  const route = routeForFile(file);
  const expected = `https://evautopro.com${route}`;
  if (!sitemapXml.includes(`<loc>${expected}</loc>`)) issues.push({ route, code: "missing-from-sitemap" });
}

const report = {
  ok: issues.length === 0,
  outputRoot,
  htmlFiles: htmlFiles.length,
  contentPages: contentFiles.length,
  uniqueTitles: titles.size,
  uniqueCanonicals: canonicals.size,
  formCount,
  sitemapFiles: sitemapFiles.map((file) => relative(outputRoot, file).split(sep).join("/")),
  issueCount: issues.length,
  issues,
  productionChanges: 0,
};

process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
if (!report.ok) process.exitCode = 1;
