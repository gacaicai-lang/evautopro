import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile, readdir } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const testDir = dirname(fileURLToPath(import.meta.url));
const repairRoot = resolve(testDir, '..');
const dist = join(repairRoot, 'dist');
const expectedRoutes = [
  '/', '/about', '/applications', '/applications/bathroom-vanities',
  '/applications/commercial-projects', '/applications/kitchen-countertops',
  '/applications/wall-cladding', '/contact', '/products',
  '/products/calacatta-quartz', '/products/carrara-quartz',
  '/products/concrete-quartz', '/products/pure-color-quartz',
  '/products/sparkling-quartz', '/products/veined-quartz', '/projects', '/quality'
];

const routeFile = (route) => route === '/' ? join(dist, 'index.html') : join(dist, route.slice(1), 'index.html');

async function walk(root) {
  const entries = await readdir(root, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const absolute = join(root, entry.name);
    if (entry.isDirectory()) files.push(...await walk(absolute));
    if (entry.isFile()) files.push(absolute);
  }
  return files;
}

test('build contains only the 17 real captured routes', async () => {
  for (const route of expectedRoutes) await access(routeFile(route));
  await assert.rejects(access(join(dist, 'case-studies', 'index.html')));
  const redirects = await readFile(join(dist, '_redirects'), 'utf8');
  assert.match(redirects, /^\/case-studies \/projects 301$/m);
  assert.match(redirects, /^\/case-studies\/ \/projects 301$/m);
});

test('every generated page has canonical, social and conservative structured metadata', async () => {
  for (const route of expectedRoutes) {
    const html = await readFile(routeFile(route), 'utf8');
    assert.match(html, /<link rel="canonical" href="https:\/\/auroquartz\.com\//);
    assert.match(html, /<meta property="og:title"/);
    assert.match(html, /<meta name="twitter:card" content="summary_large_image">/);
    assert.match(html, /<script type="application\/ld\+json">/);
    assert.match(html, /AuroQuartz/i);
    assert.doesNotMatch(html, /href="\/case-studies"/);
  }
});

test('local image and stylesheet references resolve', async () => {
  for (const route of expectedRoutes) {
    const html = await readFile(routeFile(route), 'utf8');
    const references = [...html.matchAll(/(?:href|src)="(\/(?:_astro|images)\/[^"]+)"/g)].map((match) => match[1]);
    for (const reference of references) await access(join(dist, reference.slice(1)));
  }
});

test('crawl controls are real files and soft 404 is removed', async () => {
  const robots = await readFile(join(dist, 'robots.txt'), 'utf8');
  const sitemap = await readFile(join(dist, 'sitemap.xml'), 'utf8');
  const llms = await readFile(join(dist, 'llms.txt'), 'utf8');
  const notFound = await readFile(join(dist, '404.html'), 'utf8');
  assert.match(robots, /^User-agent: \*$/m);
  assert.match(robots, /^Sitemap: https:\/\/auroquartz\.com\/sitemap\.xml$/m);
  assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.equal((sitemap.match(/<url>/g) ?? []).length, expectedRoutes.length);
  assert.doesNotMatch(sitemap, /case-studies/);
  assert.match(llms, /^# AuroQuartz/m);
  assert.match(notFound, /<meta name="robots" content="noindex,nofollow">/);
});

test('isolated preview disables every known outbound contact action', async () => {
  const htmlFiles = (await walk(dist)).filter((file) => file.endsWith('.html'));
  for (const file of htmlFiles) {
    const html = await readFile(file, 'utf8');
    assert.doesNotMatch(html, /mailto:/i);
    assert.doesNotMatch(html, /https:\/\/wa\.me\//i);
    assert.doesNotMatch(html, /\/cdn-cgi\/l\/email-protection/i);
  }
  const contact = await readFile(join(dist, 'contact', 'index.html'), 'utf8');
  assert.match(contact, /data-preview-disabled="inquiry"/);
  assert.match(contact, /Isolated preview only — inquiry submission is disabled\./);
  assert.doesNotMatch(contact, /type="submit"/);
  assert.doesNotMatch(contact, /clara@seajoysourcing\.com/i);
});

test('preview indexing guard and baseline security headers are declared', async () => {
  const headers = await readFile(join(dist, '_headers'), 'utf8');
  assert.match(headers, /^https:\/\/:project\.pages\.dev\/\*$/m);
  assert.match(headers, /^https:\/\/:version\.:project\.pages\.dev\/\*$/m);
  assert.equal((headers.match(/X-Robots-Tag: noindex, nofollow/g) ?? []).length, 3);
  assert.match(headers, /\/\*\n  X-Robots-Tag: noindex, nofollow/);
  for (const header of ['X-Content-Type-Options: nosniff', 'Referrer-Policy: strict-origin-when-cross-origin', 'X-Frame-Options: SAMEORIGIN', 'Permissions-Policy: camera=(), microphone=(), geolocation=()']) {
    assert.match(headers, new RegExp(header.replace(/[()]/g, '\\$&')));
  }
});

test('generated output has a complete SHA-256 manifest and no credential-shaped values', async () => {
  const files = await walk(dist);
  const manifest = await readFile(join(dist, 'BUILD-MANIFEST.sha256'), 'utf8');
  assert.equal(manifest.trim().split('\n').length, files.length - 1);
  for (const file of files) {
    if (file.endsWith('.jpg') || file.endsWith('.css')) continue;
    const text = await readFile(file, 'utf8');
    assert.doesNotMatch(text, /(BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY|client_secret\s*[:=]|api[_-]?key\s*[:=]|authorization:\s*bearer|password\s*[:=])/i);
  }
});
