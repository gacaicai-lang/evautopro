import { createHash } from 'node:crypto';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, extname, join, normalize, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outputRoot = resolve(scriptDir, 'caimind-production-2026-08-23');
const origin = new URL('https://caimind.com');
const requestHeaders = {
  'user-agent': 'CaiMindRecoveryAudit/1.0 (read-only public GET; no form submission)',
  accept: '*/*'
};
const requestTimeoutMs = 20_000;

const files = new Map();
const routeEvidence = [];

function safeOutputPath(relativePath) {
  const cleaned = normalize(relativePath).replace(/^([/\\])+/, '');
  const destination = resolve(outputRoot, cleaned);
  if (!destination.startsWith(`${outputRoot}${sep}`)) throw new Error(`Unsafe output path: ${relativePath}`);
  return destination;
}

function routeFile(url) {
  const path = decodeURIComponent(url.pathname).replace(/^\/+|\/+$/g, '');
  return path ? `pages/${path}/index.html` : 'pages/index.html';
}

function assetFile(url) {
  const path = decodeURIComponent(url.pathname).replace(/^\/+/, '');
  if (!path || path.endsWith('/')) throw new Error(`Asset URL has no file path: ${url}`);
  return `assets/${path}`;
}

async function fetchPublic(url, destination, expectedType) {
  if (url.origin !== origin.origin) throw new Error(`Refused cross-origin fetch: ${url}`);
  const response = await fetch(url, {
    method: 'GET',
    headers: requestHeaders,
    redirect: 'follow',
    signal: AbortSignal.timeout(requestTimeoutMs)
  });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  const contentType = response.headers.get('content-type') ?? '';
  if (expectedType && !contentType.includes(expectedType)) {
    throw new Error(`Expected ${expectedType} for ${url}, received ${contentType}`);
  }
  const body = Buffer.from(await response.arrayBuffer());
  const absolute = safeOutputPath(destination);
  await mkdir(dirname(absolute), { recursive: true });
  await writeFile(absolute, body);
  files.set(destination, {
    url: url.href,
    bytes: body.length,
    contentType,
    sha256: createHash('sha256').update(body).digest('hex')
  });
  return { body, contentType, status: response.status, finalUrl: response.url };
}

function xmlLocations(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((match) => match[1].trim());
}

function htmlText(html, pattern) {
  return html.match(pattern)?.[1]
    ?.replace(/<[^>]*>/g, ' ')
    .replace(/&[^;]+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim() ?? '';
}

function discoverAssets(html, pageUrl) {
  const candidates = new Set();
  const attributePattern = /(?:src|href)=["']([^"'#]+)["']/gi;
  for (const match of html.matchAll(attributePattern)) candidates.add(match[1]);
  const srcsetPattern = /srcset=["']([^"']+)["']/gi;
  for (const match of html.matchAll(srcsetPattern)) {
    for (const part of match[1].split(',')) candidates.add(part.trim().split(/\s+/)[0]);
  }

  const assets = [];
  for (const candidate of candidates) {
    let url;
    try { url = new URL(candidate, pageUrl); } catch { continue; }
    if (url.origin !== origin.origin) continue;
    if (url.pathname.startsWith('/cdn-cgi/')) continue;
    if (!extname(url.pathname) && !url.pathname.startsWith('/_astro/')) continue;
    url.hash = '';
    assets.push(url);
  }
  return assets;
}

async function fetchDiagnostic(path, filename) {
  const url = new URL(path, origin);
  const response = await fetch(url, {
    method: 'GET',
    headers: requestHeaders,
    redirect: 'follow',
    signal: AbortSignal.timeout(requestTimeoutMs)
  });
  const body = Buffer.from(await response.arrayBuffer());
  const destination = `diagnostics/${filename}`;
  const absolute = safeOutputPath(destination);
  await mkdir(dirname(absolute), { recursive: true });
  await writeFile(absolute, body);
  files.set(destination, {
    url: url.href,
    bytes: body.length,
    contentType: response.headers.get('content-type') ?? '',
    status: response.status,
    sha256: createHash('sha256').update(body).digest('hex')
  });
}

async function mapLimit(items, limit, task) {
  const queue = [...items];
  const workers = Array.from({ length: Math.min(limit, queue.length) }, async () => {
    while (queue.length) await task(queue.shift());
  });
  await Promise.all(workers);
}

async function main() {
  await rm(outputRoot, { recursive: true, force: true });
  await mkdir(outputRoot, { recursive: true });

  const robots = await fetchPublic(new URL('/robots.txt', origin), 'public/robots.txt', 'text/plain');
  const sitemapIndex = await fetchPublic(new URL('/sitemap-index.xml', origin), 'public/sitemap-index.xml', 'xml');
  await fetchPublic(new URL('/llms.txt', origin), 'public/llms.txt', 'text/plain');

  const indexXml = sitemapIndex.body.toString('utf8');
  const sitemapUrls = xmlLocations(indexXml).map((location) => new URL(location));
  if (sitemapUrls.length === 0) throw new Error('Sitemap index did not contain child sitemaps');

  const pageUrls = new Map();
  for (const sitemapUrl of sitemapUrls) {
    if (sitemapUrl.origin !== origin.origin) throw new Error(`Cross-origin sitemap: ${sitemapUrl}`);
    const name = sitemapUrl.pathname.split('/').filter(Boolean).at(-1);
    const sitemap = await fetchPublic(sitemapUrl, `public/${name}`, 'xml');
    for (const location of xmlLocations(sitemap.body.toString('utf8'))) {
      const pageUrl = new URL(location);
      if (pageUrl.origin !== origin.origin) throw new Error(`Cross-origin page in sitemap: ${pageUrl}`);
      pageUrl.hash = '';
      pageUrls.set(pageUrl.href, pageUrl);
    }
  }
  if (pageUrls.size < 3) throw new Error(`Sitemap unexpectedly contains only ${pageUrls.size} pages`);

  const assets = new Map();
  for (const pageUrl of pageUrls.values()) {
    const page = await fetchPublic(pageUrl, routeFile(pageUrl), 'text/html');
    const html = page.body.toString('utf8');
    routeEvidence.push({
      url: pageUrl.href,
      file: routeFile(pageUrl),
      title: htmlText(html, /<title>([\s\S]*?)<\/title>/i),
      h1: htmlText(html, /<h1[^>]*>([\s\S]*?)<\/h1>/i),
      canonical: html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)?.[1] ?? '',
      forms: (html.match(/<form\b/gi) ?? []).length
    });
    for (const assetUrl of discoverAssets(html, pageUrl)) assets.set(assetUrl.pathname, assetUrl);
  }
  process.stdout.write(`Captured ${pageUrls.size} pages; fetching ${assets.size} assets.\n`);

  await mapLimit(assets.values(), 6, async (assetUrl) => {
    try {
      await fetchPublic(assetUrl, assetFile(assetUrl));
    } catch (error) {
      throw new Error(`Failed required asset ${assetUrl}: ${error.message}`);
    }
  });

  await fetchDiagnostic('/system/', 'system.html');
  await fetchDiagnostic('/sitemap.xml', 'sitemap.xml.html');
  await fetchDiagnostic('/__caimind_missing_route_audit_20260823__/', 'random-missing.html');

  const manifest = {
    capturedAt: new Date().toISOString(),
    origin: origin.origin,
    method: 'public read-only GET; no forms submitted',
    robotsSha256: createHash('sha256').update(robots.body).digest('hex'),
    routeCount: pageUrls.size,
    assetCount: assets.size,
    routes: routeEvidence,
    files: Object.fromEntries([...files.entries()].sort(([a], [b]) => a.localeCompare(b)))
  };
  await writeFile(join(outputRoot, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);

  const manifestDigest = createHash('sha256').update(await readFile(join(outputRoot, 'manifest.json'))).digest('hex');
  await writeFile(join(outputRoot, 'RECOVERY-NOTES.md'), `# CaiMind production public recovery snapshot\n\n- Captured: 2026-08-23 (Asia/Shanghai)\n- Origin: https://caimind.com\n- Scope: ${pageUrls.size} sitemap routes, ${assets.size} same-origin referenced assets, robots, sitemap index/child maps, llms, and three soft-404 diagnostics\n- Method: public read-only GET only; no forms submitted and no production state changed\n- Manifest SHA-256: \`${manifestDigest}\`\n\nThis is public recovery evidence, not the original Astro source, Cloudflare Pages configuration, deployment history, environment variables, bindings, tokens, secrets, or a verified production rollback source. Do not deploy this directory directly.\n`);
  process.stdout.write(`Captured ${pageUrls.size} routes and ${assets.size} assets in ${relative(scriptDir, outputRoot)}.\n`);
}

await main();
