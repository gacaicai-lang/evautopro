// Model × destination pages.
//
// The competitive research is unambiguous: nobody in this category has backlinks, and the sites
// that rank do it on indexed page count plus a dense internal mesh. But mass-produced thin pages
// are what Google has been demoting (IHKA is down 36% month on month doing exactly that), so a
// pair only earns a page when we can say something on it that neither the source page nor the
// country guide says alone: which specific duty lines this powertrain triggers in this market,
// which ones it escapes, and what the valuation basis is.
//
// Vehicles reach this file from BOTH catalogues, which until now did not know about each other:
//   - sourced-models.json — researched specs, quote-on-request, own /brands/{b}/{m}/ page
//   - cars.ts             — units actually held, with stock and FOB, own /cars/{slug}/ page
// Jetour lives entirely in cars.ts, so the first cut of this file silently produced zero Jetour
// pages — for the one brand that actually generates inquiries. An export page does not compete
// with either source page: it answers "what does it cost to land THIS car in THAT market", and
// links back to whichever page holds the specifications or the price.
import { sourcedModels, fullModelName, modelPath, type SourcedModel } from './sourcedModels';
import { cars, type Car } from './cars';
import { importCosts, type CountryCost, type Powertrain } from './importCosts';

/** Powertrain types (BEV/ICE/PHEV/EREV/HEV) → the four classes the duty tables discriminate on. */
const DUTY_CLASS: Record<string, Powertrain> = {
  BEV: 'bev',
  PHEV: 'phev',
  EREV: 'phev', // range-extenders are taxed as plug-in hybrids in every table we hold
  HEV: 'hybrid',
  ICE: 'ice',
};

/** A vehicle from either catalogue, reduced to what an export page needs. */
export type ExportVehicle = {
  slug: string;
  name: string;
  brandSlug: string;
  brand: string;
  body: string;
  seats: number | null;
  /** Where the reader goes for the full detail — a spec page or a stocked-unit page. */
  detailHref: string;
  detailLabel: string;
  /** First paragraph of context, if the source carries one. */
  blurb: string | null;
  dutyClasses: Powertrain[];
};

// sourced-models.json stores the model slug alone ("001", "free", "bao-8"), which is fine under
// /brands/<brand>/ but ambiguous as an export URL: /export/free-to-nigeria/ does not read as a
// vehicle. Prefix the brand unless the model slug already carries it.
const exportSlug = (brandSlug: string, modelSlug: string): string =>
  modelSlug === brandSlug || modelSlug.startsWith(`${brandSlug}-`) ? modelSlug : `${brandSlug}-${modelSlug}`;

const fromSourced = (m: SourcedModel): ExportVehicle => ({
  slug: exportSlug(m.brand_slug, m.slug),
  name: fullModelName(m),
  brandSlug: m.brand_slug,
  brand: m.brand,
  body: m.body,
  seats: m.seats,
  detailHref: modelPath(m),
  detailLabel: `Full ${fullModelName(m)} specifications`,
  blurb: m.positioning ? m.positioning.split('\n\n')[0] : null,
  dutyClasses: [...new Set((m.powertrains ?? []).map((p) => DUTY_CLASS[p.type ?? '']).filter(Boolean))],
});

const fromCar = (c: Car): ExportVehicle => ({
  slug: c.slug,
  // fullModelName, not string concatenation: cars.ts has brand "Changan NEVO" with model
  // "NEVO Q05", which concatenated to "Changan NEVO NEVO Q05" in titles and headings.
  name: fullModelName({ brand: c.brand, model: c.model }),
  brandSlug: c.brand_slug,
  brand: c.brand,
  body: c.body_type,
  seats: null,
  detailHref: `/cars/${c.slug}/`,
  detailLabel: `${c.brand} ${c.model} — stock, FOB price and lead time`,
  blurb: null,
  dutyClasses: [DUTY_CLASS[c.fuel_type]].filter(Boolean),
});

export type ExportPair = { vehicle: ExportVehicle; country: CountryCost };

// Only countries with actual rate lines — a lookup-only market would produce a page whose whole
// answer is "we don't know", which is honest on the calculator but worthless as a page.
const ratedCountries = importCosts.filter((c) => (c.lines ?? []).length > 0);

// Pilot scope: the brands we hold dealer authorization for, which is also where the commercial
// case is strongest. Widening to every researched model is a one-line change here.
// Widened 2026-09-26 from the original six pilot brands to every researched model with specs.
// Bing indexes the whole site within days via IndexNow (477 of 589 pages indexed, zero errors), so
// the long tail is reachable there while Google works through its crawl queue.
const PILOT_BRANDS: Set<string> | null = null;

const specVehicles = sourcedModels
  .filter((m) => m.has_specs && (!PILOT_BRANDS || PILOT_BRANDS.has(m.brand_slug)))
  .map(fromSourced);

// Stocked units for the same brands. Skip any slug already covered above so a car that appears in
// both catalogues gets one export page, not two.
const covered = new Set(specVehicles.map((v) => v.slug));
const stockVehicles = Object.values(cars)
  .filter((c) => (!PILOT_BRANDS || PILOT_BRANDS.has(c.brand_slug)) && !covered.has(c.slug))
  .map(fromCar);

export const exportVehicles: ExportVehicle[] = [...specVehicles, ...stockVehicles]
  .filter((v) => v.dutyClasses.length > 0);

// A pair is only published when at least one of the country's rate lines applies to the vehicle's
// powertrain. Ethiopia, for example, publishes BEV lines only (fuel cars are barred), so a petrol
// model gets no Ethiopia page rather than one that says "no duty published".
const appliesTo = (v: ExportVehicle, c: CountryCost) =>
  (c.lines ?? []).some((l) => !l.only || l.only.some((o) => v.dutyClasses.includes(o as never)));

export const exportPairs: ExportPair[] = exportVehicles.flatMap((vehicle) =>
  ratedCountries.filter((country) => appliesTo(vehicle, country)).map((country) => ({ vehicle, country })),
);

export const exportPairPath = (p: ExportPair): string =>
  `/export/${p.vehicle.slug}-to-${p.country.slug}/`;
