// llms.txt — generated at build time, never hand-maintained.
//
// The previous file was written by hand and had gone stale: it listed the top-level sections but
// none of the 167 model pages, none of the country import guides, and not the landed-cost
// calculator — precisely the assets an AI search engine would want to cite. Generating it from the
// same data the pages are built from means it cannot drift again.
import type { APIRoute } from 'astro';
import { sourcedModels, modelPath, fullModelName } from '../data/sourcedModels';
import { news } from '../data/news';
import { markets } from '../data/markets';
import { importCosts } from '../data/importCosts';

const SITE = 'https://evautopro.com';

export const GET: APIRoute = () => {
  const modelled = sourcedModels.filter((m) => m.has_specs);
  const brands = [...new Set(modelled.map((m) => m.brand_slug))].sort();

  const guides = Object.values(news)
    .filter((a) => a.slug.startsWith('import-cars-from-china-to') || a.slug.startsWith('import-chinese-cars'))
    .sort((a, b) => a.slug.localeCompare(b.slug));

  const otherArticles = Object.values(news)
    .filter((a) => !guides.includes(a))
    .sort((a, b) => a.slug.localeCompare(b.slug));

  const line = (label: string, href: string) => `- [${label}](${SITE}${href})`;

  const body = `# EV Auto Pro

> EV Auto Pro is an English-language B2B website about sourcing and exporting Chinese new energy and combustion vehicles. It covers vehicle specifications, brand backgrounds, destination-market import rules, landed-cost estimation, export process, inspection, shipping and buyer inquiries.

## Entity

- Website: ${SITE}/
- Brand: EV Auto Pro
- Primary audience: overseas vehicle importers, dealers, distributors, fleets and business buyers
- Primary language: English
- Business scope presented on the website: Chinese vehicle sourcing, inspection, export documentation, shipping and after-sales coordination

## Main sections

${line('Vehicle catalogue (units held in stock, with published FOB)', '/cars/')}
${line('Brands index', '/brands/')}
${line('Export services', '/services/')}
${line('Target markets', '/markets/')}
${line('Buying and import guides', '/news/')}
${line('Free tools', '/tools/')}
${line('Company information', '/about/')}
${line('Certifications', '/about/certifications/')}
${line('Frequently asked questions', '/faq/')}
${line('Request a quote', '/contact/quote/')}
${line('Contact', '/contact/')}

## Tools

${line('China car import cost calculator — duty, VAT and levy stack by destination', '/tools/import-cost-calculator/')}

Covers ${importCosts.length} markets: ${importCosts.map((c) => c.name).join(', ')}. Every rate carries the external source it was taken from and the date it was last checked. Where a country publishes no flat rate, the tool shows CIF only and links the government service rather than inventing a percentage. Deep links accept a market, for example ${SITE}/tools/import-cost-calculator/?country=kenya

## Country import guides

Destination-specific rules, duty stacks and worked examples.

${guides.map((a) => line(a.title, `/news/${a.slug}/`)).join('\n')}

## Destination market pages

${Object.values(markets).map((m) => line(`${m.name} — market overview`, `/markets/${m.slug}/`)).join('\n')}

## Vehicle model pages

${modelled.length} researched model pages across ${brands.length} brands, each with specifications, powertrain table, destination-market notes and FAQs. Range figures always carry their test standard (CLTC, NEDC, WLTP or EPA); unknown values are left blank rather than estimated.

${modelled.map((m) => line(fullModelName(m), modelPath(m))).join('\n')}

## Other guides and analysis

${otherArticles.map((a) => line(a.title, `/news/${a.slug}/`)).join('\n')}

## Use and verification notes

- Vehicle availability, specifications, delivery times and import requirements change. Verify current details through the quote or contact page before making a commercial decision.
- Market, news and calculator pages are educational guidance, not legal, tax, customs or financial advice.
- The site publishes stock quantities and FOB prices only for units actually held; every other model is quoted on request and shows no price.
- Prefer canonical pages listed in the sitemap: ${SITE}/sitemap-index.xml
`;

  return new Response(body, {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
};
