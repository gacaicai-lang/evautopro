// Used-car inventory — single source for /used-cars/ and /used-cars/[slug]/.
//
// HARD RULE: every entry must be a real, currently available vehicle with
// facts from the seller (year, first registration, odometer, condition,
// photos, price). Never add placeholder or "example" cars — an empty list is
// fine: the list page then shows the sourcing-request form only, and no
// detail pages are generated.
//
// To add a car: copy the commented template at the bottom, fill every field
// from the seller's sheet, drop photos in public/images/used/<slug>-NN.webp.

export type UsedCar = {
  slug: string;                 // e.g. 'byd-song-plus-dmi-2023-sh01' (unique per unit)
  brand: string;
  brand_slug?: string;          // links to /brands/<slug>/ when that page exists
  model: string;
  trim?: string;
  model_year: number;
  first_registration: string;   // 'YYYY-MM'
  mileage_km: number;
  fuel_type: 'BEV' | 'PHEV' | 'EREV' | 'HEV' | 'ICE';
  body_type: string;
  drive?: 'FWD' | 'RWD' | 'AWD' | '4WD';
  transmission?: string;
  seats?: number;
  exterior_color?: string;
  interior_color?: string;
  battery_kwh?: number;
  battery_soh_pct?: number;     // battery state of health, EV/PHEV only — only if tested
  owners?: number;
  accident_free?: boolean;      // only set when the inspection report says so
  condition: 'Excellent' | 'Good' | 'Fair';
  condition_notes: string[];    // honest list: scratches, replaced parts, etc.
  location: string;             // city where the car physically is
  price_fob_usd: number;
  price_port: string;           // e.g. 'Shanghai'
  available: boolean;           // false = sold (kept for history, hidden from grid)
  updated: string;              // 'YYYY-MM-DD' — last time availability/price was checked
  inspection_report?: string;   // URL/path to the PDF report, if we have one
  images: { src: string; alt: string }[];  // first image = card/hero image
  highlights?: string[];
};

export const usedCars: UsedCar[] = [
  // {
  //   slug: '',
  //   brand: '', brand_slug: '', model: '', trim: '',
  //   model_year: 2023, first_registration: '2023-05', mileage_km: 0,
  //   fuel_type: 'PHEV', body_type: 'SUV', drive: 'FWD', transmission: '', seats: 5,
  //   exterior_color: '', interior_color: '',
  //   battery_kwh: undefined, battery_soh_pct: undefined,
  //   owners: 1, accident_free: undefined,
  //   condition: 'Excellent', condition_notes: [],
  //   location: '', price_fob_usd: 0, price_port: 'Shanghai',
  //   available: true, updated: '2026-12-02',
  //   inspection_report: undefined,
  //   images: [{ src: '/images/used/<slug>-01.webp', alt: '' }],
  //   highlights: [],
  // },
];

export const availableUsedCars = () => usedCars.filter(c => c.available);

export const usedCarTitle = (c: UsedCar) =>
  `${c.model_year} ${c.brand} ${c.model}${c.trim ? ' ' + c.trim : ''}`;
