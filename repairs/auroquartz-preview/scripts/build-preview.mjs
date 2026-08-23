import { cp, mkdir, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const repairRoot = resolve(scriptDir, '..');
const repositoryRoot = resolve(repairRoot, '../..');
const sourceRoot = join(repositoryRoot, 'recovered', 'auroquartz-production-2026-08-23');
const sourcePages = join(sourceRoot, 'pages');
const outputRoot = join(repairRoot, 'dist');

const expectedRoutes = [
  '/',
  '/about',
  '/applications',
  '/applications/bathroom-vanities',
  '/applications/commercial-projects',
  '/applications/kitchen-countertops',
  '/applications/wall-cladding',
  '/contact',
  '/products',
  '/products/calacatta-quartz',
  '/products/carrara-quartz',
  '/products/concrete-quartz',
  '/products/pure-color-quartz',
  '/products/sparkling-quartz',
  '/products/veined-quartz',
  '/projects',
  '/quality'
];

function routeToSource(route) {
  return route === '/' ? join(sourcePages, 'index.html') : join(sourcePages, route.slice(1), 'index.html');
}

function routeToOutput(route) {
  return route === '/' ? join(outputRoot, 'index.html') : join(outputRoot, route.slice(1), 'index.html');
}

function metaContent(html, name) {
  const pattern = new RegExp(`<meta\\s+name=["']${name}["']\\s+content=["']([^"']*)["']`, 'i');
  return html.match(pattern)?.[1] ?? '';
}

function pageTitle(html) {
  return html.match(/<title>([^<]*)<\/title>/i)?.[1] ?? 'AuroQuartz';
}

function addSeoMetadata(html, route) {
  const canonical = `https://auroquartz.com${route === '/' ? '/' : `${route}/`}`;
  const title = pageTitle(html);
  const description = metaContent(html, 'description');
  const structuredData = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'AuroQuartz',
    url: 'https://auroquartz.com/'
  });
  const metadata = [
    `<link rel="canonical" href="${canonical}">`,
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="AuroQuartz">',
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${canonical}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${title}">`,
    `<meta name="twitter:description" content="${description}">`,
    `<script type="application/ld+json">${structuredData}</script>`
  ].join('');
  return html.replace('</head>', `${metadata}</head>`);
}

function disableExternalActions(html) {
  return html
    .replace(/href="https:\/\/wa\.me\/[^"]+"/g, 'href="/contact" data-preview-disabled="whatsapp"')
    .replace(/href="mailto:[^"]+"/g, 'href="/contact" data-preview-disabled="email"')
    .replace(/href="\/cdn-cgi\/l\/email-protection#[^"]+"/g, 'href="/contact" data-preview-disabled="email"')
    .replace(/<script data-cfasync="false" src="\/cdn-cgi\/scripts\/5c5dd728\/cloudflare-static\/email-decode\.min\.js"><\/script>/g, '');
}

function makeContactFormInert(html) {
  const marker = '<script>(function(){const to = ';
  const start = html.indexOf(marker);
  if (start === -1) throw new Error('Expected legacy mailto inquiry script was not found');
  const end = html.indexOf('</script>', start);
  if (end === -1) throw new Error('Legacy inquiry script has no closing script tag');

  html = `${html.slice(0, start)}${html.slice(end + '</script>'.length)}`;
  html = html.replace(
    '<button type="submit"',
    '<button type="button" disabled aria-disabled="true" data-preview-disabled="inquiry"'
  );
  html = html.replace(
    '</form>',
    '<p id="preview-form-status" role="status" class="text-sm font-semibold text-ink-700">Isolated preview only — inquiry submission is disabled.</p></form>'
  );
  return html;
}

async function copyRoute(route) {
  const source = routeToSource(route);
  const destination = routeToOutput(route);
  await mkdir(dirname(destination), { recursive: true });
  let html = await readFile(source, 'utf8');
  html = html.replaceAll('href="/case-studies"', 'href="/projects"');
  html = disableExternalActions(html);
  if (route === '/contact') html = makeContactFormInert(html);
  html = addSeoMetadata(html, route);
  await writeFile(destination, html);
}

async function listFiles(root) {
  const entries = await readdir(root, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const absolute = join(root, entry.name);
    if (entry.isDirectory()) files.push(...await listFiles(absolute));
    if (entry.isFile()) files.push(absolute);
  }
  return files;
}

async function writeBuildManifest() {
  const files = (await listFiles(outputRoot))
    .filter((file) => !file.endsWith('BUILD-MANIFEST.sha256'))
    .sort();
  const lines = [];
  for (const file of files) {
    const digest = createHash('sha256').update(await readFile(file)).digest('hex');
    lines.push(`${digest}  ${relative(outputRoot, file).split(sep).join('/')}`);
  }
  await writeFile(join(outputRoot, 'BUILD-MANIFEST.sha256'), `${lines.join('\n')}\n`);
}

async function assertRecoverySource() {
  const notes = await stat(join(sourceRoot, 'RECOVERY-NOTES.md'));
  if (!notes.isFile()) throw new Error('Recovery notes are missing');
  const capturedRoutes = (await listFiles(sourcePages)).filter((file) => file.endsWith('index.html'));
  if (capturedRoutes.length !== 18) {
    throw new Error(`Expected 18 captured route responses, found ${capturedRoutes.length}`);
  }
  const soft404 = await readFile(join(sourcePages, 'case-studies', 'index.html'), 'utf8');
  const home = await readFile(join(sourcePages, 'index.html'), 'utf8');
  const h1 = (html) => html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1]
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (pageTitle(soft404) !== pageTitle(home) || h1(soft404) !== h1(home)) {
    throw new Error('The captured /case-studies response is no longer the known home-page soft 404');
  }
}

async function main() {
  await assertRecoverySource();
  await rm(outputRoot, { recursive: true, force: true });
  await mkdir(outputRoot, { recursive: true });
  await cp(join(sourceRoot, '_astro'), join(outputRoot, '_astro'), { recursive: true });
  await cp(join(sourceRoot, 'images'), join(outputRoot, 'images'), { recursive: true });
  for (const route of expectedRoutes) await copyRoute(route);

  await writeFile(join(outputRoot, '404.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex,nofollow"><title>Page not found | AuroQuartz</title></head><body><main><h1>Page not found</h1><p>The requested AuroQuartz page does not exist.</p><p><a href="/">Return to the homepage</a></p></main></body></html>\n`);
  await writeFile(join(outputRoot, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: https://auroquartz.com/sitemap.xml\n`);
  await writeFile(join(outputRoot, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${expectedRoutes.map((route) => `  <url><loc>https://auroquartz.com${route === '/' ? '/' : `${route}/`}</loc></url>`).join('\n')}\n</urlset>\n`);
  await writeFile(join(outputRoot, 'llms.txt'), `# AuroQuartz\n\nAuroQuartz is a B2B quartz-surface website presenting product families, applications, quality information, projects, company information, and a contact route.\n\n## Canonical pages\n${expectedRoutes.map((route) => `- https://auroquartz.com${route === '/' ? '/' : `${route}/`}`).join('\n')}\n\n## Verification note\nTreat product claims, certifications, testimonials, and project details as verified only when the corresponding public page provides supporting evidence.\n`);
  await writeFile(join(outputRoot, '_redirects'), `/case-studies /projects 301\n/case-studies/ /projects 301\n`);
  await writeFile(join(outputRoot, '_headers'), `https://:project.pages.dev/*\n  X-Robots-Tag: noindex, nofollow\n\nhttps://:version.:project.pages.dev/*\n  X-Robots-Tag: noindex, nofollow\n\n/*\n  X-Robots-Tag: noindex, nofollow\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: SAMEORIGIN\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n`);
  await writeBuildManifest();
  process.stdout.write(`Built isolated AuroQuartz preview with ${expectedRoutes.length} real routes.\n`);
}

await main();
