import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const testDir = dirname(fileURLToPath(import.meta.url));
const repairRoot = resolve(testDir, '..');
const repositoryRoot = resolve(repairRoot, '../..');
const sourceRoot = join(repositoryRoot, 'recovered', 'caimind-production-2026-08-23');
const dist = join(repairRoot, 'dist');
const sourceManifest = JSON.parse(await readFile(join(sourceRoot, 'manifest.json'), 'utf8'));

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

test('reconstruction contains all 43 reviewed sitemap routes', async () => {
  assert.equal(sourceManifest.routes.length, 43);
  for (const route of sourceManifest.routes) {
    await access(join(dist, route.file.slice('pages/'.length)));
  }
});

test('public recovery manifest verifies every captured source file', async () => {
  assert.equal(Object.keys(sourceManifest.files).length, 88);
  for (const [file, evidence] of Object.entries(sourceManifest.files)) {
    const body = await readFile(join(sourceRoot, file));
    const digest = createHash('sha256').update(body).digest('hex');
    assert.equal(digest, evidence.sha256, file);
    assert.equal(body.length, evidence.bytes, file);
  }
});

test('every route keeps one H1, a unique title, canonical and no form', async () => {
  const titles = new Set();
  for (const route of sourceManifest.routes) {
    const html = await readFile(join(dist, route.file.slice('pages/'.length)), 'utf8');
    const title = html.match(/<title>([^<]+)<\/title>/i)?.[1];
    assert.ok(title, route.url);
    assert.equal((html.match(/<h1\b/gi) ?? []).length, 1, route.url);
    assert.equal((html.match(/<form\b/gi) ?? []).length, 0, route.url);
    assert.match(html, /<link[^>]+rel="canonical"[^>]+href="https:\/\/caimind\.com\//i);
    assert.ok(!titles.has(title), `Duplicate title: ${title}`);
    titles.add(title);
  }
  assert.equal(titles.size, 43);
});

test('all captured same-origin assets referenced by HTML resolve locally', async () => {
  for (const route of sourceManifest.routes) {
    const html = await readFile(join(dist, route.file.slice('pages/'.length)), 'utf8');
    const references = [
      ...html.matchAll(/(?:src|href)="(\/(?:_astro|img)\/[^"]+|\/favicon\.svg|\/rss\.xml)"/g)
    ].map((match) => match[1].split('?')[0]);
    for (const reference of references) await access(join(dist, decodeURIComponent(reference.slice(1))));
  }
});

test('soft 404 paths are replaced by a real 404 and explicit redirects', async () => {
  const missing = await readFile(join(dist, '404.html'), 'utf8');
  const redirects = await readFile(join(dist, '_redirects'), 'utf8');
  assert.match(missing, /<meta name="robots" content="noindex,nofollow">/);
  assert.match(missing, /<h1>页面不存在<\/h1>/);
  assert.match(redirects, /^\/system \/solutions 301$/m);
  assert.match(redirects, /^\/system\/ \/solutions 301$/m);
  assert.match(redirects, /^\/sitemap\.xml \/sitemap-index\.xml 301$/m);
});

test('GEO candidate removes the broken system URL and neutralizes unverified experience years', async () => {
  const llms = await readFile(join(dist, 'llms.txt'), 'utf8');
  assert.doesNotMatch(llms, /https:\/\/caimind\.com\/system\//);
  assert.match(llms, /https:\/\/caimind\.com\/solutions\//);
  const htmlFiles = (await walk(dist)).filter((file) => file.endsWith('.html'));
  for (const file of htmlFiles) {
    const html = await readFile(file, 'utf8');
    assert.doesNotMatch(html, /(?:15|16)\s*年/);
  }
  assert.doesNotMatch(llms, /(?:15|16)\s*年/);
});

test('preview cannot trigger live contact or affiliate destinations', async () => {
  const htmlFiles = (await walk(dist)).filter((file) => file.endsWith('.html'));
  let disabledActions = 0;
  for (const file of htmlFiles) {
    const html = await readFile(file, 'utf8');
    assert.doesNotMatch(html, /href="https:\/\/mp\.weixin\.qq\.com\//i);
    assert.doesNotMatch(html, /href="https:\/\/justmysocks\.net\/members\/aff\.php/i);
    assert.doesNotMatch(html, /href="\/about#contact"/i);
    disabledActions += (html.match(/data-preview-disabled=/g) ?? []).length;
  }
  assert.ok(disabledActions > 0);
});

test('preview indexing and static security headers are declared', async () => {
  const headers = await readFile(join(dist, '_headers'), 'utf8');
  assert.equal((headers.match(/X-Robots-Tag: noindex, nofollow/g) ?? []).length, 3);
  assert.match(headers, /\/\*\n  X-Robots-Tag: noindex, nofollow/);
  for (const header of ['X-Content-Type-Options: nosniff', 'Referrer-Policy: strict-origin-when-cross-origin', 'X-Frame-Options: SAMEORIGIN', 'Permissions-Policy: camera=(), microphone=(), geolocation=()']) {
    assert.ok(headers.includes(header));
  }
});

test('output manifest covers every file and text files have no credential-shaped values', async () => {
  const files = await walk(dist);
  const manifest = await readFile(join(dist, 'BUILD-MANIFEST.sha256'), 'utf8');
  assert.equal(manifest.trim().split('\n').length, files.length - 1);
  for (const file of files) {
    if (/\.(?:avif|gif|ico|jpe?g|png|webp|woff2?)$/i.test(file)) continue;
    const text = await readFile(file, 'utf8');
    assert.doesNotMatch(text, /(BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY|client_secret\s*[:=]|api[_-]?key\s*[:=]|authorization:\s*bearer|password\s*[:=])/i);
  }
});
