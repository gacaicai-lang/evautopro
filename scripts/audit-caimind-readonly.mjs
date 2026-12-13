// Read-only public audit. Never submits forms, invokes /api/, or deploys.
import { createHash } from 'node:crypto';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const site = 'https://caimind.com';
const root = resolve(import.meta.dirname, '..');
const startedAt = new Date().toISOString();
const day = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const output = resolve(root, 'audits', `caimind-readonly-${day}.json`);
const allowedHosts = new Set(['caimind.com', 'www.caimind.com', 'caimind.pages.dev', 'e9476631.caimind.pages.dev']);
const headerNames = ['content-type', 'cache-control', 'cf-cache-status', 'content-encoding', 'strict-transport-security', 'content-security-policy', 'x-frame-options', 'permissions-policy', 'x-content-type-options', 'referrer-policy', 'x-robots-tag', 'server'];
const hash = data => createHash('sha256').update(data).digest('hex');
const strip = html => html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const attrs = tag => Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*["']([^"']*)["']/g)].map(m => [m[1].toLowerCase(), m[2]]));
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'gi'))].map(m => attrs(m[0]));
const records = new Map();
function safe(url) {
  const parsed = new URL(url);
  if (!allowedHosts.has(parsed.hostname) || parsed.pathname.startsWith('/api/') || parsed.username || parsed.password || parsed.search) throw new Error('Out-of-scope request');
}
async function get(url) {
  if (records.has(url)) return records.get(url);
  safe(url);
  const chain = [];
  let current = url;
  const start = performance.now();
  try {
    for (let n = 0; n < 5; n++) {
      safe(current);
      const response = await fetch(current, { method: 'GET', redirect: 'manual', signal: AbortSignal.timeout(20000), headers: { 'user-agent': 'CaiMindReadOnlyAudit/1.0', accept: '*/*' } });
      chain.push({ url: current, status: response.status });
      const location = response.headers.get('location');
      if (response.status >= 300 && response.status < 400 && location) { current = new URL(location, current).href; await response.body?.cancel(); continue; }
      const ttfbMs = Math.round(performance.now() - start);
      const body = Buffer.from(await response.arrayBuffer());
      const result = { url, finalUrl: current, status: response.status, chain, headers: Object.fromEntries(headerNames.map(k => [k, response.headers.get(k)])), bytes: body.length, sha256: hash(body), ttfbMs, totalMs: Math.round(performance.now() - start), body };
      records.set(url, result); return result;
    }
    throw new Error('Too many redirects');
  } catch (error) { const result = { url, error: error.name + ': ' + error.message, chain }; records.set(url, result); return result; }
}
function inspect(result) {
  if (!result.body || !result.headers['content-type']?.includes('text/html')) return null;
  const html = result.body.toString('utf8');
  const metas = tags(html, 'meta');
  const links = tags(html, 'link');
  const scripts = tags(html, 'script');
  const jsonLd = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map(m => { try { JSON.parse(m[1]); return true; } catch { return false; } });
  const track = { ga4: /(?:gtag\(|google-analytics\.com|G-[A-Z0-9]{6,})/.test(html), gtm: /GTM-[A-Z0-9]+/.test(html), clarity: /clarity\.ms\/tag/.test(html), metaPixel: /fbq\(|connect\.facebook\.net|facebook\.com\/tr/.test(html), cloudflareAnalytics: /static\.cloudflareinsights\.com\/beacon|data-cf-beacon/.test(html) };
  const text = strip(html);
  return { title: strip(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || ''), description: metas.find(m => m.name === 'description')?.content || '', canonical: links.filter(l => l.rel === 'canonical').map(l => l.href), h1: [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => strip(m[1])), robots: metas.find(m => m.name === 'robots')?.content || '', jsonLdCount: jsonLd.length, invalidJsonLdCount: jsonLd.filter(x => !x).length, tracking: track, gscMeta: metas.some(m => m.name === 'google-site-verification'), bingMeta: metas.some(m => m.name === 'msvalidate.01'), formCount: tags(html, 'form').length, mailtoCount: tags(html, 'a').filter(a => a.href?.startsWith('mailto:')).length, placeholderContact: text.includes('待补'), experienceClaims: { fifteen: html.includes('15 年'), sixteen: html.includes('16 年') }, scripts: scripts.map(s => s.src).filter(Boolean), imageCount: tags(html, 'img').length, imagesMissingAlt: tags(html, 'img').filter(i => !('alt' in i)).length, imagesMissingDimensions: tags(html, 'img').filter(i => !i.width || !i.height).length };
}
async function mapLimit(items, fn) {
  const queue = [...items];
  await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await fn(queue.shift()); }));
}
function summary(result) { const { body, ...rest } = result; return rest; }
const fixed = [site+'/', 'http://caimind.com/', 'https://www.caimind.com/', 'http://www.caimind.com/', 'https://caimind.pages.dev/', 'https://e9476631.caimind.pages.dev/', site+'/robots.txt', site+'/sitemap-index.xml', site+'/sitemap-0.xml', site+'/llms.txt', site+'/rss.xml', site+'/system/', site+'/sitemap.xml', site+`/audit-missing-${day}/`];
await mapLimit(fixed, get);
const sitemap = records.get(site+'/sitemap-0.xml');
const routes = [...(sitemap?.body?.toString('utf8') || '').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]).filter(u => new URL(u).origin === site);
await mapLimit(routes, get);
const pages = routes.map(url => ({ ...summary(records.get(url)), seo: inspect(records.get(url)) }));
const assets = new Set(); const internalLinks = new Set(); const anchorRefs = [];
for (const url of routes) {
  const html = records.get(url)?.body?.toString('utf8') || '';
  for (const t of [...tags(html, 'img'), ...tags(html, 'script'), ...tags(html, 'link')]) {
    const path = t.src || (['stylesheet', 'icon', 'preload'].includes(t.rel) ? t.href : null);
    if (!path) continue;
    const u = new URL(path, url); u.hash = '';
    if (u.origin === site && !u.search && !u.pathname.startsWith('/api/') && !u.pathname.startsWith('/cdn-cgi/')) assets.add(u.href);
  }
  for (const a of tags(html, 'a')) {
    if (!a.href) continue;
    let u; try { u = new URL(a.href, url); } catch { continue; }
    if (u.origin !== site || u.search || u.pathname.startsWith('/api/') || u.pathname.startsWith('/cdn-cgi/')) continue;
    if (u.hash) anchorRefs.push({ source: url, target: u.origin+u.pathname, id: decodeURIComponent(u.hash.slice(1)) });
    u.hash = ''; internalLinks.add(u.href);
  }
}
await mapLimit([...assets, ...internalLinks], get);
const baselineManifest = JSON.parse(await readFile(resolve(root, 'recovered/caimind-cloudflare-deployment-e9476631-2026-08-23/DEPLOYMENT-MANIFEST.json'), 'utf8'));
let localMatches = 0;
for (const f of baselineManifest.files) {
  const buf = await readFile(resolve(root, 'recovered/caimind-cloudflare-deployment-e9476631-2026-08-23', f.file));
  if (hash(buf) === f.sha256) localMatches++;
}
const brokenAnchors = anchorRefs.filter(a => {
  const html = records.get(a.target)?.body?.toString('utf8');
  return html && ![...html.matchAll(/(?:id|name)=["']([^"']+)["']/g)].some(m => m[1] === a.id);
});
const homepage = records.get(site+'/');
const report = { startedAt, completedAt: new Date().toISOString(), scope: 'public GET only; no cookies, credentials, submissions, /api/ invocation, or production changes', productionChanges: 0, staticBaseline: { deploymentId: 'e9476631-6292-482f-a846-094d409405d2', expectedFiles: baselineManifest.files.length, locallyVerifiedFiles: localMatches }, rootMatchesPages: homepage?.sha256 === records.get('https://caimind.pages.dev/')?.sha256, rootMatchesHistoricalDeployment: homepage?.sha256 === records.get('https://e9476631.caimind.pages.dev/')?.sha256, routeCount: routes.length, pages, diagnostics: fixed.map(url => ({...summary(records.get(url)), seo: inspect(records.get(url))})), assets: [...assets].map(url => summary(records.get(url))), internalLinks: [...internalLinks].map(url => ({...summary(records.get(url)), soft404: records.get(url)?.sha256 === homepage?.sha256 && !['/', ''].includes(new URL(url).pathname)})), brokenAnchors, llmsContainsSystem: records.get(site+'/llms.txt')?.body?.toString('utf8').includes('https://caimind.com/system/'), requestCount: records.size, errors: [...records.values()].filter(r => r.error).map(summary) };
await mkdir(resolve(root, 'audits'), { recursive: true });
await writeFile(output, JSON.stringify(report, null, 2)+'\n', { flag: 'wx' });
console.log(JSON.stringify({ output, requestCount: report.requestCount, routeCount: report.routeCount, rootMatchesPages: report.rootMatchesPages, rootMatchesHistoricalDeployment: report.rootMatchesHistoricalDeployment, localBaselineMatches: localMatches, errors: report.errors.length, brokenAnchors: brokenAnchors.length, non200Pages: pages.filter(p => p.status !== 200).length, titleCount: new Set(pages.map(p => p.seo?.title)).size, noTrackingPages: pages.filter(p => p.seo && !Object.values(p.seo.tracking).some(Boolean)).length }, null, 2));
