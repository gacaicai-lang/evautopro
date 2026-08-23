import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const repairRoot = resolve(scriptDir, '..');
const repositoryRoot = resolve(repairRoot, '../..');
const sourceRoot = join(repositoryRoot, 'recovered', 'caimind-production-2026-08-23');
const outputRoot = join(repairRoot, 'dist');

function neutralizeUnverifiedExperience(text) {
  return text.replaceAll('15 年', '多年').replaceAll('16 年', '多年');
}

function disablePreviewActions(html) {
  return html
    .replace(/href="\/about#contact"/g, 'href="#" data-preview-disabled="contact" aria-disabled="true"')
    .replace(/href="https:\/\/mp\.weixin\.qq\.com\/[^"]+"/g, 'href="#" data-preview-disabled="wechat" aria-disabled="true"')
    .replace(/href="https:\/\/justmysocks\.net\/members\/aff\.php\?[^"]+"/g, 'href="#" data-preview-disabled="affiliate" aria-disabled="true"');
}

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

async function writeBuildManifest() {
  const files = (await walk(outputRoot))
    .filter((file) => !file.endsWith('BUILD-MANIFEST.sha256'))
    .sort();
  const lines = [];
  for (const file of files) {
    const digest = createHash('sha256').update(await readFile(file)).digest('hex');
    lines.push(`${digest}  ${relative(outputRoot, file).split(sep).join('/')}`);
  }
  await writeFile(join(outputRoot, 'BUILD-MANIFEST.sha256'), `${lines.join('\n')}\n`);
}

async function main() {
  const manifest = JSON.parse(await readFile(join(sourceRoot, 'manifest.json'), 'utf8'));
  if (manifest.routeCount !== 43 || manifest.routes.length !== 43) {
    throw new Error(`Expected the reviewed 43-route snapshot, found ${manifest.routeCount}`);
  }
  if (manifest.assetCount !== 38) {
    throw new Error(`Expected the reviewed 38-asset snapshot, found ${manifest.assetCount}`);
  }

  await rm(outputRoot, { recursive: true, force: true });
  await mkdir(outputRoot, { recursive: true });
  await cp(join(sourceRoot, 'assets'), outputRoot, { recursive: true });

  for (const route of manifest.routes) {
    if (!route.file.startsWith('pages/') || !route.file.endsWith('/index.html') && route.file !== 'pages/index.html') {
      throw new Error(`Unexpected route file: ${route.file}`);
    }
    const source = join(sourceRoot, route.file);
    const destination = join(outputRoot, route.file.slice('pages/'.length));
    await mkdir(dirname(destination), { recursive: true });
    let html = await readFile(source, 'utf8');
    html = neutralizeUnverifiedExperience(html);
    html = disablePreviewActions(html);
    await writeFile(destination, html);
  }

  await cp(join(sourceRoot, 'public', 'robots.txt'), join(outputRoot, 'robots.txt'));
  await cp(join(sourceRoot, 'public', 'sitemap-index.xml'), join(outputRoot, 'sitemap-index.xml'));
  await cp(join(sourceRoot, 'public', 'sitemap-0.xml'), join(outputRoot, 'sitemap-0.xml'));

  let llms = await readFile(join(sourceRoot, 'public', 'llms.txt'), 'utf8');
  llms = neutralizeUnverifiedExperience(llms)
    .replaceAll('https://caimind.com/system/', 'https://caimind.com/solutions/');
  await writeFile(join(outputRoot, 'llms.txt'), llms);

  await writeFile(join(outputRoot, '404.html'), `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex,nofollow"><title>页面不存在 · CaiMind</title></head><body><main><h1>页面不存在</h1><p>你访问的 CaiMind 页面不存在。</p><p><a href="/">返回首页</a></p></main></body></html>\n`);
  await writeFile(join(outputRoot, '_redirects'), `/system /solutions 301\n/system/ /solutions 301\n/sitemap.xml /sitemap-index.xml 301\n`);
  await writeFile(join(outputRoot, '_headers'), `https://:project.pages.dev/*\n  X-Robots-Tag: noindex, nofollow\n\nhttps://:version.:project.pages.dev/*\n  X-Robots-Tag: noindex, nofollow\n\n/*\n  X-Robots-Tag: noindex, nofollow\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: SAMEORIGIN\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n`);
  await writeBuildManifest();
  process.stdout.write('Built isolated CaiMind preview with 43 captured routes.\n');
}

await main();
