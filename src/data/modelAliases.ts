// Export-market rebadge names.
//
// The same car is sold under different badges in different countries, and buyers search the badge
// they see locally. A Russian dealer searches "Belgee X50", not "Geely Coolray"; a Mexican buyer
// searches "Chirey". A page that only carries the Chinese-market name structurally cannot rank for
// any of them — this is the cheapest traffic on the table, because the pages already exist.
//
// DISCIPLINE: only names with a verifiable source belong here. A wrong alias tells a dealer we can
// supply a car that is not the one they mean, which is worse than missing the traffic. Where a
// badge is used in a specific market, that market is named — vague "sold as X abroad" is not enough.
export type ModelAlias = {
  /** The badge itself, as it is searched. */
  name: string;
  /** Where that badge is used. Shown to the reader so they can tell if it is their market. */
  markets: string;
};

/** Keyed by the slug used in either catalogue (sourced-models.json or cars.ts). */
export const modelAliases: Record<string, ModelAlias[]> = {
  'geely-coolray': [
    { name: 'Belgee X50', markets: 'Russia and Belarus' },
    { name: 'Proton X50', markets: 'Malaysia' },
    { name: 'Geely Binyue', markets: 'China' },
  ],
  'geely-monjaro': [
    { name: 'Geely Xingyue L', markets: 'China' },
    { name: 'Geely Tugella', markets: 'some export markets' },
  ],
  'tiggo-7': [
    { name: 'Tenet T7', markets: 'Russia' },
    { name: 'Xcite X-Cross 7', markets: 'Russia' },
    { name: 'Chirey Tiggo 7 Pro', markets: 'Mexico' },
  ],
  'tiggo-8': [
    { name: 'Chirey Tiggo 8 Pro', markets: 'Mexico' },
  ],
  'changan-cs55-plus': [
    { name: 'Changan UNI-S', markets: 'the Middle East' },
  ],
  'jetour-t2': [
    { name: 'Jetour Traveller', markets: 'China' },
  ],
  'deepal-sl03': [
    { name: 'Deepal L07', markets: 'Thailand — note this is NOT the Huawei-equipped L07 sold in China' },
  ],
  'atto-3': [
    { name: 'BYD Yuan Plus', markets: 'China' },
  ],
};

export const aliasesFor = (slug: string): ModelAlias[] => modelAliases[slug] ?? [];

/** "Belgee X50, Proton X50" — for meta descriptions and schema alternateName. */
export const aliasNames = (slug: string): string[] => aliasesFor(slug).map((a) => a.name);
