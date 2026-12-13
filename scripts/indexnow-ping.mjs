#!/usr/bin/env node
// IndexNow ping (Bing / Yandex / Naver / Seznam share one endpoint).
// Reads dist/sitemap-0.xml, diffs against .indexnow-state.json, submits new or changed URLs.
// Usage: node scripts/indexnow-ping.mjs [--all] [--dry-run]
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const HOST = 'evautopro.com';
const root = new URL('../', import.meta.url);
const key = readFileSync(new URL('.indexnow-key', root), 'utf8').trim();
const sitemap = readFileSync(new URL('dist/sitemap-0.xml', root), 'utf8');
const statePath = new URL('.indexnow-state.json', root);
const state = existsSync(statePath) ? JSON.parse(readFileSync(statePath, 'utf8')) : {};
const all = process.argv.includes('--all');
const dry = process.argv.includes('--dry-run');

const entries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => {
  const loc = /<loc>([^<]+)<\/loc>/.exec(m[1])?.[1];
  const lastmod = /<lastmod>([^<]+)<\/lastmod>/.exec(m[1])?.[1] ?? '';
  return { loc, lastmod };
}).filter((e) => e.loc && e.loc.startsWith(`https://${HOST}/`));

const changed = entries.filter((e) => all || state[e.loc] !== e.lastmod);
console.log(`sitemap urls: ${entries.length}, to submit: ${changed.length}`);
if (!changed.length) process.exit(0);

const body = { host: HOST, key, keyLocation: `https://${HOST}/${key}.txt`, urlList: changed.slice(0, 10000).map((e) => e.loc) };
if (dry) { console.log(JSON.stringify(body, null, 1).slice(0, 600)); process.exit(0); }

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify(body),
});
console.log(`IndexNow response: ${res.status} ${res.statusText}`);
if (res.status === 200 || res.status === 202) {
  for (const e of changed) state[e.loc] = e.lastmod;
  writeFileSync(statePath, JSON.stringify(state, null, 1));
  console.log(`state saved: ${Object.keys(state).length} urls`);
} else {
  console.error(await res.text());
  process.exit(1);
}
