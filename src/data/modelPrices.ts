// Indicative prices per model, kept out of the spec files on purpose.
//
// The spec files are researched vehicle facts with cited sources. A price is a different kind of
// claim: it moves, it is ours rather than the manufacturer's, and it has to carry its own
// provenance. Keeping it here means a price can be updated without touching researched data, and
// every entry states where it came from and when it was last checked.
//
// RULE: never add an entry without a real source. A model with no price shows no price — the whole
// site is built on unknowns staying blank rather than being filled in with a plausible number.
export type ModelPrice = {
  /** fob = our own export quote. china-guide = manufacturer MSRP in China, not an export price. */
  kind: 'fob' | 'china-guide';
  low: number;
  high?: number;
  currency: 'USD' | 'CNY';
  source: string;
  checked: string;
  /** Which generation / model year the price belongs to, shown under the price. */
  note?: string;
};

export const modelPrices: Record<string, ModelPrice> = {
  // NOT ADDED — BYD Atto 3: the 2026 China guide price of 119,900-149,900 CNY is the third-generation
  // Yuan Plus (57.5 / 68.5 kWh, 540 / 630 km CLTC). Our spec documents the first generation that BYD
  // actually exports today (49.92 / 60.48 kWh, 430 / 510 km) and already says so in generation_note.
  // Pricing the export car at the domestic car's price would be wrong by a whole generation.
  // NOT ADDED — Chery Tiggo 7: as of April 2026 Chery split the line into Tiggo 7 (1.5T 115 kW, CVT,
  // 69,900-81,900 CNY) and Tiggo 7L (adds the 1.6T 147 kW). Our spec file describes 1.5T + 1.6T +
  // C-DM as a single model, so neither published range covers the car this page documents.
  // Same failure mode as Tiggo 8: resolve the lineup in the spec first, then price it.
  // Verified generation match: our spec records three battery options at 18.74 / 27.54 / 35.43 kWh
  // giving 102 / 145 / 200 km CLTC, and the launch article lists exactly those three against the
  // Hi4 105 / 150 / 200 trims. Six trims, 173,800-208,800 CNY.
  'raptor': {
    kind: 'china-guide', low: 173800, high: 208800, currency: 'CNY',
    source: 'carnewschina.com, 19 Aug 2025 — 2026 Haval Raptor PHEV launch prices, six trims',
    checked: '2026-09-11',
  },
  // China guide price, verified against the trim our spec file describes: the spec records the
  // 34.46 kWh C-DM at 210 km electric, and the source lists a "210km Ultra" trim in this range.
  // Generation matching is the whole job here — see the note below on Tiggo 8.
  'tiggo-9': {
    kind: 'china-guide', low: 155900, high: 175900, currency: 'CNY',
    source: 'data.carnewschina.com — Chery Tiggo 9 C-DM 2026, three trims (106km Love / 106km Ultra / 210km Ultra)',
    checked: '2026-09-11',
  },
  // NOT ADDED — Chery Tiggo 8: the current China guide price of 99,900-129,900 CNY belongs to the
  // fifth-generation car (1.6T 160 kW / 2.0T 210 kW). Our spec file describes an earlier generation
  // (1.6T 145 kW / 2.0T 187 kW). Attaching that price to this page would be a generation mismatch,
  // which is the same class of error as quoting the wrong duty rate. Resolve the spec first.
  'deepal-l07': {
    kind: 'fob', low: 26800, currency: 'USD',
    source: 'EV Auto Pro indicative FOB, deepal brand page',
    checked: '2026-09-11',
  },
  'deepal-sl03': {
    kind: 'fob', low: 22500, currency: 'USD',
    source: 'EV Auto Pro indicative FOB, deepal brand page',
    checked: '2026-09-11',
  },
  'geely-boyue-pro': {
    kind: 'fob', low: 16200, currency: 'USD',
    source: 'EV Auto Pro indicative FOB, geely brand page',
    checked: '2026-09-11',
  },
  'geely-emgrand': {
    kind: 'fob', low: 11500, currency: 'USD',
    source: 'EV Auto Pro indicative FOB, geely brand page',
    checked: '2026-09-11',
  },
  'geely-geometry-c': {
    kind: 'fob', low: 18800, currency: 'USD',
    source: 'EV Auto Pro indicative FOB, geely brand page',
    checked: '2026-09-11',
  },
  'geely-monjaro': {
    kind: 'fob', low: 22800, currency: 'USD',
    source: 'EV Auto Pro indicative FOB, geely brand page',
    checked: '2026-09-11',
  },
  'geely-okavango': {
    kind: 'fob', low: 21500, currency: 'USD',
    source: 'EV Auto Pro indicative FOB, geely brand page',
    checked: '2026-09-11',
  },
  'nevo-a05': {
    kind: 'fob', low: 20600, currency: 'USD',
    source: 'EV Auto Pro indicative FOB, qiyuan brand page',
    checked: '2026-09-11',
  },
  'nevo-q07': {
    kind: 'fob', low: 15999, currency: 'USD',
    source: 'EV Auto Pro indicative FOB, qiyuan brand page',
    checked: '2026-09-11',
  },
  'volkswagen-passat-pro': {
    kind: 'fob', low: 22848, currency: 'USD',
    source: 'EV Auto Pro indicative FOB, volkswagen brand page',
    checked: '2026-09-11',
  },
  'volkswagen-sagitar': {
    kind: 'fob', low: 17764, currency: 'USD',
    source: 'EV Auto Pro indicative FOB, volkswagen brand page',
    checked: '2026-09-11',
  },
  'volkswagen-teramont-pro': {
    kind: 'fob', low: 40139, currency: 'USD',
    source: 'EV Auto Pro indicative FOB, volkswagen brand page',
    checked: '2026-09-11',
  },
  'volkswagen-tiguan-l-pro': {
    kind: 'fob', low: 28429, currency: 'USD',
    source: 'EV Auto Pro indicative FOB, volkswagen brand page',
    checked: '2026-09-11',
  },
  // ── Batch 1, 2026-10-28 ──────────────────────────────────────────────────────────────────
  // Keyed brand/slug: model slugs are not unique across brands (es, n7). Each entry was matched to
  // the generation the spec file documents. Checked and NOT added this batch, with the reason:
  // BYD Dolphin (China 2025 battery line-up differs from the 30.72/44.9/60.48 kWh spec), BYD Seal
  // (China production ended 2026, no current guide price), BYD Shark and Haval Jolion (not sold in
  // China), Tesla Model 3 (no 2026 source), Xiaomi SU7 (spec still shows pre-facelift ranges),
  // Changan UNI-K and CS75 Plus (no China source found), Haval H6 (June 2026 refresh not priced in
  // a source), Zeekr 001 and 007 (2026 cars use 95/103 kWh packs, spec shows 100/140 kWh), Li L9
  // (second generation not priced in a source), Xpeng G6 (2025 trims not priced in a source),
  // AITO M7 (second generation not priced in a source), MG4 (only pre-sale prices found),
  // Leapmotor C10 (2026 batteries 69.9/74.9 kWh, spec shows 52.9/69.9/81.9), Denza D9 (no 2025+
  // source), Wuling Bingo (several cars share the name).
  'byd/han': {
    kind: 'china-guide', low: 168800, high: 225800, currency: 'CNY',
    source: 'autohome.com.cn, 2026 Han official guide prices (DM-i and EV)',
    checked: '2026-10-28', note: '2026 model year, DM-i and EV',
  },
  'tesla/model-y': {
    kind: 'china-guide', low: 263500, high: 369000, currency: 'CNY',
    source: 'Gasgoo, refreshed Model Y China launch 263,500 / 303,500 CNY; teslanorth.com 11 Sep 2026, Performance 369,000 CNY',
    checked: '2026-10-28', note: 'Shanghai-built, RWD to Performance',
  },
  'xiaomi/yu7': {
    kind: 'china-guide', low: 253500, high: 329900, currency: 'CNY',
    source: 'carnewschina.com, 26 Jun 2025 — YU7 launch, Standard / Pro / Max',
    checked: '2026-10-28', note: 'Standard, Pro and Max at launch',
  },
  'changan/changan-uni-z': {
    kind: 'china-guide', low: 117900, high: 131900, currency: 'CNY',
    source: 'Gasgoo, 28 Mar 2024 — UNI-Z PHEV on sale, three trims, 125 km electric',
    checked: '2026-10-28', note: '2024 launch price of the 125 km plug-in hybrid this page documents',
  },
  'haval/h9': {
    kind: 'china-guide', low: 199900, high: 247900, currency: 'CNY',
    source: 'Gasgoo — second-generation H9 petrol 199,900-229,900 CNY (Sep 2024) and diesel 233,900-247,900 CNY (Dec 2024)',
    checked: '2026-10-28', note: 'Second generation, 2.0T petrol and 2.4T diesel',
  },
  'haval/dargo': {
    kind: 'china-guide', low: 123900, high: 149900, currency: 'CNY',
    source: 'carnewschina.com, 17 Jul 2025 — 2026 Haval Big Dog, three trims',
    checked: '2026-10-28', note: '2026 Big Dog petrol; the plug-in hybrid is priced separately',
  },
  'zeekr/7x': {
    kind: 'china-guide', low: 229800, high: 269800, currency: 'CNY',
    source: 'carnewschina.com database — Zeekr 7X 2026, three trims',
    checked: '2026-10-28', note: '2026 model year',
  },
  'zeekr/x': {
    kind: 'china-guide', low: 155800, high: 175800, currency: 'CNY',
    source: 'carnewschina.com — refreshed Zeekr X, 61 kWh LFP and 66 kWh NMC',
    checked: '2026-10-28', note: 'Late-2025 facelift, RWD and AWD',
  },
  'li-auto/li-l7': {
    kind: 'china-guide', low: 301800, high: 359800, currency: 'CNY',
    source: 'carnewschina.com, 8 May 2025 — updated L-series; autohome.com.cn guide prices 30.18 / 32.98 / 35.98 wan',
    checked: '2026-10-28', note: 'May 2025 update, Pro / Max / Ultra',
  },
  'li-auto/li-l6': {
    kind: 'china-guide', low: 249800, currency: 'CNY',
    source: 'cnevpost.com, 16 Jul 2026 — second-generation L6 Ultra, single trim',
    checked: '2026-10-28', note: 'Second generation (2026), L6 Ultra',
  },
  'xpeng/mona-m03': {
    kind: 'china-guide', low: 119800, high: 139800, currency: 'CNY',
    source: 'Gasgoo, Aug 2024 launch 119,800 / 129,800 CNY; 2025 Max trims 129,800 / 139,800 CNY',
    checked: '2026-10-28', note: 'Plus and Max trims',
  },
  'aito/m9': {
    kind: 'china-guide', low: 479800, high: 659800, currency: 'CNY',
    source: 'cnevpost.com, 27 May 2026 and carnewschina.com, 28 May 2026 — new-generation M9 launch',
    checked: '2026-10-28', note: 'Second generation (2026)',
  },
  'toyota/bz3': {
    kind: 'china-guide', low: 109800, currency: 'CNY',
    source: 'electrek.co, 25 Mar 2026 — FAW Toyota bZ3 guide price 109,800 CNY, limited-time offer from 93,800 CNY',
    checked: '2026-10-28', note: 'Limited-time offers have started from ¥93,800',
  },
  'chery/arrizo-8': {
    kind: 'china-guide', low: 112900, high: 148900, currency: 'CNY',
    source: 'bitauto.com — 2025 Arrizo 8, seven trims, 1.6T and 2.0T, launched 5 Mar 2025',
    checked: '2026-10-28', note: '2025 model year, 1.6T and 2.0T',
  },
  // ── Batch 2, 2026-10-28 ──────────────────────────────────────────────────────────────────
  // Checked and NOT added: Avatr 11 (two 2025 start prices that do not reconcile), Leopard Bao 5
  // (no price after the 2023 launch), Voyah Dreamer (only pre-sale prices found), Xpeng P7+ / P7
  // (the page mixes three cars; the spec batteries are the second-generation P7, not the P7+).
  'aion/y': {
    kind: 'china-guide', low: 99800, high: 123800, currency: 'CNY',
    source: 'carnewschina.com, 4 Jun 2025 — 2025 Aion Y Plus, four trims, 100 kW and 150 kW',
    checked: '2026-10-28', note: '2025 Aion Y Plus',
  },
  'aion/v': {
    kind: 'china-guide', low: 129800, high: 189800, currency: 'CNY',
    source: 'Gasgoo, 23 Jul 2024 — second-generation Aion V, seven trims',
    checked: '2026-10-28', note: 'Second generation',
  },
  'aion/hyptec-ht': {
    kind: 'china-guide', low: 189900, high: 229900, currency: 'CNY',
    source: 'carnewschina.com database — Hyptec HT 2025, 83.3 and 99.5 kWh trims',
    checked: '2026-10-28', note: '2025 model year',
  },
  'aito/m5': {
    kind: 'china-guide', low: 229800, high: 249800, currency: 'CNY',
    source: 'electrive.com, 21 Mar 2025 — M5 Ultra refresh, EREV RWD to EREV AWD, BEV RWD 239,800 CNY',
    checked: '2026-10-28', note: '2025 M5 Ultra, EREV and BEV',
  },
  'aito/m8': {
    kind: 'china-guide', low: 359800, high: 449800, currency: 'CNY',
    source: 'cnevpost.com, 16 Apr 2025 — M8 EREV 359,800-449,800 CNY; cnevpost.com, 25 Aug 2025 — BEV from 359,800 CNY',
    checked: '2026-10-28', note: '2025 launch; a 2026 update opened pre-sales from ¥389,800',
  },
  'avatr/12': {
    kind: 'china-guide', low: 293900, high: 433900, currency: 'CNY',
    source: 'cnevpost.com and carnewschina.com, 9 Apr 2026 — updated Avatr 12, five BEV and two EREV trims',
    checked: '2026-10-28', note: '2026 update, BEV and EREV',
  },
  'avatr/07': {
    kind: 'china-guide', low: 219900, high: 289900, currency: 'CNY',
    source: 'electrive.com, Oct 2024 launch; carnewschina.com, 22 Sep 2025 — 2026 model year keeps the 219,900 CNY start',
    checked: '2026-10-28', note: 'EREV from ¥219,900, BEV from ¥229,900',
  },
  'avatr/06': {
    kind: 'china-guide', low: 219900, high: 229900, currency: 'CNY',
    source: 'cnevpost.com, 15 Oct 2026 — 2026 Avatr 06, EREV Max 219,900 and BEV Max 229,900 CNY',
    checked: '2026-10-28', note: '2026 refresh, two Max trims',
  },
  'byd-leopard/bao-8': {
    kind: 'china-guide', low: 379800, high: 407800, currency: 'CNY',
    source: 'carnewschina.com, 12 Nov 2024 launch from 379,800 CNY; 36kr — top trim 407,800 CNY',
    checked: '2026-10-28', note: 'November 2024 launch',
  },
  'byd-leopard/titanium-3': {
    kind: 'china-guide', low: 133800, high: 193800, currency: 'CNY',
    source: 'Gasgoo, 16 Apr 2025 — Tai 3 on sale, five trims',
    checked: '2026-10-28', note: 'April 2025 launch, RWD and AWD',
  },
  'byd-leopard/tai-7': {
    kind: 'china-guide', low: 179800, high: 225800, currency: 'CNY',
    source: 'Gasgoo, 9 Sep 2025 launch 179,800-219,800 CNY; carnewschina.com, 18 Aug 2026 — DM Long Range 195,800-225,800 CNY',
    checked: '2026-10-28', note: 'Including the 2026 DM Long Range',
  },
  'denza/n9': {
    kind: 'china-guide', low: 389800, high: 449800, currency: 'CNY',
    source: 'carnewschina.com — N9 PHEV launch, March 2025, two trims',
    checked: '2026-10-28', note: 'March 2025 launch; the 2026 Flash Charge edition is ¥409,800–469,800',
  },
  'denza/z9gt': {
    kind: 'china-guide', low: 269800, high: 369800, currency: 'CNY',
    source: 'news18a / carnewschina.com — 2026 Z9 GT launched 5 Mar 2026, EV 269,800-369,800 CNY, PHEV 309,800-339,800 CNY',
    checked: '2026-10-28', note: '2026 model year, EV and PHEV',
  },
  'voyah/free': {
    kind: 'china-guide', low: 219900, high: 279900, currency: 'CNY',
    source: 'carnewschina.com database — Voyah Free+ 2025 trims, released July 2025',
    checked: '2026-10-28', note: 'Second generation (Free+), 2025',
  },
  'voyah/courage': {
    kind: 'china-guide', low: 179900, high: 236900, currency: 'CNY',
    source: 'Gasgoo, 13 Oct 2024 — Courage on sale, four trims',
    checked: '2026-10-28', note: 'October 2024 launch; the entry trim was a limited run',
  },
  'xpeng/g9': {
    kind: 'china-guide', low: 248800, high: 278800, currency: 'CNY',
    source: 'carnewschina.com database / Gasgoo — 2025 G9 launched 13 Mar 2025, three trims',
    checked: '2026-10-28', note: '2025 model year',
  },
  'xpeng/x9': {
    kind: 'china-guide', low: 309800, high: 419800, currency: 'CNY',
    source: 'carnewschina.com, 15 Apr 2025 — 2025 X9 BEV 359,800-419,800 CNY; carnewschina.com, Nov 2025 — EREV 309,800-329,800 CNY',
    checked: '2026-10-28', note: '2025 BEV and EREV',
  },
  'zeekr/009': {
    kind: 'china-guide', low: 439000, high: 469000, currency: 'CNY',
    source: 'cnevpost.com — refreshed Zeekr 009 launched July 2024, three trims',
    checked: '2026-10-28', note: 'July 2024 refresh; a 2026 900 V model is ¥439,800–469,800',
  },
  'leapmotor/c16': {
    kind: 'china-guide', low: 151800, high: 181800, currency: 'CNY',
    source: 'carnewschina.com, 18 Jun 2025 — 2026 Leapmotor C16, BEV and EREV',
    checked: '2026-10-28', note: '2026 model year',
  },
  'leapmotor/b10': {
    kind: 'china-guide', low: 99800, high: 125800, currency: 'CNY',
    source: 'cnevpost.com and carnewschina.com, 16 Jul 2026 — refreshed B10, 60.8 and 69.7 kWh',
    checked: '2026-10-28', note: '2026 refresh',
  },
  'xiaomi/su7-ultra': {
    kind: 'china-guide', low: 529900, currency: 'CNY',
    source: 'Gasgoo / carnewschina.com, 27 Feb 2025 — SU7 Ultra launch price',
    checked: '2026-10-28', note: 'February 2025 launch',
  },
  'tesla/model-y-l': {
    kind: 'china-guide', low: 339000, currency: 'CNY',
    source: 'Bloomberg Línea / Jing Daily, Aug 2025 — Tesla Weibo launch price, six seats',
    checked: '2026-10-28', note: 'Six-seat, Shanghai-built',
  },
  'toyota/bz3x': {
    kind: 'china-guide', low: 109800, high: 159800, currency: 'CNY',
    source: 'carnewschina.com, 7 Mar 2025 and carnewschina.com database — bZ3X launch, seven trims',
    checked: '2026-10-28', note: 'March 2025 launch',
  },
  'nissan/n7': {
    kind: 'china-guide', low: 119900, high: 149900, currency: 'CNY',
    source: 'carnewschina.com, 28 Apr 2025 — Nissan N7 launch, five trims',
    checked: '2026-10-28', note: 'April 2025 launch, 58 and 73 kWh',
  },
  'mazda/ez-6': {
    kind: 'china-guide', low: 139800, high: 179800, currency: 'CNY',
    source: 'Gasgoo, 26 Oct 2024 — Changan Mazda EZ-6 on sale, seven BEV and EREV trims',
    checked: '2026-10-28', note: 'October 2024 launch, BEV and EREV',
  },
  'dongfeng/nammi-01': {
    kind: 'china-guide', low: 74800, high: 104800, currency: 'CNY',
    source: 'Gasgoo, 7 Jan 2024 — Nammi 01 on sale, six trims, 330 and 430 km',
    checked: '2026-10-28', note: 'January 2024 launch; the 2026 model starts at ¥59,800',
  },
};

export const priceFor = (slug: string, brandSlug?: string): ModelPrice | null =>
  (brandSlug ? modelPrices[`${brandSlug}/${slug}`] : undefined) ?? modelPrices[slug] ?? null;

/** Approximate rate for the "about US$" line under a China guide price. */
export const CNY_PER_USD = 6.8;
export const usdApprox = (cny: number): string => `US$${(Math.round(cny / CNY_PER_USD / 100) * 100).toLocaleString()}`;

/** "From US$22,500 FOB" / "From ¥155,900 China guide price" — the label carries the caveat. */
export const priceLabel = (p: ModelPrice): string => {
  const sym = p.currency === 'USD' ? 'US$' : '¥';
  const range = p.high && p.high !== p.low
    ? `${sym}${p.low.toLocaleString()}–${sym}${p.high.toLocaleString()}`
    : `From ${sym}${p.low.toLocaleString()}`;
  return p.kind === 'fob' ? `${range} FOB` : `${range} China guide price`;
};
