// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import { readFileSync, statSync, existsSync } from 'node:fs';

// EV Auto Pro — China NEV B2B Export Site
// Stack: Astro 6 + Tailwind v3 + Decap CMS + CF Pages

// --- sitemap <lastmod> (2026-09-06) -------------------------------------------
// Search engines only re-crawl what looks changed. Each URL gets a real date:
//   /news/<slug>/          → article date from src/data/news.ts
//   /brands/<b>/           → mtime of ev-research-data/brand-pages-data.json (brand truth source)
//   /brands/<b>/<model>/   → mtime of src/data/sourced-models.json (model truth source)
//   everything else        → mtime of the matching src/pages file, else build time
const here = new URL('./', import.meta.url);
const iso = (d) => { const t = new Date(d); return Number.isNaN(t.getTime()) ? null : t.toISOString(); };
const mtime = (rel) => { try { return iso(statSync(new URL(rel, here)).mtime); } catch { return null; } };
const newsDates = new Map(
  [...readFileSync(new URL('src/data/news.ts', here), 'utf8')
    .matchAll(/slug:\s*'([^']+)'[\s\S]*?date:\s*'([^']+)'/g)]
    .map(([, slug, date]) => { const d = date.trim(); const t = d.includes(' ') ? d.replace(' ', 'T') : `${d}T09:00:00`; return [slug, iso(`${t}+08:00`)]; }),
);
const brandDataMtime = mtime('ev-research-data/brand-pages-data.json');
const modelDataMtime = mtime('src/data/sourced-models.json');
const buildTime = iso(Date.now());

function lastmodFor(url) {
  const path = new URL(url).pathname;
  const news = /^\/news\/([^/]+)\/$/.exec(path);
  if (news) return newsDates.get(news[1]) || buildTime;
  if (/^\/brands\/[^/]+\/[^/]+\/$/.test(path)) return modelDataMtime ?? buildTime;
  if (/^\/brands\/[^/]+\/$/.test(path)) return brandDataMtime ?? buildTime;
  const stem = path === '/' ? 'index' : path.replace(/^\/|\/$/g, '');
  for (const cand of [`src/pages/${stem}.astro`, `src/pages/${stem}/index.astro`]) {
    if (existsSync(new URL(cand, here))) return mtime(cand) ?? buildTime;
  }
  return buildTime;
}

export default defineConfig({
  site: 'https://evautopro.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    tailwind({ applyBaseStyles: false }),
    sitemap({
      serialize(item) {
        item.lastmod = lastmodFor(item.url);
        return item;
      },
    }),
  ],
});
