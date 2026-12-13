// Landed-cost estimator data — EV Auto Pro
// -----------------------------------------------------------------------------
// DISCIPLINE (2026-09-06): every rate here must trace to an external authority or
// a named report. Where the real answer is "run the official calculator", the
// country is marked `lookup-only` and we publish NO invented percentage — the
// tool then shows CIF only and links the government service. Never soften this
// into a guessed number: duty regimes in these markets change mid-year and a
// wrong figure in a quote costs a customer real money.
//
// `verified` is the date a human last checked the cited source, not the date the
// rate took effect. Re-check every quarter; stale rates are worse than none.

export type RateBase =
  | 'cif' // percentage of CIF (vehicle + freight + insurance)
  | 'cif+duty' // CIF plus the import duty already computed
  | 'cif+duty+levies' // CIF plus duty plus every levy above this line
  | 'duty'; // percentage OF the duty amount (surcharges)

export type CostLine = {
  label: string;
  /** Single rate, or [low, high] when the authority publishes a band. */
  rate: number | [number, number];
  base: RateBase;
  /** Applies only to these powertrains; omit for all. */
  only?: Powertrain[];
  /** Applies only to new (0km) or used units; omit for both. */
  condition?: 'new' | 'used';
  /** For a 'cif+duty+levies' line that is itself part of the VAT base (e.g. Côte d'Ivoire's 13 CV
   *  special tax, Art. 27 UEMOA VAT directive): computed first and added to the base of the others. */
  beforeVat?: boolean;
  /** True for the customs-duty/tariff line itself — surcharges compute off it. */
  isDuty?: boolean;
  note?: string;
};

export type Powertrain = 'bev' | 'phev' | 'hybrid' | 'ice';

export const powertrainLabels: Record<Powertrain, string> = {
  bev: 'Battery electric (BEV)',
  phev: 'Plug-in hybrid / EREV',
  hybrid: 'Hybrid (HEV)',
  ice: 'Petrol / diesel (ICE)',
};

export type CountryCost = {
  slug: string;
  name: string;
  region: string;
  /** documented = external authority cited · partial = credible reporting, verify
   *  before quoting · lookup-only = no published flat rate, must use the official tool */
  confidence: 'documented' | 'partial' | 'lookup-only';
  verified: string;
  /** What the taxes are actually charged on. Kenya is the trap: not your invoice. */
  valuationBasis: string;
  lines: CostLine[];
  /** Shown above the result when the powertrain changes the answer materially. */
  evNote?: string;
  warning?: string;
  officialTool?: { label: string; url: string };
  sources: { label: string; url: string }[];
  /** Internal guide with the full process for this market. */
  guide?: { label: string; href: string };
};

export const importCosts: CountryCost[] = [
  {
    slug: 'nigeria',
    name: 'Nigeria',
    region: 'West Africa',
    confidence: 'partial',
    verified: '2026-09-07',
    valuationBasis: 'CIF value assessed by Nigeria Customs, not your commercial invoice alone.',
    lines: [
      // CORRECTED 2026-09-07. This file previously showed the duty itself cut to 10% (new) and 5%
      // (used), which understated Nigeria's landed cost by roughly 10-15% of CIF. The 2026 headlines
      // ("import tariff cut to 5%") describe the NAC LEVY, not the base duty: legit.ng's full charge
      // breakdown — already cited below — lists "Import Duty: 20%" unchanged, with the NAC levy the
      // line that fell. Never let a headline overwrite a line-by-line source again.
      { label: 'Import duty', rate: 0.20, base: 'cif', isDuty: true,
        note: 'Base duty on CIF. Not reduced by the 2026 measures — it is the NAC levy that fell.' },
      { label: 'NAC levy', rate: [0.05, 0.10], base: 'cif',
        note: 'Cut with effect from 1 July 2026. Sources conflict on the landing rate for cars: the same breakdown states both "15% to 5%" and "20% to 10%", so the band is shown rather than a single figure.' },
      { label: 'CISS / FOB levy', rate: [0.01, 0.04], base: 'cif',
        note: 'Rate depends on the valuation method Customs applies to your shipment.' },
      { label: 'Surcharge (7% of duty)', rate: 0.07, base: 'duty' },
      { label: 'Green Tax (engine capacity surcharge)', rate: [0, 0.04], base: 'cif', only: ['ice', 'hybrid', 'phev'],
        note: 'From 1 July 2026: 2% for 2,000-3,999cc and 4% for 4,000cc and above; nil below 2,000cc. A battery-electric unit has no engine capacity to rate.' },
      { label: 'ECOWAS levy', rate: 0.005, base: 'cif' },
      { label: 'VAT', rate: 0.075, base: 'cif+duty+levies' },
    ],
    warning:
      'Nigeria\'s 2026 changes were widely reported as an "import tariff cut to 5%". That describes the NAC levy; the 20% base import duty was not reduced. Published breakdowns still disagree on the landed NAC rate for cars and on which valuation method sets the CISS/FOB levy, so two lines above are shown as bands. Have your clearing agent confirm the full stack in writing before you price a unit.',
    evNote:
      'Nigeria has run VAT and levy reliefs for electric vehicles at various times. Do not assume an exemption applies to your HS code and shipment date without written confirmation.',
    sources: [
      { label: 'Premium Times — Customs announces lower tariffs on imported vehicles', url: 'https://www.premiumtimesng.com/business/business-news/893489-customs-announces-lower-tariffs-on-imported-vehicles-sets-%E2%82%A611tn-revenue-goal.html' },
      { label: 'Economy Post — Nigeria cuts import tariff on used vehicles to 5%, new to 10%', url: 'https://economypost.ng/business/maritime/customs-nigeria-cuts-import-tariff-on-used-vehicles-to-5-new-vehicles-to-10/2026/07/06/' },
      { label: 'Legit.ng — 2026 import rules, age limit, LHD rule and new levies', url: 'https://www.legit.ng/business-economy/industry/1725778-nigeria-car-import-rules-2026-cars-import-age-limit-lhd-rule-levies/' },
      { label: 'Nigeria Customs Service', url: 'https://customs.gov.ng/' },
    ],
  },
  {
    slug: 'ghana',
    name: 'Ghana',
    region: 'West Africa',
    confidence: 'partial',
    verified: '2026-09-06',
    valuationBasis: 'CIF value; duty band is set by engine size for combustion vehicles.',
    lines: [
      { label: 'Import duty', rate: [0.35, 0.45], base: 'cif', isDuty: true, only: ['ice', 'hybrid'],
        note: 'Band depends on engine size.' },
      { label: 'Import duty (EV incentive rate)', rate: [0.05, 0.15], base: 'cif', isDuty: true, only: ['bev', 'phev'],
        note: 'Reduced rate under the government EV incentive — confirm it is still in force for your shipment date.' },
      { label: 'VAT', rate: 0.175, base: 'cif+duty+levies' },
      { label: 'NHIL', rate: 0.025, base: 'cif+duty+levies' },
    ],
    evNote:
      'The EV band is the whole reason a Chinese BEV or EREV can land near an ICE SUV in Ghana. That advantage rides entirely on a government incentive, so confirm the current rate before you quote a retail customer, not after.',
    officialTool: { label: 'Ghana Revenue Authority — Customs', url: 'https://gra.gov.gh/customs/' },
    sources: [
      { label: 'Ghana Revenue Authority — Customs Division', url: 'https://gra.gov.gh/customs/' },
    ],
    guide: { label: 'Import Chinese cars to Ghana', href: '/news/import-chinese-cars-to-ghana/' },
  },
  {
    slug: 'kenya',
    name: 'Kenya',
    region: 'East Africa',
    confidence: 'partial',
    verified: '2026-09-06',
    valuationBasis:
      'KRA values from its CRSP schedule (a published retail price list, depreciated for age) — NOT your FOB or CIF invoice. Treat the figure below as a shape check, then re-run it on the CRSP value for the exact model.',
    lines: [
      { label: 'Import duty', rate: 0.25, base: 'cif', isDuty: true },
      { label: 'Excise duty (BEV / hybrid)', rate: 0.10, base: 'cif+duty', only: ['bev', 'phev', 'hybrid'] },
      { label: 'Excise duty (petrol / diesel)', rate: [0.20, 0.35], base: 'cif+duty', only: ['ice'],
        note: 'Band depends on engine size.' },
      { label: 'VAT', rate: 0.16, base: 'cif+duty+levies' },
      { label: 'Import Declaration Fee (IDF)', rate: 0.035, base: 'cif' },
      { label: 'Railway Development Levy (RDL)', rate: 0.02, base: 'cif' },
    ],
    warning:
      'Kenya is the market where a CIF-based estimate misleads most often, because KRA assesses on CRSP. If the CRSP value for your model is higher than your CIF, every line above scales up with it.',
    evNote:
      'The 10% excise row for electric and hybrid vehicles is the single biggest lever in Kenya — it replaces a petrol band that can reach 35%.',
    officialTool: { label: 'KRA motor vehicle import duty', url: 'https://www.kra.go.ke/14-motor-vehicle-import-duty' },
    sources: [
      { label: 'Kenya Revenue Authority — motor vehicle importation procedure', url: 'https://www.kra.go.ke/individual/importing/learn-about-importation/procedures-for-motor-vehicle' },
    ],
  },
  {
    slug: 'uae',
    name: 'United Arab Emirates',
    region: 'Middle East',
    confidence: 'documented',
    verified: '2026-09-06',
    valuationBasis:
      'CIF value, but customs may substitute its own assessment if the declared price looks below market.',
    lines: [
      { label: 'Customs duty', rate: 0.05, base: 'cif', isDuty: true },
      { label: 'VAT', rate: 0.05, base: 'cif+duty' },
    ],
    warning:
      'Duty and VAT are the easy part in the UAE. The costs that actually derail shipments are GCC-spec conformity and the ESMA certificate — a unit that fails on lighting, cooling or a missing conformity certificate cannot register until it is modified.',
    officialTool: { label: 'UAE Federal Customs / Dubai Customs', url: 'https://www.dubaicustoms.gov.ae/en/Pages/default.aspx' },
    sources: [
      { label: 'Dubai Customs', url: 'https://www.dubaicustoms.gov.ae/en/Pages/default.aspx' },
      { label: 'UAE Federal Tax Authority — VAT', url: 'https://tax.gov.ae/en/taxes/vat.aspx' },
    ],
  },
  {
    slug: 'saudi-arabia',
    name: 'Saudi Arabia',
    region: 'Middle East',
    confidence: 'partial',
    verified: '2026-09-06',
    valuationBasis: 'CIF value as assessed by ZATCA.',
    lines: [
      { label: 'VAT', rate: 0.15, base: 'cif+duty' },
    ],
    warning:
      'Customs duty on vehicles is set per tariff line and is not published here as a flat rate — confirm your exact HS code with ZATCA. Conformity is the real gate: register the shipment through the SABER platform and obtain the shipment conformity certificate BEFORE loading. A GCC-spec claim is not a substitute.',
    officialTool: { label: 'ZATCA — importing vehicles', url: 'https://zatca.gov.sa/en/RulesRegulations/Taxes/Pages/customs-individual/import-vehicles.aspx' },
    sources: [
      { label: 'ZATCA — vehicle import rules', url: 'https://zatca.gov.sa/en/RulesRegulations/Taxes/Pages/customs-individual/import-vehicles.aspx' },
      { label: 'SASO — conformity certificates', url: 'https://saso.gov.sa/en/sectors/certificates/compliance_certificate/pages/default.aspx' },
    ],
    guide: { label: 'Import cars from China to Saudi Arabia', href: '/news/import-cars-from-china-to-saudi-arabia-2026/' },
  },
  {
    slug: 'kazakhstan',
    name: 'Kazakhstan',
    region: 'Central Asia',
    confidence: 'documented',
    verified: '2026-09-06',
    valuationBasis: 'Customs value under EAEU rules.',
    lines: [
      { label: 'Customs duty (BEV)', rate: 0, base: 'cif', isDuty: true, only: ['bev'],
        note: 'The 0% WTO tariff still applies to electric vehicles — but the unit carries a Kazakhstan-only clause and cannot be re-exported to Russia, Belarus, Armenia or Kyrgyzstan.' },
      { label: 'Customs duty (combustion / hybrid)', rate: 0.15, base: 'cif', isDuty: true, only: ['ice', 'hybrid', 'phev'] },
      { label: 'VAT', rate: 0.16, base: 'cif+duty', note: 'Raised from 12% on 1 January 2026.' },
    ],
    warning:
      'The 15,000-unit duty-and-VAT-free EV quota was exhausted around 15 October 2025. An electric car no longer clears free — budget 16% VAT plus the recycling fee. The recycling fee (50 MRP × a coefficient for engine volume and age) is not modelled here; confirm the current figure before quoting.',
    officialTool: { label: 'Kazakhstan customs tariff guidance (trade.gov)', url: 'https://www.trade.gov/country-commercial-guides/kazakhstan-import-tariffs' },
    sources: [
      { label: 'trade.gov — Kazakhstan import tariffs', url: 'https://www.trade.gov/country-commercial-guides/kazakhstan-import-tariffs' },
      { label: 'PwC Tax Summaries — Kazakhstan other taxes', url: 'https://taxsummaries.pwc.com/kazakhstan/corporate/other-taxes' },
    ],
    guide: { label: 'Import cars from China to Kazakhstan', href: '/news/import-cars-from-china-to-kazakhstan-2026/' },
  },
  {
    slug: 'russia',
    name: 'Russia',
    region: 'Eurasia',
    confidence: 'partial',
    verified: '2026-09-06',
    valuationBasis: 'Customs value under EAEU rules.',
    lines: [
      { label: 'Import tariff', rate: 0.15, base: 'cif', isDuty: true },
      { label: 'VAT', rate: 0.20, base: 'cif+duty' },
    ],
    warning:
      'The recycling fee (утильсбор) is the number that decides whether a unit pencils out, and it is deliberately NOT estimated here. Since December 2025 it scales with engine power and the preferential rate is kept only up to 160 hp — nearly every popular Chinese export SUV sits above that line. It is indexed annually and has changed repeatedly. Model it per unit before you commit to a container.',
    sources: [
      { label: 'Interfax — recycling fee to rise for cars over 160 hp', url: 'https://interfax.com/newsroom/top-stories/112438/' },
      { label: 'The Moscow Times — importers rush to beat the fee hike', url: 'https://www.themoscowtimes.com/2025/11/17/thousands-of-car-carriers-backed-up-at-russias-borders-as-importers-rush-to-beat-fee-hike-a91137' },
    ],
    guide: { label: 'Importing cars from China to Russia', href: '/news/import-cars-from-china-to-russia-2026-recycling-fee/' },
  },
  {
    slug: 'chile',
    name: 'Chile',
    region: 'Latin America',
    confidence: 'partial',
    verified: '2026-09-06',
    valuationBasis: 'CIF value as assessed by Aduana.',
    lines: [
      { label: 'IVA (VAT)', rate: 0.19, base: 'cif+duty' },
    ],
    warning:
      'The Chile–China FTA can give preferential treatment to qualifying Chinese-origin goods, so customs duty is not shown as a flat rate — verify the exact 8703 subheading, the 2026 preferential rate and your origin certificate. Preference is not automatic, and if a condition fails Chile applies the general tariff. Separately, a vehicle registered in Chile needs the applicable 3CV homologation route.',
    officialTool: { label: 'Aduana de Chile', url: 'https://www.aduana.cl/' },
    sources: [
      { label: 'Aduana de Chile', url: 'https://www.aduana.cl/' },
      { label: 'Subsecretaría de Transportes — 3CV vehicle homologation', url: 'https://www.subtrans.gob.cl/3cv/homologacion-de-vehiculos-livianos-medianos-y-motocicletas/' },
    ],
    guide: { label: 'Import cars from China to Chile', href: '/news/import-cars-from-china-to-chile-2026/' },
  },
  {
    slug: 'uzbekistan',
    name: 'Uzbekistan',
    region: 'Central Asia',
    // 2026-09-26: populated from primary law. BEV and hybrid duty lines are complete. The
    // petrol/diesel duty is a MIXED rate (X% of customs value PLUS a fixed US$ amount per cm³ of
    // engine), and only the percentage part can be expressed here, so those lines understate by
    // design and say so in their labels. The utilisation fee and the customs clearance fee are
    // fixed multiples of the BRV (base calculation value), not percentages, so they are explained
    // in the warning rather than modelled. Hence 'partial', not 'documented'.
    confidence: 'partial',
    verified: '2026-09-26',
    valuationBasis:
      'Customs value; treatment is derived from HS code, origin, sending country and trading country. Import VAT is charged on customs value + customs duty + excise (Tax Code Art. 254); the utilisation fee and customs clearance fee are fixed BRV amounts outside that base.',
    lines: [
      { label: 'Customs duty (battery electric)', rate: 0, base: 'cif', isDuty: true, only: ['bev'],
        note: 'HS 8703 80, vehicles driven only by an electric motor: 0% in the tariff (PP-3818 Annex 1, 2026 edition), with no age condition. 0% duty is not a free clearance: VAT and the utilisation fee still apply.' },
      { label: 'Customs duty (hybrid / plug-in, ≤1 year from production)', rate: 0.15, base: 'cif', isDuty: true,
        only: ['hybrid', 'phev'], condition: 'new',
        note: 'HS 8703 40-70 (petrol or diesel engine plus electric motor), new and no more than one year since production: 15% of customs value, no per-cm³ element. Older than one year it falls to the heading default of 30%. Some dealer sites say plug-in hybrids clear at 0% like EVs; the tariff does not say that. An EREV is classified by customs, not by marketing: expect 8703 60/70 (15%), not 8703 80.' },
      { label: 'Customs duty (hybrid / plug-in, used)', rate: 0.30, base: 'cif', isDuty: true,
        only: ['hybrid', 'phev'], condition: 'used',
        note: 'The tariff gives a separate rate only for new hybrids no older than one year; every other 8703 vehicle not listed takes the heading rate of 30%.' },
      { label: 'Customs duty, % part only (new ≤1 year) — plus US$0.4–1.25 per cm³, NOT included', rate: 0.15, base: 'cif', isDuty: true,
        only: ['ice'], condition: 'new',
        note: 'Mixed rate: 15% of customs value PLUS a fixed amount per cm³ of engine. Petrol: ≤1,000 cm³ $0.4; 1,000-1,500 cm³ $0.6; 1,500-1,800 cm³ $0.8; 1,800-3,000 cm³ $1.0; >3,000 cm³ $1.25. Diesel: ≤1,500 cm³ $0.6; 1,500-2,500 cm³ $0.8; >2,500 cm³ $1.25. Add that amount yourself (a 1,998 cm³ petrol unit adds about $1,998). New but more than one year since production: 30% + $1.8-3.0 per cm³.' },
      { label: 'Customs duty, % part only (used) — plus US$3 per cm³, NOT included', rate: 0.40, base: 'cif', isDuty: true,
        only: ['ice'], condition: 'used',
        note: 'Used petrol or diesel passenger cars: 40% of customs value PLUS $3 per cm³ in every engine band. Add the per-cm³ amount yourself.' },
      { label: 'Excise tax', rate: 0, base: 'cif',
        note: 'None on passenger cars. The 2026 excise rate lists in the Tax Code (Arts. 289-1 to 289-3) cover tobacco, alcohol, fuels, polyethylene, gas, sweetened and energy drinks and chips, and no vehicles. Import excise on 8703 cars was abolished from 1 August 2020.' },
      { label: 'VAT', rate: 0.12, base: 'cif+duty',
        note: 'Tax Code Art. 258 (12%); base per Art. 254 is customs value + customs duty + excise. On a petrol/diesel unit the real base is higher than shown, because the per-cm³ duty is part of it.' },
    ],
    evNote:
      'A battery-electric car pays 0% duty and no excise in Uzbekistan, against 15% plus a per-cm³ charge for a new petrol car. That is the whole EV advantage, and it is smaller than it looks: since 1 May 2025 the utilisation fee on an EV (120 BRV up to 3 years old, 210 BRV after) is the same as on a 1,000-2,000 cm³ petrol car. Plug-in hybrids and EREVs are NOT treated as EVs by the tariff: budget 15% duty for a new unit.',
    warning:
      'The petrol/diesel duty lines above show only the percentage part of a mixed rate. Uzbekistan adds a fixed US$ amount per cm³ of engine (new ≤1 year: $0.4-1.25; used: $3), and the calculator does not add it, so a combustion quote from this page is too low. Three more charges are fixed amounts, not percentages, and are also not in the total: the utilisation fee (petrol/hybrid by engine size, ≤3 years / >3 years: under 1,000 cm³ 30/90 BRV, 1,000-2,000 cm³ 120/210, 2,000-3,000 cm³ 180/330, 3,000-3,500 cm³ 180/390, over 3,500 cm³ 300/480; battery EV 120/210); the customs clearance fee per declaration (1 BRV up to $10,000 customs value, 1.5 BRV to $20,000, 2.5 BRV to $40,000, 4 BRV to $60,000, rising to 25 BRV at $1m); and the BRV itself, which is indexed (reported as 440,000 so\'m from 1 September 2026). Age drives everything: a unit more than one year past its production date loses the 15% rate, and a China-registered "zero-km used" car may be declared as used (40% + $3 per cm³). The 0%/5% concession for sub-1,200 cm³ cars ended on 1 January 2026, and the tariff doubles for non-MFN origins. Run the HS code in the Integrated Tariff service before you quote. Clearing in Kazakhstan is not a shortcut: the Kazakhstan-only clause blocks it.',
    officialTool: { label: 'Uzbekistan Integrated Tariff service', url: 'https://tarif.customs.uz/en?lang=en_EN' },
    sources: [
      { label: 'Uzbekistan Integrated Tariff', url: 'https://tarif.customs.uz/en?lang=en_EN' },
      { label: 'Ministry guidance on customs payments and utilisation fee', url: 'https://gov.uz/en/miit/sections/view/12769' },
      { label: 'Presidential Resolution PP-3818, Annex 1 import duty rates (2026 edition per PP-58 of 11 Feb 2026)', url: 'https://lex.uz/docs/3802366' },
      { label: 'Presidential Resolution PP-193 (16 Jun 2023) — small-car concession that ended 1 Jan 2026', url: 'https://lex.uz/ru/docs/6502525' },
      { label: 'Tax Code of Uzbekistan — VAT Arts. 254, 258; excise Arts. 289-1 to 289-3', url: 'https://lex.uz/docs/4674902' },
      { label: 'Cabinet Resolution No. 347 (2 Jun 2020) — utilisation fee rates', url: 'https://lex.uz/docs/4848953' },
      { label: 'Cabinet Resolution No. 52 (31 Jan 2025) — EV utilisation fee raised from 1 May 2025', url: 'https://lex.uz/ru/docs/7361559' },
      { label: 'Cabinet Resolution No. 55 (31 Jan 2025) — customs clearance fee rates', url: 'https://lex.uz/docs/7357270' },
    ],
    guide: { label: 'Import cars from China to Uzbekistan', href: '/news/import-cars-from-china-to-uzbekistan-2026/' },
  },
  {
    slug: 'georgia',
    name: 'Georgia',
    region: 'Eurasia',
    // Kept lookup-only ON PURPOSE (re-checked 2026-09-26 against the consolidated Tax Code on matsne).
    // Georgia levies NO percentage-of-CIF tax on a passenger car: import tax and excise are both GEL
    // per cm3 of engine (Tax Code Art. 197(6), Art. 188(12)-(17)), and import VAT on HS 8703 cars is
    // exempt (Art. 173(g)). This engine only computes % lines, and any non-empty `lines` array makes
    // the calculator print a "Taxes and levies" total — for a petrol car that total would read $0,
    // which is wrong. So the per-cm3 figures live in `warning`, not in `lines`.
    confidence: 'lookup-only',
    verified: '2026-09-26',
    valuationBasis:
      'Not your invoice value. Import tax and excise on a passenger car (HS 8703) are fixed GEL amounts per cm³ of engine displacement, adjusted for vehicle age, steering side and powertrain; import VAT on HS 8703 cars is exempt under Tax Code Art. 173.',
    lines: [],
    evNote:
      'A left-hand-drive battery-electric car (HS 8703) is exempt from both excise (Tax Code Art. 194(5)) and import tax (Art. 199), and passenger-car import is VAT-exempt (Art. 173), so it clears with only customs service fees. A right-hand-drive or converted-steering BEV pays a flat GEL 3,000 excise (Art. 188(17)). Hybrids are NOT exempt: a left-hand-drive hybrid aged 0-6 years gets the 1.50 GEL/cm³ excise cut by 60% (to 0.60 GEL/cm³) and still pays import tax per cm³; over 6 years old there is no hybrid reduction. The Tax Code does not define "hybrid", so confirm with the broker whether a plug-in hybrid or EREV is assessed as a hybrid before quoting.',
    warning:
      'Georgia taxes a car by engine size, not by price, so no percentage is published here. Since 2 April 2026 (Law N1477): excise is GEL 1.50 per cm³ for cars aged 0-6 years and GEL 4.50 per cm³ above 6 years, tripled for right-hand-drive or converted-steering cars (age = customs declaration year minus production year). Import tax is GEL 0.05 per cm³ plus 5% of that amount for each year in operation. Import VAT does not apply to HS 8703 passenger cars. Cars already loaded or in transit before 2 April 2026 (proven by bill of lading, CMR or carrier document with VIN) keep the old excise rates. For re-export traders: a car released into free circulation and exported out of Georgia within 180 calendar days can recover 100% of the excise and import tax paid (Art. 189(8), Art. 198(3)); customs service fees, storage and transport are not part of that refund. Run the VIN through the Revenue Service calculator and get the broker to confirm in writing.',
    officialTool: { label: 'Georgia Revenue Service — vehicle levy calculator', url: 'https://www.rs.ge/CarClearance-en?cat=2&tab=1' },
    sources: [
      { label: 'Georgia Revenue Service — car clearance and 180-day refund', url: 'https://www.rs.ge/CarClearance-en?cat=2&tab=1' },
      { label: 'Georgia Revenue Service — commodity codes', url: 'https://www.rs.ge/CommodityCodes-en' },
      { label: 'Tax Code of Georgia (consolidated, English) — Art. 173, 188, 189, 194, 197-199', url: 'https://matsne.gov.ge/en/document/view/1043717' },
      { label: 'Law of Georgia N1477-VMS-XIMP of 1 April 2026 — new passenger-car excise rates', url: 'https://matsne.gov.ge/ka/document/view/6826443?publication=0' },
      { label: 'Parliament of Georgia — committee note on the 2026 passenger-car excise amendment', url: 'https://www.parliament.ge/en/media/news/safinanso-sabiujeto-komitetma-msubuk-avtomobilebze-datsesebuli-aktsizis-dabegvris-tsesis-tsvlilebas-mkhari-dauchira' },
    ],
    guide: { label: 'Georgia as a re-export hub', href: '/news/import-cars-from-china-to-georgia-2026-reexport-hub/' },
  },
  {
    slug: 'ethiopia',
    name: 'Ethiopia',
    region: 'East Africa',
    confidence: 'partial',
    verified: '2026-09-26',
    valuationBasis:
      'Customs value (CIF) converted to birr at the customs exchange rate. Customs can replace your invoice with its own valuation. VAT is charged on customs value plus duty. The social welfare levy and the 3% advance income tax are left out of the VAT base.',
    lines: [
      // BEV-only by design. Petrol and diesel passenger cars cannot be imported since the 2024 ban, and
      // no primary text settles hybrid / PHEV / EREV admissibility, so those powertrains get NO lines.
      { label: 'Customs duty (fully built BEV)', rate: [0.15, 0.20], base: 'cif', isDuty: true, only: ['bev'],
        note: 'Sources disagree. The 2022 EV incentive set 15% for fully built EVs, and that figure was still reported in September 2024. Reports from November 2024 say it rose to 20%. We could not retrieve the tariff line from the Customs Commission, so both ends are shown. Get the rate for your HS code confirmed in writing.' },
      { label: 'Social welfare levy', rate: 0.03, base: 'cif', only: ['bev'],
        note: 'Regulation 519/2022: 3% of CIF. It is not charged on goods that pay the 10% import surtax. EVs are reported as surtax-exempt, so they pay this levy instead. By regulation it is not part of the base for other import taxes.' },
      { label: 'Advance income tax (withholding on import)', rate: 0.03, base: 'cif', only: ['bev'],
        note: 'Income Tax Proclamation 979/2016, Art. 85: 3% of customs value plus insurance and freight, paid before release by commercial importers. It is credited against the importer\'s annual business income tax, so it is a prepayment rather than a final cost.' },
      { label: 'VAT', rate: 0.15, base: 'cif+duty', only: ['bev'],
        note: 'EVs no longer have a VAT exemption. Directive 1006/2024 cancelled VAT exemptions granted by Ministry directive. VAT Proclamation 1341/2024 does not list EVs among exempt imports and cancels exemptions in any other law. Base: customs value + duty (+ excise if any), excluding the levy and the advance tax.' },
    ],
    evNote:
      'Only a battery-electric car has a rate stack here. The 2022 "tax-free EV" package has been partly unwound. VAT returned at 15% with the August 2024 VAT Proclamation, and the fully built duty is 15% or 20% depending on the source. The excise and 10% surtax exemptions for EVs are still reported as current, but we found them only in Ministry announcements and press, not in legal text. If either one lapses, the unit pays excise plus 10% surtax, and the 3% levy then drops away.',
    warning:
      'Petrol and diesel passenger cars cannot be imported into Ethiopia. The ban has applied since early 2024, was extended to SKD/CKD kits in May 2025 and to trucks in October 2025. We show no rates for them. Hybrids, PHEVs and EREVs have a combustion engine, and we found no primary text confirming they can be imported. Treat them as not importable unless Customs gives written admissibility and HS classification before the car leaves China. For a BEV, the biggest open item is the duty rate (15% or 20%). We could not reach the Customs Commission site on 2026-09-26 to settle it. Foreign-exchange approval from your bank is often a harder constraint than the tax itself.',
    officialTool: { label: 'Ethiopian Customs Commission directives', url: 'https://www.ecc.gov.et/directives' },
    sources: [
      { label: 'Ethiopian Customs Commission', url: 'https://www.ecc.gov.et/directives' },
      { label: 'Ministry of Finance — VAT Proclamation No. 1341/2024 with annexes (15% rate, Art. 27 import value, Schedule 3 exempt imports)', url: 'https://www.mofed.gov.et/media/filer_public/af/45/af45af2f-7959-4e8b-b736-9494dda9f017/vat_proclamation_no_1341-2016_with_annex.pdf' },
      { label: 'Ministry of Finance — Directive No. 1006/2024 revoking directive-based VAT exemptions', url: 'https://www.mofed.gov.et/media/filer_public/59/3b/593bbd7d-e3fd-4f5f-9db7-e016109468b2/1006_katachamaari_eseete_taakese_natsaa_yamihonu_eqaawocene_lamawasane_yawathaa_mamariyaa_quthere_1006_2016.pdf' },
      { label: 'Social Welfare Levy on Imported Goods Regulation No. 519/2022 (Negarit Gazette copy)', url: 'https://chilot.files.wordpress.com/2023/02/5dfd1-social-welfare-levy-on-imported-goods-regulation-no.-519-2022.pdf' },
      { label: 'Ministry of Finance — Directive No. 1023/2024 on social welfare levy exemptions (cars under 8 seats never exempt)', url: 'https://www.mofed.gov.et/media/filer_public/50/6e/506e271d-0d50-4f63-bc83-0fc78a732eb1/1023_kamaahebaraawi_lemaate_qarathe_natzaa_yatadaragu_eqaawocene_lamawasane_yawathaa_mamariyaa_quthere_1023_2017.pdf' },
      { label: 'Ministry of Justice — Federal Income Tax Proclamation No. 979/2016 (Art. 85 advance tax on imports)', url: 'https://justice.gov.et/en/law/federal-income-tax-proclamation/' },
      { label: 'Ministry of Finance — tax directives index', url: 'https://www.mofed.gov.et/mof-directive/tax-directive/' },
      { label: 'National Bank of Ethiopia — foreign exchange directives', url: 'https://nbe.gov.et/directives/foreign-exchange-management/' },
    ],
    guide: { label: 'Import cars from China to Ethiopia (BEV only)', href: '/news/import-cars-from-china-to-ethiopia-2026-ev-only/' },
  },
  {
    slug: 'oman',
    name: 'Oman',
    region: 'Middle East',
    // partial, not documented: the 5% is sourced to the GCC common external tariff and the WTO
    // review of Oman's applied tariff, not to Oman's own 12-digit line for HS 8703 — the Oman
    // Customs HS lookup sits behind a CAPTCHA and was deliberately not bypassed.
    confidence: 'partial',
    verified: '2026-09-26',
    valuationBasis:
      'Customs value under the GCC Common Customs Law (transaction value first); duty is levied on the CIF value. Import VAT is charged on that customs value plus the duty and any other taxes or charges due on import (VAT Law, Article 34).',
    lines: [
      { label: 'Customs duty (GCC common external tariff)', rate: 0.05, base: 'cif', isDuty: true,
        note: 'GCC CET rate, collected once at the first GCC point of entry. Not yet confirmed against Oman\'s own 12-digit tariff line for your model — have your broker confirm the line.' },
      { label: 'VAT', rate: 0.05, base: 'cif+duty',
        note: 'Collected by Oman Customs with the duty on the Bayan declaration. Due at the Omani border even if the car was already cleared in the UAE.' },
    ],
    evNote:
      'Oman granted battery-electric and hydrogen cars a 100% customs duty exemption, 0% VAT and a waiver of the ROP registration fee for three years from 1 July 2023, "subject to extension". That period ran to 30 June 2026 and we found no published extension as of September 2026, so the figures above charge a BEV the standard duty and VAT. Treat the exemption as expired unless the Tax Authority, Oman Customs or your broker confirms an extension in writing. PHEV, EREV and hybrid models were never covered — the conditions require a fully electric motor or hydrogen engine.',
    warning:
      'Two traps. First, do not price a BEV at zero duty and zero VAT: the 2023 exemption was for three years and no extension has been published. Second, if the cars come through Jebel Ali and are cleared duty-paid in the UAE, Oman still charges its own import VAT, and duty can be charged again if the UAE duty-paid evidence is missing or does not match the VINs. The fixed MoCIIP permit and certificate fees (OMR 5 each) and ROP registration fees are not modelled here.',
    officialTool: { label: 'Oman Customs — public HS code search (Bayan)', url: 'https://www.customs.gov.om/esw/jsf/secure/esw/common/PublicHSCodeSearch.xhtml?locale=en' },
    sources: [
      { label: 'UAE ICP — Customs Union for GCC States (5% CET, first point of entry)', url: 'https://icp.gov.ae/en/customs-union-for-gcc/' },
      { label: 'WTO Trade Policy Review: Oman, Secretariat report WT/TPR/S/418 (2021)', url: 'https://www.wto.org/english/tratop_e/tpr_e/s418_e.pdf' },
      { label: 'Oman Tax Authority — VAT Law (Royal Decree 121/2020), Articles 34 and 36', url: 'https://tms.taxoman.gov.om/portal/documents/20126/1414820/VAT+Law+.pdf/9cbe8926-066b-d48d-2b7f-14f41b4c19a8?t=1733169733344' },
      { label: 'Oman Tax Authority — VAT Taxpayer Guide (Imports & Exports)', url: 'https://tms.taxoman.gov.om/portal/documents/20126/1414820/VAT+Taxpayer+Guide+(Imports+&+Exports).pdf/916a98dd-a618-f764-69b6-c8305ce8a8cd?t=1733169615601' },
      { label: 'Oman News Agency — EV incentives from 1 July 2023 for 3 years (28 May 2023, Arabic)', url: 'https://omannews.gov.om/topics/ar/7/show/418375' },
      { label: 'Oman Customs — permit to import cars (MoCIIP conformity)', url: 'https://www.customs.gov.om/en/business-services/permit/permit-to-import-cars-motorcycles-and-tires' },
    ],
    guide: { label: 'Import cars from China to Oman', href: '/news/import-cars-from-china-to-oman-2026/' },
  },
  {
    slug: 'cote-divoire',
    name: "Côte d'Ivoire",
    region: 'West Africa',
    confidence: 'documented',
    verified: '2026-09-26',
    valuationBasis:
      'Customs value (CIF) as set in the Final Classification and Value Report (RFCV) issued before the declaration is lodged, not your invoice alone. All TEC lines are ad valorem on that value.',
    lines: [
      // Ivorian customs "TEC CEDEAO enrichi", update of 27/03/2026: every built-up 8703 line
      // (petrol 8703.21-.24 x19/x20, diesel 8703.31-.33, HEV 8703.40/.50, PHEV 8703.60/.70,
      // BEV 8703.80.19/.20) shows DD 20 · TVA 18 · PCC 0,5 · PCS 0,8 · PUA 0,2 · RST 1.
      // No powertrain difference exists in the tariff, so no `only` split. The 5% lines are
      // "pour industrie du montage" (assembly kits) only and are not modelled.
      { label: 'Customs duty (DD)', rate: 0.20, base: 'cif', isDuty: true,
        note: 'ECOWAS CET category 3. Same 20% for petrol, diesel, hybrid, plug-in hybrid and battery-electric built-up cars, new or used (March 2026 tariff). The 5% rate is only for vehicles imported for the local assembly industry.' },
      { label: 'Statistical fee (RS)', rate: 0.01, base: 'cif' },
      { label: 'UEMOA community solidarity levy (PCS)', rate: 0.008, base: 'cif' },
      { label: 'ECOWAS community levy (PCC)', rate: 0.005, base: 'cif' },
      { label: 'African Union levy (PUA)', rate: 0.002, base: 'cif' },
      { label: 'Special tax, passenger cars of 13 fiscal CV or more', rate: [0, 0.10], base: 'cif+duty+levies', beforeVat: true,
        note: 'CGI art. 418: 10% on customs value plus all duties and taxes except VAT, only for passenger cars rated at 13 fiscal horsepower (CV) or more; nil below 13 CV. It turns on the fiscal horsepower rating, not the powertrain, so an electric or hybrid SUV can be caught too: ask your broker how customs rates your exact model. VAT is then charged on top of this tax as well (UEMOA VAT directive Art. 27); the calculator adds it to the VAT base.' },
      { label: 'VAT (TVA)', rate: 0.18, base: 'cif+duty+levies',
        note: 'UEMOA VAT Directive art. 27: import base is customs value plus all duties and taxes collected at entry, excluding VAT itself.' },
    ],
    evNote:
      'No electric-vehicle import relief is in force: the March 2026 customs tariff charges a new built-up battery-electric car (8703.80.19) the same 20% duty and 18% VAT as a petrol car, and the 2026 fiscal annex adds no EV import measure. Do not quote an exemption unless your broker can point to the text for your HS line and arrival date.',
    warning:
      'The 10% special tax on passenger cars of 13 fiscal horsepower or more is not a column in the customs tariff, so it is the line most often left out of a quote, and it depends on the fiscal CV rating rather than on whether the car is petrol or electric. Used passenger cars may not be imported if more than five years have passed since first registration abroad (Decree 2017-792), so price Chinese stock as new. Fixed per-declaration fees (IT/SYDAM fee, cargo tracking note BSC, RFCV inspection, port charges) and broker fees are not in the percentages above, and only a licensed customs broker can lodge the declaration.',
    officialTool: {
      label: "Côte d'Ivoire customs — ECOWAS CET enriched tariff (27 March 2026)",
      url: 'https://www.douanes.ci/sites/default/files/tec/le_tec_cedeao_enrichi_des_principaux_droits_et_taxes_relevant_de_la_taxation_nationale_-_27-03-2026.pdf',
    },
    sources: [
      { label: 'Douanes ivoiriennes — TEC CEDEAO enriched tariff, update 27/03/2026 (heading 87.03)', url: 'https://www.douanes.ci/sites/default/files/tec/le_tec_cedeao_enrichi_des_principaux_droits_et_taxes_relevant_de_la_taxation_nationale_-_27-03-2026.pdf' },
      { label: 'Douanes ivoiriennes — Circular 2258/MBPE/DGD of 31 July 2023 (duty bands, RS, PCC, PCS, PUA)', url: 'https://www.douanes.ci/sites/default/files/base_documentaire/c_2258.pdf' },
      { label: "DGI — Impôts et taxes en Côte d'Ivoire (2025): special tax on cars of 13 CV+, VAT 18%", url: "https://www.dgi.gouv.ci/assets/documents/IMPOTS%20ET%20TAXES%20EN%20COTE%20D'IVOIRE%20.pdf" },
      { label: 'UEMOA VAT Directive 02/98 as amended 2009 (art. 27, import VAT base), hosted by DGE Côte d\'Ivoire', url: 'https://www.dge.gouv.ci/sites/default/files/tableau/TEXTES%20COMMUNAUTAIRES%20CLASSSIFIES/UEMOA/DIRECTIVE/Directive%20n%C2%B0%2002-98%20Harmonisation%20des%20L%C3%A9gislations-TVA.pdf' },
      { label: 'Ministry of Transport — used-vehicle age limits (Decree 2017-792)', url: 'https://www.transports.gouv.ci/actualites/importation-et-exploitation-des-vehicules-importes-le-gouvernement-adopte-deux-decrets' },
      { label: 'DGBF — 2026 fiscal annex, Finance Law 2025-987', url: 'https://www.dgbf.ci/wp-content/uploads/2025/12/Annexe-1-Annexe-Fiscale-2026.pdf' },
    ],
    guide: { label: "Import cars from China to Côte d'Ivoire", href: '/news/import-cars-from-china-to-cote-divoire-2026/' },
  },
];

export const importCostsBySlug = Object.fromEntries(importCosts.map((c) => [c.slug, c]));

// Deep-link helper: match a page (news article, market page) to the calculator country it
// belongs to, so the link can preselect that market instead of dumping the reader on a
// generic form. Matching is on whole slug segments — "chile" must not match inside another
// word — and returns null when we hold no rate data, so we never link to an empty result.
export const costCountryForSlug = (slug: string): CountryCost | null => {
  const segments = new Set(slug.split('-'));
  // Longest slug first so "saudi-arabia" wins before any single-segment country.
  const ordered = [...importCosts].sort((a, b) => b.slug.length - a.slug.length);
  for (const c of ordered) {
    const parts = c.slug.split('-');
    if (parts.every((p) => segments.has(p))) return c;
  }
  return null;
};

// Preselects the market; the calculator reads this on load.
export const calculatorHref = (countrySlug?: string): string =>
  countrySlug ? `/tools/import-cost-calculator/?country=${countrySlug}` : '/tools/import-cost-calculator/';

// Short forms for titles and breadcrumbs. "United Arab Emirates" alone is 20 characters, which
// pushed 35 export-page titles past the ~60-character SERP cut — and "UAE" is the form buyers type.
const SHORT_NAMES: Record<string, string> = {
  uae: 'the UAE',
  'saudi-arabia': 'Saudi Arabia',
};

export const shortCountryName = (c: Pick<CountryCost, 'slug' | 'name'>): string =>
  SHORT_NAMES[c.slug] ?? c.name;
