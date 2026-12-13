// Extract the composed page data (brand, badges, stats, story, models, advantages,
// markets, FAQs) from every generated brand page so the rich renderer can rebuild
// them from one JSON source. Only touches pages carrying the 'honest template' marker.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';
const dir = 'src/pages/brands/';
const out = {};
for (const f of readdirSync(dir).filter(n => n.endsWith('.astro')).sort()) {
  const src = readFileSync(dir + f, 'utf8');
  if (!src.includes('honest template')) continue;
  const fm = src.split('---')[1].replace(/^import .*$/m, '');
  const ctx = {};
  vm.runInNewContext(fm + '\n;__out = { brand, heroBadges, stats, brandStory, models, advantages, markets, brandFaqs };', ctx);
  const d = ctx.__out;
  d.official_export_status = d.stats.some(s => s.label === 'Export Channel') ? 'parallel-only' : 'official';
  out[d.brand.slug] = d;
}
writeFileSync('ev-research-data/brand-pages-data.json', JSON.stringify(out, null, 2));
console.log('extracted', Object.keys(out).length, 'brands ->', 'ev-research-data/brand-pages-data.json');
