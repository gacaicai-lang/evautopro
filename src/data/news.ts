export type NewsArticle = {
  slug: string;
  category: 'industry' | 'product' | 'guide' | 'market' | 'company';
  categoryLabel: string;
  title: string;
  seoTitle?: string;  // <title> tag when the headline is too long for search results (~60 chars); H1 keeps `title`.
  excerpt: string;
  hero: string;
  date: string;
  readMin: number;
  body: string;  // Markdown-style content
  expertInsight?: string;  // 2-3 sentence keyword-loaded conclusion capsule (GEO/AIO callout box). Falls back to excerpt if unset.
  faqs?: { q: string; a: string }[];
  related?: string[];  // related article slugs
};

export const news: Record<string, NewsArticle> = {

  'new-chery-geely-changan-jetour-models-2026-export': {
    slug: 'new-chery-geely-changan-jetour-models-2026-export', category: 'industry', categoryLabel: 'Industry & Policy',
    title: 'New Chery, Geely, Changan and Jetour Models (Jun–Sep 2026): What Export Dealers Should Watch',
    seoTitle: 'New Chery, Geely, Changan & Jetour Models 2026 for Export',
    excerpt: 'Nine new or refreshed Chery, Jetour, Geely and Changan Deepal models appeared in China between June and September 2026. Here is which are on sale, which are only revealed, what powers them, and where an export version has actually been announced.',
    expertInsight: 'Of the new Chery, Geely, Changan and Jetour models from summer 2026, only a few come with an official export plan. The Chery Fulwin T7 BEV has a stated rollout to Indonesia, the EU, the UK, Malaysia and Australia, and the Geely Monjaro EM-i PHEV started its global launch in Egypt. For the Galaxy TT, the new Deepal S05, the Jetour Shanhai L7 PLUS and the Zongheng F700 pickup, no export version had been announced as of September 2026, so dealers should treat China-market specifications as provisional until a homologated export spec sheet exists.',
    hero: '/images/news/powertrain-1.webp',
    date: '2026-09-18 09:00:00', readMin: 9,
    body: `Between June and September 2026, Chery, Jetour, Geely and Changan's Deepal brand put a large number of new or refreshed models in front of Chinese buyers. For an importer, the useful question is not which of them is newest. It is which ones you can actually source, in what powertrain, and whether the manufacturer has said anything about an export version.

This briefing covers nine models whose existence we confirmed on the manufacturer's own Chinese website. Each one is labelled with its status:

- **On sale**: formally launched in China, with a price list and deliveries.
- **Pre-sale**: orders open, but the formal launch has not happened yet.
- **Revealed**: shown officially, not on sale.

We did not include any model that we could only find in secondary media or that had only appeared in a regulatory filing. One Geely model launched abroad first, and it gets its own section below.

## At a Glance

| Model | Brand | Status (China) | Powertrain | Segment | Export version announced? |
| --- | --- | --- | --- | --- | --- |
| Fulwin T7 | Chery | On sale, 26 Aug | BEV | Compact SUV | Yes, Chery named target markets |
| Arrizo 8 PRO (2027 MY) | Chery | On sale, 10 Aug | Petrol 1.6T / 2.0T | Mid-size sedan | Not for this update |
| Zongheng F700 | Chery Group (Zongheng) | On sale, 6 Aug | PHEV, 4WD | Full-size pickup | No |
| Shanhai L7 PLUS (new generation) | Jetour | On sale, 19 Aug | PHEV | Mid-size SUV | No |
| S05 (refresh) | Changan Deepal | On sale, 6 Aug | BEV | Compact SUV | Not for this refresh |
| Galaxy TT | Geely | On sale, 10 Sep | BEV, 800V | C-segment sedan | No |
| Galaxy Battleship 700 | Geely | Pre-sale from 15 Sep | PHEV, 3-motor AWD | Off-road SUV | English name only, no market |
| Xingyue L PLUS | Geely | Revealed 5 Sep | Petrol 2.0T / 2.0T HEV | Mid-large SUV | No |
| Monjaro EM-i | Geely | Launched abroad (Egypt), late Aug | PHEV | D-segment SUV | Yes, it is the export model |

"No" means that as of September 2026 we found no official statement from the brand about an export version. It does not mean one will never exist.

## Chery

### Fulwin T7: the one with a stated export plan

Chery's Fulwin (风云) new-energy line launched the Fulwin T7 in China on 26 August 2026. It is a battery-electric compact SUV. According to Chery's official product page, every version has a 65.05 kWh battery rated at 600 km CLTC, and the front motor is rated at 178 kW. It measures 4,570 / 1,852 / 1,694 mm on a 2,700 mm wheelbase. The page also lists 30–80% DC charging in about 20 minutes and a 6.6 kW vehicle-to-load outlet.

This is the only model in this group with a named export schedule. Chery executive vice president Li Xueyong called the T7 a car developed for global markets from day one. As reported by NBD, the plan was China and Indonesia in August, EU markets in September, and the UK, Malaysia and Australia in October. The same report says the model was already on sale in South Africa and Thailand.

One caution. Overseas, the T7 may carry a different badge and a different rating. In Thailand it has been reported as the Lepas L6, with a 218 PS (about 160 kW) motor. That is not the 178 kW figure on the Chinese page. Get the market-specific spec sheet before you quote a customer. See our [Chery brand page](/brands/chery/) for the models we currently cover.

### Arrizo 8 PRO (2027 model year): a petrol refresh

Chery launched the 2027 Arrizo 8 PRO on 10 August 2026. It is a mid-life update of a petrol sedan, not a new car. It keeps the 1.6T engine (147 kW / 310 N·m) and the 2.0T engine (187 kW / 390 N·m), both with a 7-speed dual-clutch gearbox. The upgrades are a Snapdragon 8255 cockpit chip and Chery's Falcon 500 driver-assistance package. Body size is reported at 4,800 / 1,843 / 1,469 mm on a 2,790 mm wheelbase.

The Arrizo 8 already sells in export markets (see our [Arrizo 8 page](/brands/chery/arrizo-8/)). Chery has not said when, or whether, this 2027 PRO specification will replace the current export car. Don't assume the new cockpit and driver-assistance hardware come with it.

### Zongheng F700: a PHEV pickup

Zongheng is the premium off-road brand of Chery Group. Its official site describes it as "Chery's luxury off-road brand", and its G700 SUV is sold abroad under the Jetour name (see our [Jetour G700 page](/cars/jetour-g700/)). The F700 pickup launched on 6 August 2026. According to launch reports, it combines a 2.0TD hybrid engine with front and rear motors, 665 kW and 1,135 N·m combined, and a 2-speed DHT. It has a 34.13 kWh battery rated at 150 km CLTC on electricity alone and about 1,300 km CLTC combined. It is 5,495 mm long on a 3,350 mm wheelbase. Zongheng's own page confirms the 1,300 L load bed, the XWD intelligent four-wheel drive and a 220V 6.6 kW power outlet in the bed.

Some foreign media expect the truck to be sold abroad as a "Jetour F700". Neither Chery nor Jetour has confirmed that. **No export version announced as of September 2026.**

## Jetour

### Shanhai L7 PLUS, new generation

Jetour's official site lists the all-new Shanhai (山海) L7 PLUS. Its launch-offer window opens on 19 August 2026, which matches the launch date in media reports. It is a plug-in hybrid mid-size SUV using Jetour's Kunpeng C-DM 6.0 system, with two engine choices. The 1.5TGDI makes 115 kW / 220 N·m. The new 1.5L naturally aspirated hybrid engine makes 82 kW / 137 N·m. Every version gets a 32.66 kWh battery and 220 km of electric range. Jetour's page does not name the test standard, but launch reports give it as CLTC. Dimensions are 4,810 / 1,930 / 1,705 mm on a 2,820 mm wheelbase. The official page describes a 7-seat layout.

Jetour exports heavily. Our [Jetour brand page](/brands/jetour/) and the [Jetour X70 PLUS](/cars/jetour-x70-plus/) show what is already offered. We found no announcement of an export version of this new L7 PLUS. **No export version announced as of September 2026.**

## Changan (Deepal)

### Deepal S05 refresh

Deepal's official site now promotes the "all-new Deepal S05". The listed changes are a lidar sensor, a one-stage end-to-end driver-assistance algorithm, FSD + HRS adaptive suspension and new interior colours. Chinese media report the launch on 6 August 2026. The versions launched are battery-electric, with a single rear motor of 272 PS and CATL LFP packs of 56.12 kWh or 68.82 kWh, rated at 520 km and 620 km CLTC.

The outgoing S05 is already an export model (see our [Deepal S05 page](/cars/deepal-s05/) and the [Deepal brand page](/brands/deepal/)). Deepal has not said when the refreshed car, with its lidar hardware, will replace it in export markets. When you order, confirm which generation the supplier is quoting.

## Geely

### Galaxy TT: an 800V electric sedan

Geely's Galaxy site lists the Galaxy TT as launched ("全球上市"). Media reports date the launch to 10 September 2026. It is a C-segment electric sedan on Geely's GEA Evo architecture, 4,999 mm long on a 2,920 mm wheelbase. Every version uses an 800V platform. Single-motor rear-drive versions are rated at 640 km or 725 km CLTC with a 245 kW motor. The dual-motor Ultra has 180 kW front and 245 kW rear motors, a 75.2 kWh LFP battery and 650 km CLTC. **No export version announced as of September 2026.**

### Galaxy Battleship 700: pre-sale only

This off-road plug-in hybrid (战舰700, Zhanjian 700) opened pre-sales on 15 September 2026. It is not launched yet. Geely's official page lists 1.5TD and 2.0TD hybrid engines, a 47.14 kWh CATL-cell battery and electric ranges of 305, 280 and 270 km depending on the version. The top version produces 830 kW combined from three motors. In March 2026 Geely announced "Galaxy Cruiser 700" as the production name, but we found no official export market or date.

### Xingyue L PLUS: revealed, not launched

Geely revealed the Xingyue L PLUS in Xi'an on 5 September 2026. Geely positions it as a mid-large flagship hybrid SUV, and says it will go on sale "in the near term". Reported specifications are 4,955 / 1,960 / 1,769 mm on a 2,900 mm wheelbase. There is a 2.0T petrol version (213 kW) and a 2.0T hybrid (160 kW engine, 230 kW motor, 3-speed DHT). **No export version announced as of September 2026.**

### Monjaro EM-i: launched abroad first

Here the export model came first. Geely's own press release announced the global launch of the Monjaro EM-i in Egypt at the end of August 2026. It is a D-segment plug-in hybrid on GEA Evo, with a 1.5TD engine, a length of about 4.8 m and a 2,845 mm wheelbase, in FWD and AWD versions. The UAE, Mexico and Kazakhstan are next, followed by Europe.

Do not confuse it with the Xingyue L PLUS. They are different sizes and use different powertrains, so a supplier offering "the new Monjaro" should state which car it means. Our current [Geely Monjaro page](/brands/geely/geely-monjaro/) covers the existing petrol car.

## What This Means for Your Sourcing Plan

1. **Separate launch from availability.** A China launch date is not an export date. Only the Fulwin T7 and the Monjaro EM-i have manufacturer-stated export rollouts.
2. **Expect spec drift.** The Fulwin T7 is already reported with different motor ratings in China and Thailand. Ask for the spec sheet that belongs to your market, not the Chinese brochure.
3. **Check the range standard.** Every range figure above is CLTC. CLTC figures are usually higher than WLTP or EPA. Recalculate before you advertise.
4. **Pre-sale and revealed models cannot be ordered yet.** The Battleship 700 and the Xingyue L PLUS can change specification before launch.
5. **Refreshes change parts and software.** New lidar, chips and suspension on the S05 and Arrizo 8 PRO mean different spare parts and different software support. See our [guide to spare parts and warranty](/news/chinese-car-spare-parts-warranty-export-guide/).

For wider context, see the [Geely brand page](/brands/geely/) and the [Changan brand page](/brands/changan/). Changan's Qiyuan (NEVO) Q06 was also in pre-sale in September. We left it out because we could not confirm its details on an official Changan page. We will add it once we can.`,
    faqs: [
      { q: 'Which new Chinese models from summer 2026 have an official export plan?', a: 'Two, as of September 2026. For the Chery Fulwin T7 BEV, Chery executive Li Xueyong described a rollout to Indonesia (August), the EU (September), and the UK, Malaysia and Australia (October). Geely launched the Monjaro EM-i PHEV in Egypt in late August and named the UAE, Mexico, Kazakhstan and Europe as next. For the Galaxy TT, Deepal S05 refresh, Jetour Shanhai L7 PLUS and Zongheng F700, no export version had been announced.' },
      { q: 'Is the Geely Monjaro EM-i the export version of the Xingyue L PLUS?', a: 'Treat them as different cars. The Monjaro EM-i is a 1.5TD plug-in hybrid on the GEA Evo platform, about 4.8 m long with a 2,845 mm wheelbase. The Xingyue L PLUS revealed in China on 5 September 2026 is 4,955 mm long with a 2,900 mm wheelbase and comes as a 2.0T petrol or 2.0T hybrid. Geely has not announced an export version of the Xingyue L PLUS.' },
      { q: 'Can I order the Geely Galaxy Battleship 700 for export now?', a: 'It opened pre-sales in China on 15 September 2026 and has not been formally launched. Geely announced "Galaxy Cruiser 700" as its English name in March 2026, but we found no official export market or date. Wait for the launch specification and an export homologation plan before you commit.' },
      { q: 'What range figures do these new models have, and on which standard?', a: 'All figures here are CLTC. Examples: Fulwin T7 600 km, Deepal S05 520 or 620 km, Galaxy TT 640 or 725 km (650 km for the Ultra), and Zongheng F700 150 km electric-only with about 1,300 km combined. CLTC is usually higher than WLTP or EPA, so recalculate before you advertise range in your market.' },
      { q: 'Is the refreshed Deepal S05 the same car already sold abroad?', a: 'No. The refresh launched in China on 6 August 2026 adds lidar, a new driver-assistance algorithm and FSD + HRS adaptive suspension. The S05 already sold in export markets is the earlier version. Deepal has not said when the refresh will reach export markets, so confirm which generation your supplier is quoting.' },
    ],
    related: ['how-to-choose-jetour-lineup', 'how-to-choose-geely', 'deepal-s05-vs-s07-vs-s09-which-to-import', 'jetour-g700-luxury-off-road-phev-deep-dive'],
  },

  'import-cars-from-china-to-algeria-2026': {
    slug: 'import-cars-from-china-to-algeria-2026',
    category: 'market', categoryLabel: 'Market & Import',
    title: 'Import Cars from China to Algeria (2026): Who May Import What, and on Which Terms',
    seoTitle: 'Import Cars from China to Algeria (2026): Who May Import',
    excerpt: 'Algeria has three separate legal channels for passenger cars in 2026: approved new-vehicle dealers, resident individuals importing used cars under three years old, and returning nationals under the CCR regime. Each has its own buyer, age rule, powertrain rule and tax treatment. Here is what the current texts actually say.',
    expertInsight: 'To import cars from China to Algeria in 2026 you first have to identify the legal channel: new passenger cars for resale may only be imported by an Algerian company holding a Ministry of Industry dealer agrément (Executive Decree 22-383), while resident individuals may import one used car under three years old every three years, for personal use and paid from their own foreign currency (Article 110 of the 2020 Finance Law, Executive Decree 23-74). Diesel passenger cars are excluded from both channels, and electric vehicles get the deepest relief on the used-car route: an 80% reduction of duties and taxes, plus exemption from the annual vignette for electric and hybrid vehicles under the 2026 Finance Law.',
    hero: '/images/vehicles/evautopro-jetour-dashing-appearance-01.webp',
    date: '2026-09-18 09:00:00', readMin: 10,
    body: `Algeria organises vehicle imports around a few tightly defined legal channels. Each one decides who can sign the purchase contract, what age and engine the car may have, and how much of the tax bill applies.

This guide works from the texts themselves: the 2026 Finance Law (Law 25-17, Journal Officiel No. 88 of 31 December 2025), the finance laws that built the used-car regime, and the two executive decrees that govern dealers and individual imports. Where the texts are silent or the market is ahead of them, we say so.

## The Three Legal Channels in 2026

| Channel | Who may import | What | Age rule | Powertrain rule | Legal basis |
| --- | --- | --- | --- | --- | --- |
| Approved dealer (concessionnaire) | Algerian commercial company holding a Ministry of Industry agrément | New vehicles for resale | New: never registered, within 12 months of manufacture, max 100 km | Passenger cars: petrol, electric, hydrogen, petrol hybrids, LPG/CNG. No diesel | Executive Decree 22-383 of 17 Nov 2022 |
| Resident individual | A natural person resident in Algeria, for personal use | Used passenger cars and light utility vehicles | Under 3 years from first registration | Electric, petrol, petrol-electric hybrid. No diesel | Art. 110, 2020 Finance Law (as amended); Executive Decree 23-74 |
| Returning national (CCR) | Algerians registered at a consulate, returning definitively; also diplomats at end of posting | One passenger car, light utility or two-wheeler | New or under 5 years at entry | Electric, petrol, petrol-electric hybrid; passenger cars max 1,800 cm³ | Art. 127 and 134, 2026 Finance Law |

There is no general open-import channel for companies that are not approved dealers. A trading company without an agrément cannot legally bring in new passenger cars for resale.

## Channel 1: Approved Dealers and the Manufacturer Rule

Executive Decree 22-383 reserves the import of new vehicles for resale to commercial companies holding two documents: a dealer agrément issued by the Minister of Industry, and a certificate from the Ministry of Commerce confirming the conditions for import-for-resale activity. The agrément is valid for five years and is renewable.

The decree and its annexed specification (cahier des charges) require showroom, after-sales and storage infrastructure, a network in at least 28 wilayas by the end of the first year, adequate original spare parts, and a manufacturer commitment to supply parts for five years. Passenger cars need ABS, two front airbags, ISOFIX and, above 1,200 cm³, electronic stability control. The warranty is at least 100,000 km within 60 months.

Two clauses matter most to a Chinese supplier:

- **Article 31:** the approved dealer must source from the manufacturer that granted the concession, or one of its affiliates, and may import only the brands and models it is approved for.
- **Article 32:** the invoice for imported new vehicles must be issued by that manufacturer or one of its affiliates.

In plain terms, an Algerian dealer approved for a Chinese brand such as [Chery](/brands/chery/) or [Geely](/brands/geely/) buys from the brand's own export organisation, not from an independent trading exporter. An independent exporter can support that chain with logistics, inspection or parts, but it cannot be the invoicing party for the dealer's new-car imports. Anyone offering to supply an approved Algerian dealer with new cars on a third-party invoice is describing a transaction that does not match the decree.

Customs guidance also lists the documents needed to clear dealer imports: the definitive agrément, an import licence, the specification listing authorised brands and models, the concession contract, and proof of conformity inspection by the Mines service before clearance. That customs page still cites the 2015 dealer decree, which was replaced; confirm the current file with a licensed Algerian customs broker (commissionnaire en douane) before shipment.

**What we could not confirm from a primary source:** how many dealers hold a valid agrément in 2026, which brands are covered, and what import volumes have been authorised for 2026. Media reports describe allocations decided jointly by several ministries; the decree itself does not publish them. Some articles also claim an engine-size ceiling or a mandatory electric-vehicle share for dealer imports. Neither appears in the text of Decree 22-383, so do not assume them until an official text is produced.

![Vehicle inspection before shipment](/images/services/inspection.webp)

## Channel 2: Resident Individuals and Used Cars Under Three Years

Media reports link much of the recent growth in Chinese car arrivals to this channel. Article 110 of the 2020 Finance Law, as amended in 2023, 2024 and 2025, allows resident individuals to clear used passenger cars and light utility vehicles under three years old, **once every three years, for personal use, paid with their own foreign currency**. Executive Decree 23-74 sets the details:

- **Eligible vehicles:** electric, petrol, or petrol-electric hybrid passenger cars with up to nine seats, and light utility vehicles up to 3.5 tonnes (van, small van, pick-up). Diesel is not in the definition.
- **Age:** under three years between the date of first registration and the date of the customs declaration.
- **Condition:** good working order, no major or critical defect, and compliance with safety and environmental rules. If the Mines-approved expert finds the car non-compliant, it must be re-exported at the importer's cost.
- **Documents:** ID and residence certificate, the foreign registration certificate, proof of ownership transfer (invoice or sale contract), a roadworthiness document less than three months old from an authorised body in the country of registration, and the conformity expert's report.
- **Temporary entry:** the car enters on a one-month customs pass that cannot be extended while clearance is completed.

### What changed in 2025

The 2025 Finance Law added a resale lock. Cars cleared under this regime cannot be sold for 36 months after clearance unless the owner repays the tax advantage: 100% if sold within 12 months, 66% between 12 and 24 months, 33% between 24 and 36 months, and nothing after 36 months.

Registration was also disrupted. Media reports say registration of these cars was suspended from October 2024; the Ministry of the Interior then reopened it in two phases, from 12 May 2025 for older files and from 22 June 2025 for cars cleared from 1 January 2025.

### What this means for an exporter

The regime is built for a private person buying one car. A B2B seller has to be careful on three points:

1. **The car must already have been registered.** The decree defines a used vehicle by its date of first registration. How customs treats a never-registered new car bought by an individual is not settled by the texts we reviewed. Get a written answer from a customs broker before quoting one.
2. **The buyer is the individual, paid from his or her own currency.** Showrooms that bundle orders in the names of individuals take on the resale lock and the tax clawback. Confirm the structure with Algerian counsel. The supplier's documents must match the named buyer.
3. **Diesel units are excluded.** A diesel Chinese SUV cannot use this route.

## Channel 3: The CCR Regime for Returning Nationals

From 1 January 2026, Article 127 of the 2026 Finance Law lets Algerians registered at a consulate abroad, on their definitive return, import a vehicle new or under five years old at the date of entry, without paying duties within the regime's value ceiling. Passenger cars must be electric, petrol or petrol-electric hybrid and no larger than 1,800 cm³. Article 134 gives diplomatic and consular staff the same age and engine rule at the end of a posting. This is a personal, one-time entitlement. It is not a commercial channel, but Chinese-built cars that meet the rule are eligible.

## How Electric and Hybrid Vehicles Are Treated

Algeria does favour electrified powertrains, but the benefit depends on the channel:

- **Used cars under three years (individuals):** clearance pays the ordinary duties and taxes with a reduction of **80% for electric vehicles**, **50% for petrol or hybrid cars up to 1,800 cm³**, and **20% above 1,800 cm³** (2023 Finance Law, Article 66, amending Article 110).
- **Annual vignette:** the 2026 Finance Law (Article 50, amending Article 302 of the Code du timbre) exempts electric and/or hybrid vehicles, and CNG vehicles, from the vehicle vignette.
- **Dealers:** electric, hydrogen and petrol-hybrid passenger cars are on the permitted list, but we found no primary text giving dealer imports of EVs a lower duty rate.
- **Buses:** separately, Article 135 of the 2026 Finance Law exempts buses for ten or more people (heading 87.02), built-up or in kit form, from all duties and taxes within a quota of 10,000 units, subject to a Ministry of Industry authorisation, effective from 1 October 2025. Media coverage of the implementing order says it targets transport operators and local authorities, not individuals.

For range-extender (EREV) and diesel-hybrid vehicles, the texts list "hybrid (petrol and electric)"; they do not name range extenders. Confirm the classification of a specific EREV with customs before relying on the hybrid treatment.

## The Tax Lines to Budget

| Line | What the texts say | Confirm before pricing |
| --- | --- | --- |
| Customs duty | Set by the Algerian customs tariff for the exact 8703 sub-heading | Current rate for the tariff line and engine size |
| TIC (internal consumption tax) | Article 25 of the turnover-tax code lists certain 8703 lines | Whether your tariff line is listed, and at what rate |
| VAT | Standard rate 19% (DGI) | Taxable base with the broker |
| New-vehicle tax (Code du timbre) | Dealer-imported vehicles are never exempt. From 1 Jan 2026, when a user imports, it is paid at the tax office after clearance and before registration (2026 Finance Law, Art. 49) | Amount for the vehicle category |
| Conformity inspection | Individual inspection of an imported vehicle: capped at 8,000 DA (2026 Finance Law, Art. 48) | Additional expert or port fees |
| Used-car reduction | 80% / 50% / 20% off duties and taxes by powertrain and engine size | Applies only to the individual under-3-year route |

We do not publish a single "Algeria landed-cost percentage": duty and TIC vary by tariff line and engine size, and several of the rates quoted online are not traceable to a current official text. Use our [import cost calculator](/tools/import-cost-calculator/) to structure the worksheet, then have the broker fill in the Algerian rates for the exact HS code.

## Choosing Models for Algeria

The powertrain rules narrow the catalogue before price does: petrol, electric or petrol hybrid only, no diesel. On the used and CCR routes, 1,800 cm³ is the key threshold, setting the used-car reduction band and the CCR ceiling. Petrol SUVs from [Jetour](/brands/jetour/), [Chery](/brands/chery/) and [Geely](/brands/geely/) fit this profile when the engine size is checked against the exact VIN.

![Vehicles loading for export shipment](/images/services/shipping.webp)

## Before You Sign Anything

1. Name the channel: dealer, resident individual, or CCR. Each needs a different buyer and a different document set.
2. For dealer business, confirm the buyer's agrément covers the brand, and that the invoice will come from the manufacturer or its affiliate.
3. For individual imports, check the first-registration date, powertrain and engine size for each VIN, and confirm the buyer's eligibility (one import every three years).
4. Get the duty, TIC and new-vehicle-tax figures in writing from a licensed Algerian broker for the exact tariff line.
5. Check [how to verify a Chinese exporter](/news/how-to-verify-a-chinese-car-exporter-before-you-pay/) and agree [payment terms](/news/how-to-pay-chinese-car-exporter-tt-lc-guide/) that match the channel.

Send us the model, VIN-level specification and the import channel your buyer will use. We will tell you which of our units fit the Algerian powertrain and age rules and prepare the China-side export and inspection documents. The Algerian importer and its broker remain responsible for the local declaration.

**Official references:** [2026 Finance Law, JO No. 88 of 31 Dec 2025 (Ministry of Finance)](https://www.mf.gov.dz/images/pdf/loidefinance/Loi_de_Finances_2026_FR.pdf) · [2025 Finance Law (Ministry of Finance)](https://www.mf.gov.dz/images/pdf/loidefinance/Loi_de_finance_2025_FR.pdf) · [Executive Decree 22-383 on new-vehicle dealers (Ministry of Industry)](https://www.industrie.gov.dz/wp-content/uploads/documents/pdf/fr/dec22-383fr.pdf) · [Executive Decree 23-74 on used vehicles imported by residents (Customs)](https://www.douane.gov.dz/IMG/pdf/decret_executif_no_23-74_du_29_rajab_1444_correspondant_au_20_fevrier_2023-2.pdf) · [Customs: new vehicles for resale](https://www.douane.gov.dz/spip.php?article130) · [DGI: VAT rates](https://www.mfdgi.gov.dz/fr/professionnels/services-pro/regime-reel/la-taxe-sur-la-valeur-ajoutee).

**Talk to us:** WhatsApp [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%20need%20a%20quote%20for%20vehicles%20to%20Algeria) or email [info@evautopro.com](mailto:info@evautopro.com).`,
    faqs: [
      { q: 'Can a company import new cars from China into Algeria in 2026?', a: 'Only if it is an Algerian commercial company holding a dealer agrément from the Minister of Industry and the Ministry of Commerce certificate for import-for-resale, under Executive Decree 22-383. The dealer must buy from, and be invoiced by, the manufacturer that granted its concession or one of that manufacturer\'s affiliates. There is no open channel for unapproved trading companies.' },
      { q: 'Can individuals in Algeria import used cars from China?', a: 'Yes. A resident individual may import one used passenger car or light utility vehicle under three years old, every three years, for personal use, paid from their own foreign currency (Article 110 of the 2020 Finance Law and Executive Decree 23-74). The car must be electric, petrol or a petrol hybrid, pass a conformity inspection, and since 2025 it cannot be resold for 36 months without repaying part or all of the tax advantage.' },
      { q: 'Are diesel cars allowed into Algeria?', a: 'Not as passenger cars through the main channels. Decree 22-383 limits dealer passenger-car imports to petrol, electric, hydrogen, petrol-hybrid and LPG/CNG vehicles. Decree 23-74 defines eligible used vehicles as electric, petrol or petrol-hybrid, and the 2026 CCR rules use the same list.' },
      { q: 'Do electric cars get tax relief in Algeria?', a: 'On the individual used-car route, electric vehicles clear with an 80% reduction of duties and taxes, compared with 50% for petrol or hybrid cars up to 1,800 cm³ and 20% above that. The 2026 Finance Law also exempts electric and hybrid vehicles from the annual vignette. We found no primary text giving dealer-imported EVs a lower duty rate.' },
      { q: 'What taxes apply to a car imported into Algeria?', a: 'Customs duty by tariff line, the internal consumption tax (TIC) on listed 8703 lines, VAT at the standard 19% rate, the new-vehicle tax under the Code du timbre (from 2026 paid at the tax office after clearance and before registration when a user imports), and the conformity inspection fee. Get the exact duty and TIC rates for your HS code from a licensed Algerian customs broker.' },
    ],
    related: ['how-to-verify-a-chinese-car-exporter-before-you-pay', '2026-china-nev-export-rules-guide', 'how-to-pay-chinese-car-exporter-tt-lc-guide', 'roro-vs-container-shipping-cars-from-china'],
  },

  'import-cars-from-china-to-oman-2026': {
    slug: 'import-cars-from-china-to-oman-2026',
    category: 'market', categoryLabel: 'Market & Import',
    title: 'Import Cars from China to Oman (2026 Guide): Sohar Direct vs Jebel Ali Transit',
    seoTitle: 'Import Cars from China to Oman (2026): Sohar vs Jebel Ali',
    excerpt: 'How dealers and fleet buyers import new Chinese cars into Oman in 2026: the 5% GCC duty, 5% VAT, the BEV exemption and its expiry question, GSO conformity by VIN, and what changes on paper when the cars come through Jebel Ali.',
    expertInsight: 'To import cars from China to Oman in 2026, budget the 5% GCC common external tariff plus 5% Oman import VAT, and decide the route before you book freight: direct to Sohar, or through Jebel Ali under a UAE transit declaration. Duty-paid clearance in Dubai followed by a truck to Oman changes who collects the duty and adds paperwork. The BEV customs, VAT and registration-fee exemption was granted for three years from 1 July 2023, so confirm in writing whether it has been extended before pricing a BEV order.',
    hero: '/images/vehicles/evautopro-deepal-s05-appearance-02.webp',
    date: '2026-09-18 09:00:00', readMin: 9,
    body: `To import cars from China to Oman in 2026, a dealer or fleet buyer needs three things settled before the deposit: the landed-tax budget (the 5% GCC common external tariff plus 5% Oman import VAT), GSO conformity for the exact VINs, and the route. The route question is specific to Oman: a common alternative to sailing direct to Sohar is shipping to Jebel Ali and trucking across the border. Both routes work, but they need different paperwork and one of them can leave you paying duty twice.

## Oman Import Rules at a Glance

| Item | What applies in Oman | Status |
| --- | --- | --- |
| Customs duty | GCC common external tariff, 5% on most foreign goods, collected at the first GCC point of entry | Confirm the 12-digit tariff line with your broker |
| VAT on import | 5% standard rate, collected by the Directorate General of Customs with duty via the Bayan system | Confirmed (Oman Tax Authority guide) |
| Pure electric / hydrogen cars | 100% customs duty exemption, 0% VAT, ROP registration fee waived, from 1 July 2023 for 3 years "subject to extension" | Extension after June 2026 not confirmed, see below |
| PHEV / EREV / hybrid | Not covered by the EV exemption. Standard duty and VAT apply | Confirmed (conditions require a fully electric or hydrogen drive) |
| Steering | Left-hand drive only | ROP Decision 26/94 plus customs guidance |
| Age limit | Used cars only: private vehicles under 7 years, trucks and buses under 10 | New units are not subject to this rule |
| Technical conformity | Must meet the standards in force in Oman. In practice this means GSO motor-vehicle regulations, checked by VIN | Confirm Oman is a target country on the VIN |

## Customs Duty: the GCC Common External Tariff

Oman is a member of the GCC Customs Union. The union charges a common external tariff of 5% on foreign goods, with a list of exempted items and higher rates for a few protected products such as tobacco. Duty is collected **once, at the first GCC point of entry**, and the goods then move within the union.

For passenger cars under HS heading 8703, Omani practice and broker guidance put the rate at 5% of the customs (CIF) value, and PwC's Oman tax summary gives the same standard rate and basis. We could not reach Oman Customs' public tariff lookup, because it sits behind a CAPTCHA. Ask your Omani broker to confirm the full 12-digit line for each model before you sign. Since 2025 the GCC countries have used a unified 12-digit tariff, and EV, PHEV and ICE cars sit on different subheadings.

## VAT: 5%, Collected at the Border

Oman's VAT rate is 5%. The Oman Tax Authority's *VAT Taxpayer Guide (Imports & Exports)* says that import VAT is collected by the Directorate General of Customs together with duty through the Bayan declaration. A VAT-registered importer can apply to the Tax Authority to **defer** import VAT to its VAT return. The application has to be filed a month before the goods arrive, and the Authority may ask for a guarantee.

Most secondary guides say import VAT is calculated on CIF value plus customs duty. We did not find that formula stated in an Oman primary source, so have your broker confirm the base.

One line in the same Tax Authority guide matters for the UAE route: **until every GCC state runs VAT with an electronic tracking system, goods arriving from another GCC state are treated as imports from outside the GCC.** Oman import VAT is therefore due at the Omani border even if the car was already cleared in Dubai.

## The EV Exemption: Check the Expiry Before You Price

In 2023 Oman introduced a 100% customs duty exemption, a 0% VAT rate and a waiver of the ROP registration fee for electric vehicles. It applies from **1 July 2023 for three years, subject to extension**. The published conditions:

- The vehicle must be driven entirely by an electric motor or a hydrogen engine.
- It must be registered in Oman as an electric or zero-emission vehicle.
- It must meet the specifications approved in Oman.

Read literally, the first three-year period ran to the end of June 2026. **We found no published extension as of September 2026.** Until you have the current position in writing from the Tax Authority, Oman Customs or your broker, do not build a BEV quotation on the assumption that duty and VAT are zero.

Plug-in hybrids and range-extender EVs such as the [Deepal S07](/cars/deepal-s07/) EREV or the [Jetour T2](/cars/jetour-t2/) PHEV have a combustion engine, so they fall outside the exemption and pay standard duty and VAT. The [Deepal S05](/cars/deepal-s05/) BEV is the model in our range to which the exemption would apply, if it has been extended.

![Deepal S05 pure-electric SUV, front three-quarter view](/images/vehicles/evautopro-deepal-s05-appearance-01.webp)

## Conformity: GSO, Checked by VIN

Oman Customs requires imported vehicles to "comply with the standard specifications in force in the Sultanate". Oman generally applies GSO standards through the Directorate General for Specifications and Measurements at the Ministry of Commerce, Industry and Investment Promotion. For motor vehicles, the manufacturer submits a GCC conformity certificate to GSO for each vehicle type. GSO's **Mutabiq** platform lets importers and authorities check a VIN's **target country**, the certificate linked to it and any open recalls.

1. Before paying, run the VINs (or ask the exporter for Mutabiq screenshots) and confirm that **Oman** appears as a target country. A car certified only for another GCC market is not automatically cleared for Oman.
2. Know the Oman-specific notes. GSO's model-year 2027 regulation list sets **Euro 4** gasoline emission limits for Oman, while the UAE is at Euro 6b. The UAE also requires its own Emirates conformity certificate for EVs. Do not assume a UAE-spec unit is certified for Oman, or the reverse: check the certificate.
3. For electrified models, GSO's new *Technical Regulation for Electric Vehicles* covers BEV, PHEV and EREV vehicles in categories M and N that go faster than 25 km/h. Its effective date is set by the GSO ministerial committee, and member states then adopt it nationally. Check whether Oman has implemented it before your cars arrive.

## Route 1: Direct to Sohar

Port Sultan Qaboos in Muscat stopped commercial cargo operations in 2014 when it was converted into a cruise and tourism port, and container and RoRo cargo moved to **Sohar**. A "direct to Muscat" booking today will normally discharge at Sohar, followed by a road leg to the capital.

On this route Oman is the first GCC point of entry: one Bayan declaration collects duty and VAT, with no UAE paperwork. The trade-off is sailing frequency. Compare ocean freight, free days, port handling and the road leg to your yard as one delivered cost. Our [RoRo vs container guide](/news/roro-vs-container-shipping-cars-from-china/) explains how to compare the two.

## Route 2: Through Jebel Ali, and What Changes on Paper

Buyers use Jebel Ali when the sailing schedule suits better, when stock is consolidated with UAE orders, or when the cars are bought from a UAE trader. There are two ways to move the cars on to Oman, and the documents differ.

### 2a. UAE transit (duty suspended in the UAE)

The cars stay under customs control in the UAE and move on a **transit declaration**. Under the GCC *Unified Guide for Customs Procedures at First Points of Entry*:

- A customs-acceptable financial, bank or documentary **guarantee** is lodged for the suspended duty and taxes.
- The goods are sealed and move to the exit point, and the exit customs office endorses the declaration.
- The guarantee is released against proof of exit: the transit declaration stamped at the exit office, or a clearance certificate from the destination country confirming entry.
- Refund or release claims generally have to be filed within 90 days of the declaration.

Oman then collects duty and VAT on its own Bayan declaration, just as on the Sohar route. **The paperwork you must keep:** the UAE transit declaration with the exit endorsement, and the Omani import declaration. Without them your UAE agent cannot recover the guarantee.

### 2b. Cleared duty-paid in the UAE, then re-exported

If the cars were cleared for home use in the UAE (for example, bought from a UAE trader's stock), the UAE was the first point of entry and collected the 5% duty. Under the customs-union principle, goods then move to another member state accompanied by a copy of the import declaration, and exit is endorsed at the border. Dubai handles this through its **Makasa** procedure on the export declaration. Oman still collects **import VAT** (see the Tax Authority rule above). **The risk:** if the duty-paid evidence is missing or does not match the VINs, Oman may charge duty again. Also ask for the Dubai Customs **Vehicle Clearance Certificate (VCC)**. It records each car's VIN, specification (GCC or non-GCC) and driver side.

For **registered** (used) vehicles, since 1 July 2025 Oman no longer accepts a UAE "clearance certificate". It requires an **export certificate issued in the vehicle's country of registration**. This does not normally apply to new, unregistered trade stock. If a UAE trader's "new" car has already been registered, however, this rule and the used-car age limits apply.

**How UAE VAT is handled on a UAE-cleared unit** (recovery, or zero-rating on export) is a UAE matter that depends on the trader's VAT position. Settle it with a UAE tax adviser before accepting a duty-paid price.

## Documents for an Oman Shipment

- Commercial invoice and packing list with VINs, model year and powertrain
- Bill of lading (sea) or cargo manifest (land)
- Certificate of origin and China export declaration
- GSO conformity evidence showing Oman as a target country for each VIN
- Omani importer's commercial registration and customs code, and the Bayan declaration
- UAE route only: transit declaration with exit endorsement (2a), or the import declaration, Makasa and VCC (2b)
- Arabic translations if customs asks for them

ROP Decision 110/2026 (August 2026) extends acceptance of certified electronic documents, but customs can still ask for originals.

## Registration with the Royal Oman Police

After clearance, the Royal Oman Police registers the vehicle. For a new vehicle the ROP service lists a sale contract from the dealership, a registration form from the insurer, owner ID (or the commercial register for a company) and valid insurance. Fees are tiered by engine capacity or vehicle type, and commercial vehicles need an inspection first.

![Jetour T2 PHEV exterior, a combustion-backed option outside the Oman EV exemption](/images/vehicles/evautopro-jetour-t2-appearance-02.webp)

## Which Route Fits Which Buyer?

| Buyer situation | Usually compare first | Watch-out |
| --- | --- | --- |
| Full container or RoRo lot for Oman only | Direct to Sohar | Sailing frequency, road leg to Muscat |
| Mixed UAE + Oman order, one sailing | Jebel Ali, then UAE transit (2a) | Guarantee recovery needs the exit endorsement |
| Buying from UAE trader stock | Duty-paid re-export (2b) | Duty-paid proof, VCC, UAE VAT, registration status |
| BEV fleet | Either route | EV exemption status after June 2026 |

For UAE-side specifications and model pages, see [Jetour T2 export to the UAE](/export/jetour-t2-to-uae/) and [Deepal S07 export to the UAE](/export/deepal-s07-to-uae/). For the UAE market itself, see [best Chinese cars for the UAE in 2026](/news/best-chinese-cars-uae-2026/) and [UAE dealers vs direct import](/news/chinese-car-dealers-uae-vs-direct-import-2026/). You can model duty and VAT on your own CIF numbers with the [import cost calculator](/tools/import-cost-calculator/).

## Confirm Before You Pay a Deposit

Three items must be confirmed in writing: the 12-digit tariff line (the VAT base itself is set by VAT Law Art. 34 as customs value plus import duties and charges), whether Oman has extended the BEV exemption, and Mutabiq showing Oman as a target country for every VIN. EV Auto Pro prepares the China-side documents, VIN lists and [pre-shipment inspection](/services/inspection/) photos. Your Omani importer of record and licensed broker remain responsible for the Bayan declaration and the final duty and VAT figures.

**Official references:** [Oman Customs: used vehicle import conditions](https://www.customs.gov.om/en/import-of-used-vehicles-motorcycles-and-classic-vehicles/) · [Oman Tax Authority: VAT Guide, Imports & Exports](https://tms.taxoman.gov.om/portal/documents/20126/1414820/VAT+Taxpayer+Guide+(Imports+&+Exports).pdf/916a98dd-a618-f764-69b6-c8305ce8a8cd?t=1733169615601) · [GSO Mutabiq](https://www.gso.org.sa/cc/) · [GSO Technical Regulation for Electric Vehicles](https://www.gso.org.sa/wp-content/uploads/2025/12/MC-250905-Technical-Regulation-for-Electric-Vehicles-En.pdf) · [ICP: GCC Customs Union](https://icp.gov.ae/en/customs-union-for-gcc/) · [ROP: Register New Vehicle](https://gov.om/en/w/register-new-vehicle).

**Talk to us:** WhatsApp [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%20need%20an%20Oman%20vehicle%20import%20quote%20via%20Sohar%20or%20Jebel%20Ali) or email [info@evautopro.com](mailto:info@evautopro.com).`,
    faqs: [
      { q: 'What is the customs duty on cars imported into Oman from China?', a: 'Oman applies the GCC common external tariff, which is 5% on most foreign goods. Broker guidance and PwC\'s Oman tax summary put passenger cars at 5% of CIF value. Duty is collected once, at the first GCC point of entry. Confirm the exact 12-digit tariff line for each model with your Omani broker, because EV, PHEV and ICE cars are classified separately.' },
      { q: 'Are electric cars exempt from duty and VAT in Oman in 2026?', a: 'From 1 July 2023 Oman exempted fully electric and hydrogen vehicles from customs duty, applied 0% VAT and waived the ROP registration fee, for three years subject to extension. That period ran to the end of June 2026, and we found no published extension as of September 2026. Get the current position in writing before pricing a BEV order. PHEVs and EREVs were never covered.' },
      { q: 'Is it better to ship to Sohar or through Jebel Ali for Oman?', a: 'Direct to Sohar is simplest on paper, with one Omani declaration for duty and VAT. Jebel Ali suits mixed UAE and Oman orders or a better sailing date, but the cars should move to Oman under a UAE transit declaration with a guarantee. If they are cleared duty-paid in the UAE first, you need the import declaration, Makasa proof and VCC, and Oman still collects import VAT.' },
      { q: 'Does Oman accept right-hand-drive or older cars?', a: 'No right-hand-drive vehicles: Oman only accepts left-hand-drive imports (ROP Decision 26/94 and customs guidance). Age limits apply to used vehicles only: private cars must be under 7 years old and trucks and buses under 10. Since 1 July 2025, registered vehicles coming from another GCC country need an export certificate from the country of registration.' },
      { q: 'What conformity proof does Oman need for Chinese cars?', a: 'Vehicles must meet the standards in force in Oman, which in practice are the GSO motor-vehicle regulations. Use GSO\'s Mutabiq VIN check to confirm that Oman is a listed target country and that a conformity certificate is linked. Note that GSO sets Euro 4 gasoline emission limits for Oman, and the UAE\'s EV certificate is a separate national requirement.' },
    ],
    related: ['chinese-car-dealers-uae-vs-direct-import-2026', 'import-cars-from-china-to-saudi-arabia-2026', 'best-chinese-cars-uae-2026', 'roro-vs-container-shipping-cars-from-china'],
  },

  'import-cars-from-china-to-cote-divoire-2026': {
    slug: 'import-cars-from-china-to-cote-divoire-2026', category: 'market', categoryLabel: 'Market & Import',
    title: 'Import Cars from China to Côte d\'Ivoire (2026): Age Limit, Tariff Stack and Clearance Steps',
    seoTitle: 'Import Cars from China to Côte d\'Ivoire (2026 Guide)',
    excerpt: 'Côte d\'Ivoire caps used passenger-car imports at five years, charges 20% duty on built-up cars under the ECOWAS common external tariff, then adds community levies, 18% VAT and a 10% special tax on cars of 13 fiscal horsepower and above. Here is the stack as the Ivorian customs tariff shows it, plus the Cotonou and Lomé question.',
    expertInsight: 'To import cars from China to Côte d\'Ivoire in 2026, start with the age rule: under Decree 2017-792, a used passenger car must be no more than five years from its first registration abroad, so most dealers are better served by new Chinese stock. A new built-up passenger car, petrol, hybrid or battery-electric, carries 20% customs duty in the current Ivorian tariff, plus RS 1%, PCS 0.8%, PCC 0.5%, the 0.2% African Union levy and 18% VAT, with a 10% special tax on cars of 13 fiscal horsepower or more. No electric-vehicle duty relief appears in the March 2026 tariff or the 2026 fiscal annex.',
    hero: '/images/vehicles/evautopro-geely-emgrand-01.webp',
    date: '2026-09-18 09:00:00', readMin: 9,
    body: `Côte d'Ivoire is one of the more predictable West African markets for a Chinese-car dealer, because the rules are written down and the customs tariff is published line by line. Two numbers decide most deals. **Five years** is the maximum age for a used passenger car. **20%** is the customs duty on a built-up passenger car, whatever the powertrain. Everything else is levies and taxes layered on top.

This guide covers the rules for Abidjan, based on the Ivorian customs tariff updated on 27 March 2026, the tax authority's 2025 summary of taxes, and the 2026 fiscal annex. A short section at the end covers Cotonou and Lomé, the two ports many West African dealers also look at.

## The Five-Year Rule for Used Cars

Decree No. 2017-792 of 6 December 2017 limits the age of used vehicles imported into Côte d'Ivoire. It took effect on 1 July 2018. The Ministry of Transport summarised the limits when the decree was adopted:

| Vehicle type (used) | Maximum age at import |
| --- | --- |
| Passenger cars ("tourisme", private vehicles) | 5 years |
| Taxis | 5 years |
| Minibuses, 9 to 34 seats | 7 years |
| Vans up to 5 tonnes | 7 years |
| Buses over 34 seats | 10 years |
| Trucks over 5 tonnes | 10 years |

Age is counted from the date of **first registration abroad** ("première mise en circulation"), not from the model year. A car built in late 2021 and first registered in early 2022 is judged on the 2022 date.

What this means in practice:

- **Most Chinese stock should be sold as new.** A five-year window leaves little room for used-car arbitrage. Because the clock starts at first registration abroad, a "zero-kilometre" unit already registered in China has its age running. Check the first-registration date on the Chinese certificate before you quote.
- **Buy with margin.** A unit that is four years and ten months old at purchase can be over the limit by the time it lands. Allow for sea transit and port time.
- **Commercial vehicles get more room.** Vans and minibuses for transport use have seven years. Trucks and large buses have ten.

Côte d'Ivoire also charges an **environmental tax** under Article 1137 of the General Tax Code (CGI) on used vehicles over five years old. It is 50,000 FCFA per used passenger-transport vehicle aged over five and up to ten years, with separate rates for goods vehicles. Used vehicles under five years are exempt. Passenger cars cannot be imported past five years anyway, so this tax affects the minibus, van and truck categories, not car dealers.

## Which Tariff Applies: ECOWAS, Not the Old UEMOA TEC

Many guides still refer to the "UEMOA TEC". Côte d'Ivoire is a UEMOA member, but its customs now apply the **ECOWAS common external tariff (TEC CEDEAO)**. The Ivorian customs website publishes the ECOWAS tariff and the circulars implementing it. Its concordance note says the old national codes stayed live in the SYDAM World clearance system only until 31 December 2014.

The ECOWAS tariff has five duty bands. The Director of Regulations and Disputes of the Ivorian customs set them out publicly in February 2022: 0%, 5%, 10%, 20% and 35%. The 20% band (category 3) covers final consumer goods, and vehicles are the example he gave.

## The Duty Stack for Passenger Cars (Heading 87.03)

The customs "enriched tariff", updated on 27 March 2026, lists every 10-digit line with its duties. For passenger cars (vehicles carrying fewer than 10 people), the pattern is the same across every powertrain:

| Line | Customs duty (DD) | VAT (TVA) | RS | PCS | PCC | PUA |
| --- | --- | --- | --- | --- | --- | --- |
| New, built-up, petrol or diesel (8703.21 to 8703.33, "autres que pour industrie du montage") | 20% | 18% | 1% | 0.8% | 0.5% | 0.2% |
| New, built-up, hybrid (8703.40 / 8703.50) | 20% | 18% | 1% | 0.8% | 0.5% | 0.2% |
| New, built-up, plug-in hybrid (8703.60 / 8703.70) | 20% | 18% | 1% | 0.8% | 0.5% | 0.2% |
| New, built-up, battery-electric (8703.80.19) | 20% | 18% | 1% | 0.8% | 0.5% | 0.2% |
| New, for the assembly industry (lines ending ...11) | 5% | 18% | 1% | 0.8% | 0.5% | 0.2% |
| Used (lines ending ...20) | 20% | 18% | 1% | 0.8% | 0.5% | 0.2% |

The abbreviations:

- **DD** is the customs duty.
- **RS** is the statistical fee (redevance statistique). The tariff labels the column RST.
- **PCS** is the UEMOA community solidarity levy.
- **PCC** is the ECOWAS community levy.
- **PUA** is the African Union levy.

The 5% lines are only for vehicles imported for local assembly. A dealer importing finished cars pays 20%.

### The special tax on higher-powered cars

Article 418 of the CGI adds a **special tax of 10%** on passenger cars rated at **13 fiscal horsepower or more**. According to the tax authority's 2025 summary, it is charged at import on the customs value **plus all duties and taxes except VAT**. It does not appear as a separate column in the customs tariff, so it is easy to leave out of a quote. It does not depend on powertrain. Ask your broker how the fiscal horsepower of your specific model, including an electric one, is rated before you price a larger SUV.

### A percentage walk-through

This example uses a CIF value of 100 to show how the lines add up, not what a car costs:

1. Customs duty, 20% of CIF: 20
2. RS 1% + PCS 0.8% + PCC 0.5% + PUA 0.2%: 2.5
3. Subtotal before VAT: 122.5
4. VAT at 18%, if charged on customs value plus duties and levies: about 22.1
5. Indicative total: about 144.6, or roughly 45% above CIF

For a car of 13 fiscal horsepower or more, add the 10% special tax on the pre-VAT base. VAT then likely applies to a higher base. **Confirm the exact VAT base with your licensed customs broker before you quote.** The calculation also leaves out the file fee, port handling, the cargo tracking note (BSC) and broker fees. Enter your own CIF in our [import cost calculator](/tools/import-cost-calculator/) and replace its default rates with these.

## Paperwork: What Has to Exist Before the Car Ships

The Ivorian customs guide to sea-freight imports sets out the order of steps. Several of them have to happen **before the goods are ordered or loaded**:

1. **Importer status.** You need a taxpayer account (compte contribuable), an importer code from the Ministry of Commerce, and a GUCE single-window account with both registered.
2. **At order.** Domiciliate the pro-forma invoice with your bank and obtain the **Fiche de Déclaration à l'Importation (FDI)**.
3. **At loading.** The **BSC** (bordereau de suivi des cargaisons, or cargo tracking note) must be issued and validated through the Office Ivoirien des Chargeurs (OIC). Your Chinese exporter will need the FDI details to complete it.
4. **Valuation.** A **Final Classification and Value Report (RFCV)** is issued, and the detailed declaration is lodged on the RFCV value.
5. **Declaration.** In Côte d'Ivoire, **only a licensed customs broker (commissionnaire agréé en douane) can lodge the detailed declaration.**
6. **Control.** SYDAM World sends the declaration to one of several channels: green, scanner, yellow, or red (physical inspection at the quay or on site).

Customs also runs a separate vehicle clearance system, **SYDAM AUTO**. Ask your broker whether your units go through it and what documents it needs. For used vehicles, the first-registration date on the export documents is what the five-year check relies on. Make sure the Chinese registration certificate and deregistration papers are consistent before loading.

## Electric Vehicles: Policy Yes, Import Relief Not Yet

Côte d'Ivoire has an EV policy. Decree No. 2024-326 of 22 May 2024 promotes electric transport and charging infrastructure. The Ministry of Energy has said its implementing orders ("arrêtés d'application") will allow the first approvals once adopted, and it states a goal of 10% electric vehicles in the national fleet by 2030.

That has **not yet reached the import tariff**:

- The March 2026 customs tariff charges a new built-up battery-electric car (8703.80.19) the same 20% duty and 18% VAT as a petrol car.
- The 2026 fiscal annex (Finance Law No. 2025-987 of 19 December 2025) contains no EV-specific import measure.

Do not quote a customer an EV exemption unless your broker can point to the text that grants it for your HS line and your arrival date.

The main EV advantage in Côte d'Ivoire is therefore operating cost, not duty. Plug-in hybrids and range-extender models let buyers avoid depending on public charging, which the government is still building out.

## What Sells Through Abidjan

For a five-year market that favours new stock, compact and mid-size petrol SUVs and sedans are the easiest to place. They also stay under the 13-horsepower threshold more often than large SUVs, but check each model's rating. The [Chery](/brands/chery/), [Geely](/brands/geely/) and [Changan](/brands/changan/) lines cover that segment. For shipping method, compare our [RoRo vs container guide](/news/roro-vs-container-shipping-cars-from-china/). If you are weighing Abidjan against English-speaking West Africa, see our [Ghana](/news/import-chinese-cars-to-ghana/) and [Nigeria](/news/import-cars-from-china-to-nigeria-2026/) guides.

## Benin and Togo: Cotonou and Lomé

Many West African dealers consider Cotonou or Lomé instead of, or as well as, Abidjan. The sourced picture is thinner than for Côte d'Ivoire, so treat this section as a starting point.

**Age limits.**

- **Togo:** the Council of Ministers adopted a decree regulating used-vehicle imports on 10 January 2018. The age limit was not published at the time. Later secondary sources cite a 10-year limit for cars under Decree No. 2018-005, but we have not seen the decree text. Confirm with Togolese customs before buying used stock for Lomé.
- **Benin:** we found no primary text setting an age limit. Secondary sources disagree, giving 7 or 10 years for light vehicles, so **do not assume either figure**. Benin's customs authority has published Circular No. 0079 of 31 January 2022 on clearing new vehicles. Ask the Direction Générale des Douanes of Benin which rule applies to your units.

**Transit role.**

- **Lomé:** Togo's maritime economy minister has said Burkina Faso, Niger and Mali accounted for more than 92% of the port's transit traffic in 2022, with Burkina Faso alone at about 80%.
- **Cotonou:** Niger was historically the port's main transit customer. Its role has been disrupted since the Benin–Niger border at Malanville–Gaya closed in July 2023. Nigeria reopened a detour corridor through Kebbi State in February 2026, but security along the border zone remains a stated concern.
- **Abidjan:** Mali-bound transit through Abidjan rose sharply in 2025, which makes it a competing gateway to the Sahel.

A car cleared for transit is taxed in the destination country, not at the port, so the destination country's age and tax rules decide whether the deal works.

## Confirm Before You Order

Côte d'Ivoire's rates are stable and published, but three points need written confirmation from your customs broker before you price a unit:

- the VAT base
- the fiscal horsepower rating that triggers the 10% special tax
- the first-registration date on any unit that is not brand new

Send us the model, quantity and destination port, and we will build the landed-cost sheet around the rates your broker confirms.`,
    faqs: [
      { q: 'How old can a used car be to import into Côte d\'Ivoire?', a: 'Five years for a passenger car. Decree No. 2017-792 of 6 December 2017, in force since 1 July 2018, counts age from the date of first registration abroad, not the model year. Taxis are also limited to five years, minibuses and vans up to 5 tonnes to seven, and buses over 34 seats and trucks to ten.' },
      { q: 'What is the customs duty on cars imported into Côte d\'Ivoire in 2026?', a: '20% for a built-up passenger car under heading 87.03, whether petrol, diesel, hybrid, plug-in hybrid or battery-electric, new or used, according to the Ivorian customs tariff updated on 27 March 2026. A 5% rate applies only to lines for the local assembly industry. On top come the statistical fee (1%), PCS (0.8%), PCC (0.5%), the African Union levy (0.2%) and 18% VAT.' },
      { q: 'Is there a special tax on large cars in Côte d\'Ivoire?', a: 'Yes. Article 418 of the General Tax Code charges a 10% special tax on passenger cars of 13 fiscal horsepower or more. It is charged at import on the customs value plus all duties and taxes except VAT. It is not a separate column in the customs tariff, so ask your broker to rate the fiscal horsepower of each model before quoting.' },
      { q: 'Does Côte d\'Ivoire exempt electric cars from import duty?', a: 'Not as of 2026. Decree No. 2024-326 of 22 May 2024 promotes electric mobility, and the government targets 10% electric vehicles in the national fleet by 2030. But the March 2026 customs tariff still charges 20% duty and 18% VAT on a new built-up battery-electric car, and the 2026 fiscal annex contains no EV import measure. Do not quote an exemption your broker cannot evidence.' },
      { q: 'Which documents are needed before a car ships to Abidjan?', a: 'The importer needs a taxpayer account, an importer code and a GUCE account. At order, the pro-forma invoice is domiciliated with a bank and the Fiche de Déclaration à l\'Importation (FDI) is obtained. At loading, the BSC cargo tracking note is validated through the Office Ivoirien des Chargeurs. A Final Classification and Value Report (RFCV) is then issued, and only a licensed customs broker can lodge the detailed declaration.' },
    ],
    related: ['import-cars-from-china-to-nigeria-2026', 'import-chinese-cars-to-ghana', 'roro-vs-container-shipping-cars-from-china'],
  },

  'chinese-suv-for-gcc-dealers-2026': {
    slug: 'chinese-suv-for-gcc-dealers-2026',
    category: 'product', categoryLabel: 'Model Comparison',
    title: 'Which Chinese SUVs Should GCC Dealers Stock in 2026? A Segment-by-Segment Guide',
    seoTitle: 'Chinese SUVs for GCC Dealers (2026): What to Stock',
    excerpt: 'A stocking guide for dealers in Saudi Arabia, the UAE, Oman, Qatar, Kuwait and Bahrain: Chinese SUVs judged on heat and AC, powertrain versus charging, GCC-spec availability, official brand presence and size segment.',
    expertInsight: 'For a GCC dealer, the right Chinese SUV to stock is decided less by the spec sheet than by three Gulf-specific filters: a proven petrol, HEV or PHEV/EREV powertrain that does not depend on public charging, a build that can clear Gulf conformity for the exact VIN, and a clear view of whether the brand already has an official distributor in your country. Official networks from Changan, Geely, Haval, Chery, Jetour, Deepal and BYD already operate in Saudi Arabia and/or the UAE, so a parallel importer should either target gaps in those line-ups or compete on availability, and never promise the official warranty.',
    hero: '/images/vehicles/evautopro-jetour-t2-01.webp',
    date: '2026-09-18 09:00:00', readMin: 9,
    body: `Chinese SUVs worth stocking for the GCC in 2026 fall into five segments, and in each one the Gulf changes the ranking: extreme heat punishes weak air-conditioning and battery cooling, public charging is still uneven outside the big cities, every unit has to clear Gulf conformity, and most major Chinese brands already have an official distributor in Saudi Arabia and the UAE. This guide is written for dealers and importers deciding what to put on the lot, not for retail buyers. It covers the whole GCC (Saudi Arabia, UAE, Oman, Qatar, Kuwait, Bahrain) and compares models segment by segment. For a UAE-only overview with tax detail, see our [UAE guide](/news/best-chinese-cars-uae-2026/); for the Saudi SABER process, see [importing cars from China to Saudi Arabia](/news/import-cars-from-china-to-saudi-arabia-2026/).

## The Five Filters a GCC Stocking Decision Should Pass

Before comparing models, score each candidate against five questions. A car that fails one of them is a slow mover however good its China spec looks.

1. **Heat and AC performance.** Ask the supplier which climate package the export build carries, how the cabin is pre-cooled, and, for any car with a traction battery, how that battery is cooled while parked in summer sun. Get the answer in writing for the exact trim; do not assume the China-market car and the Gulf-market car are built the same.
2. **Powertrain fit with charging.** Petrol, HEV, PHEV and EREV all run without a public charger. A pure BEV only suits buyers with reliable home or workplace charging. Our [BEV vs PHEV vs EREV vs hybrid guide](/news/bev-vs-phev-vs-erev-vs-hybrid-which-to-import/) explains the trade-offs in detail.
3. **GCC-spec and conformity.** Saudi Arabia requires conformity to be confirmed before shipping, and SASO runs a separate conformity certificate for electric vehicles faster than 25 km/h. The UAE, Oman, Qatar, Kuwait and Bahrain each have their own registration authority. Confirm the conformity route for the exact model, model year and VIN before paying a deposit.
4. **Brand presence and after-sales.** If the brand already has an official distributor in your country, factory warranty and parts follow that channel, not a parallel-imported unit. That is not a reason to avoid the model, but it changes how you price and what you can promise.
5. **Size segment.** Official Gulf line-ups from Jetour, Haval, Chery and Geely all include three-row and off-road SUVs alongside compact models, so plan a lot that covers more than one segment and test your own local demand before committing volume.

## Segment 1: Compact SUVs (Volume and First-Time Buyers)

This is the entry point for most showrooms: five seats, petrol turbo engines, simple ownership.

- **[Geely Coolray](/cars/geely-coolray/)**: Volvo-shared CMA platform, 1.5T petrol with a 7-speed DCT, 4,330 mm long. Note that Geely UAE lists its current Coolray at 174 hp and 290 Nm, which differs from the China-market figures on our page, so confirm which version a quotation covers. Export pages: [Coolray to UAE](/export/geely-coolray-to-uae/) · [Coolray to Saudi Arabia](/export/geely-coolray-to-saudi-arabia/).
- **[Changan CS55 Plus](/cars/changan-cs55-plus/)**: 188 PS 1.5T with a 7-speed DCT, 4,515 mm long with 1,680 mm of height, a practical upright body. Export pages: [UAE](/export/changan-cs55-plus-to-uae/) · [Saudi Arabia](/export/changan-cs55-plus-to-saudi-arabia/).
- **[Haval Jolion](/brands/haval/jolion/)**: offered as a 1.5T petrol and as a 1.5L HEV (140 kW) with a dedicated hybrid transmission. The HEV is the one to look at for city fleets that want lower fuel use without any charging.
- **[Chery Tiggo 7](/brands/chery/tiggo-7/)**: 1.5T and 1.6T petrol (the 1.6T is 147 kW with a 7-speed DCT) plus a plug-in hybrid. Chery UAE lists hybrid versions of the Tiggo 7, 8 and 9.

**Dealer takeaway:** in this segment every brand above already has an official network in at least one GCC country, so price competition is tight. Compete on availability, trim mix and delivery time, and keep the DCT service question in mind: confirm a local workshop can maintain dual-clutch gearboxes before you commit to fleet volume.

## Segment 2: Mid-Size Five-Seat SUVs

A step up in size and power for buyers who drive long highway distances in heat.

- **[Haval H6](/brands/haval/h6/)**: the most complete powertrain spread in this guide: 1.5T and 2.0T petrol, a 1.5L HEV (179 kW), and PHEV versions. GWM's UAE distributor lists an H6 Hybrid. PHEV battery size varies by market, so specify which pack you are quoting.
- **[Geely Monjaro](/brands/geely/geely-monjaro/)**: 2.0T Volvo-derived Drive-E petrol, 163 kW front-wheel drive with a DCT or 177 kW all-wheel drive with an 8-speed Aisin automatic. A second-generation car has been revealed in China, so confirm the generation on the build sheet. Export pages: [UAE](/export/geely-monjaro-to-uae/) · [Saudi Arabia](/export/geely-monjaro-to-saudi-arabia/).
- **[Changan CS75 Plus](/brands/changan/changan-cs75-plus/)**: the all-new generation from September 2024 is 4,770 mm long on a 2,800 mm wheelbase, with a 141 kW 1.5T or 171 kW 2.0T, both with an 8-speed Aisin automatic. Older-generation stock is still in the channel. Export pages: [UAE](/export/changan-cs75-plus-to-uae/) · [Saudi Arabia](/export/changan-cs75-plus-to-saudi-arabia/).

**Dealer takeaway:** a torque-converter automatic (Monjaro AWD, CS75 Plus) or a hybrid DHT (H6 HEV) is a simpler story for fleet buyers who worry about clutch wear in stop-go traffic and heat. That is a sales argument, not a guarantee; verify with the workshop that will service the car.

## Segment 3: Three-Row Family SUVs

Three-row SUVs serve family buyers who will test every seat and every air vent, so this segment rewards careful trim selection.

- **[Jetour X90 Plus](/cars/jetour-x90-plus/)**: 5-, 6- or 7-seat configurations, 4,858 mm long on a 2,850 mm wheelbase, with a 1.6T (197 PS) or 2.0T (254 PS) and a 7-speed wet DCT. At the time of writing the X90 Plus does not appear on the official Jetour UAE or Jetour KSA model lists, which matters for a parallel importer in two ways: you are not competing with the official showroom, but parts and warranty support must come through your own arrangement. Export pages: [UAE](/export/jetour-x90-plus-to-uae/) · [Saudi Arabia](/export/jetour-x90-plus-to-saudi-arabia/).
- **[Geely Okavango](/brands/geely/geely-okavango/)**: second-generation car, 4,860 mm long, 2+3+2 seating, 2.0T (160 kW) with a 7-speed DCT. Geely's Saudi distributor features the Okavango, and Geely UAE lists it in its current UAE line-up. Export pages: [UAE](/export/geely-okavango-to-uae/) · [Saudi Arabia](/export/geely-okavango-to-saudi-arabia/).
- **[Chery Tiggo 8](/brands/chery/tiggo-8/)** and **[Chery Tiggo 9](/brands/chery/tiggo-9/)**: the Tiggo 8 runs up to a 2.0T (187 kW) and a plug-in hybrid; the larger Tiggo 9 has a 2.0T (195 kW) with an 8-speed automatic, plus a PHEV rated at 1,400 km combined range (CLTC). A second-generation Tiggo 8 arrived in 2025, so confirm which one you are buying.

**Dealer takeaway:** three-row buyers test the third row and the rear air-conditioning. Ask for photos or video of the rear AC vents and controls on the exact trim before ordering.

## Segment 4: Off-Road and Adventure SUVs

Desert and mountain driving is a real use case in the Gulf; GWM's own Saudi launch material for the new H9 features desert and off-road use.

- **[Haval H9](/brands/haval/h9/)**: a body-on-frame SUV with four-wheel drive, a low-range transfer case and diff locks. The second generation offers a 2.0T petrol (180 kW) and a 2.4T diesel; confirm diesel can be registered in your market before promising it. GWM says its Saudi distributor ADMC launched the new H9 in Saudi Arabia in October 2024.
- **[Jetour T2](/cars/jetour-t2/)**: our listed export T2 i-DM is a plug-in hybrid with a 26.7 kWh LFP battery, 165 kW combined, and a 139 km electric range (NEDC). The export spec on our page is front-wheel drive, which matters for serious sand use; ask whether a 4WD version is available for your market. Both T2 and T2 i-DM appear on the official Jetour UAE and KSA sites. Export pages: [UAE](/export/jetour-t2-to-uae/) · [Saudi Arabia](/export/jetour-t2-to-saudi-arabia/).
- **[Jetour G700](/cars/jetour-g700/)**: a full-size four-wheel-drive PHEV flagship with a 34.13 kWh battery and about 100 km of electric range (WLTC, as listed), 230 mm ground clearance and 900 mm wading depth. It is a premium, low-volume stocking decision. Export pages: [UAE](/export/jetour-g700-to-uae/) · [Saudi Arabia](/export/jetour-g700-to-saudi-arabia/).

**Dealer takeaway:** the H9 is the traditional ladder-frame choice. The T2 and G700 bring a plug-in hybrid to the segment, which only pays off if the buyer can charge at home.

## Segment 5: New-Energy SUVs (EREV and BEV)

- **[Deepal S07](/cars/deepal-s07/)**: an EREV with a 31.7 kWh LFP battery, 200 km electric range (CLTC) or 160 km (WLTP), and a petrol generator for longer trips. Al Tayer Motors, the official Deepal dealer in the UAE, lists the S07 and markets Deepal's range-extender models as driving electrically while a small petrol engine recharges the battery. Export pages: [UAE](/export/deepal-s07-to-uae/) · [Saudi Arabia](/export/deepal-s07-to-saudi-arabia/).
- **[BYD Atto 3](/brands/byd/atto-3/)**: a compact BEV with a Blade LFP battery, 430 km (CLTC) / 345 km (WLTP) on the 49.92 kWh pack and 510 km (CLTC) / 420 km (WLTP) on the 60.48 kWh pack. BYD is distributed by Al-Futtaim Electric Mobility in both the UAE and Saudi Arabia. Specify the charging connector (GB/T or CCS2) at order, because it is a factory build option.

**Dealer takeaway:** outside metro buyers with home charging, an EREV like the S07 is easier to place than a BEV. A BEV that competes head-on with an official BYD network needs a clear reason to exist, such as a trim or connector the official channel does not offer.

## Who Already Represents These Brands in the Gulf?

The table lists official distributors we confirmed on the brand's or distributor's own website. It covers Saudi Arabia and the UAE only. **For Oman, Qatar, Kuwait and Bahrain, check each brand's country site before you assume a market is open or closed.**

| Brand | Saudi Arabia | UAE |
| --- | --- | --- |
| Changan | Almajdouie (Changan KSA site) | Not confirmed in this review |
| Geely | Wallan Trading Company | AGMC |
| Haval / GWM | ADMC | Al Naboodah Group (Swaidan Trading) |
| Chery | Not confirmed in this review | AW Rostamani Automotive |
| Jetour | NMS (Jetour KSA site) | Elite Group Holding |
| Deepal | Not confirmed in this review | Al Tayer Motors |
| BYD | Al-Futtaim Electric Mobility | Al-Futtaim Electric Mobility |

What this means for an independent importer:

- **Warranty follows the official channel.** Do not advertise a factory warranty on a parallel unit unless the brand confirms in writing that it will honour it.
- **Spec gaps are your opportunity.** A model, trim or powertrain the official distributor does not sell in your country faces less direct competition.
- **Parts planning is your job.** Budget for a starter parts kit and a workshop that can service the transmission type you are importing.

## A Pre-Order Checklist for GCC Stock

- Exact model, generation, model year and trim on the build sheet
- Factory left-hand drive, with Arabic/English infotainment confirmed
- Climate package and rear-AC details for the exact trim
- Conformity route for the destination country, confirmed VIN by VIN
- For PHEV, EREV and BEV: charging connector, battery warranty terms and the SASO EV certificate route if the car goes to Saudi Arabia
- Official distributor status in your country, and what that means for warranty and parts

Use our [import cost calculator](/tools/import-cost-calculator/) to build a landed-cost worksheet, then confirm duty and fees with a licensed broker in the destination country.

## Get a GCC Stocking Proposal

Tell us your country, city, target segments and monthly volume. We will reply with the models we can supply, the generation and trim details, and the documents your broker and conformity body will need.

**Official references:** [SASO certificates of conformity](https://saso.gov.sa/en/sectors/certificates/compliance_certificate/pages/default.aspx) · [Jetour UAE](https://www.jetouruae.com/en/) · [Jetour KSA](https://www.jetourksa.com/) · [Geely KSA](https://geelyksa.com/news/) · [Geely UAE Coolray](https://www.geely.ae/en/car/coolray) · [Geely UAE line-up](https://www.geely.ae/en/brochure-download) · [Changan KSA](https://changan-ksa.com/) · [HAVAL Saudi Arabia](https://www.haval.com.sa/) · [GWM UAE](https://gwmuae.com/) · [Chery UAE](https://cheryuae.com/) · [Deepal at Al Tayer Motors](https://www.altayermotors.com/deepal/) · [BYD KSA](https://www.byd.sa/en/news/byd-ksa-opening/).

**WhatsApp:** [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%27d%20like%20a%20GCC%20stocking%20proposal%20for%20Chinese%20SUVs.) · **Email:** [info@evautopro.com](mailto:info@evautopro.com)`,
    faqs: [
      { q: 'Which Chinese SUV segments sell best for GCC dealers?', a: 'Plan across segments rather than one model: three-row family SUVs such as the Jetour X90 Plus, Geely Okavango and Chery Tiggo 8/9, and off-road models such as the Haval H9 and Jetour T2. Compact SUVs such as the Geely Coolray and Changan CS55 Plus carry volume with first-time buyers. A balanced lot usually covers at least one compact, one three-row and one off-road model.' },
      { q: 'Should a GCC dealer stock BEVs or hybrids?', a: 'For most GCC buyers, petrol, HEV, PHEV or EREV models are easier to place because they do not depend on public charging. A BEV such as the BYD Atto 3 suits metro buyers with reliable home or workplace charging. An EREV such as the Deepal S07 (200 km CLTC / 160 km WLTP electric range) sits between the two.' },
      { q: 'Can I sell a parallel-imported Chinese SUV with factory warranty in Saudi Arabia or the UAE?', a: 'Do not assume so. Brands such as Changan, Geely, Haval, Jetour, Chery, Deepal and BYD have official distributors in Saudi Arabia and/or the UAE, and warranty normally follows that channel. Get written confirmation from the brand before promising any factory warranty on a parallel unit.' },
      { q: 'What does GCC-spec mean for a Chinese SUV?', a: 'In practice it means a left-hand-drive export build that can pass the destination country\'s conformity and registration process. In Saudi Arabia conformity must be confirmed before shipping, and SASO runs a separate conformity certificate for electric vehicles. Confirm the route for the exact model and VIN rather than relying on a brochure label.' },
      { q: 'Does this guide cover Oman, Qatar, Kuwait and Bahrain distributors?', a: 'The distributor table covers Saudi Arabia and the UAE only, where we confirmed each entry on the brand\'s or distributor\'s own website. For Oman, Qatar, Kuwait and Bahrain, check each brand\'s country website before assuming a market has or lacks an official network.' },
    ],
    related: ['best-chinese-cars-uae-2026', 'import-cars-from-china-to-saudi-arabia-2026', 'bev-vs-phev-vs-erev-vs-hybrid-which-to-import'],
  },

  'import-cars-from-china-to-saudi-arabia-2026': {
    slug: 'import-cars-from-china-to-saudi-arabia-2026',
    category: 'market', categoryLabel: 'Market & Import',
    title: 'Import Cars from China to Saudi Arabia (2026 Guide)',
    excerpt: 'Import cars from China to Saudi Arabia with the correct SABER vehicle certificate, Saudi conformity checks, landed-tax budget, port plan and documents.',
    expertInsight: 'To import cars from China to Saudi Arabia in 2026, conformity must be cleared before shipping: register the vehicle through the SABER vehicle-import service, appoint an accepted inspection body and obtain the shipment certificate. For Gulf heat and uneven charging outside major cities, PHEV or EREV stock is usually easier to place than a pure BEV, but certification must be confirmed VIN by VIN before payment.',
    hero: '/images/vehicles/evautopro-deepal-s07-01.webp',
    date: '2026-07-12 09:00:00', readMin: 10,
    body: `To import cars from China to Saudi Arabia in 2026, confirm Saudi conformity before the vehicle leaves China. The importer applies through the SABER vehicle-import service, selects an accepted inspection body in the shipping country and obtains a vehicle shipment conformity certificate. Customs, VAT, port handling and certification then sit on top of the CIF price; the exact tax classification and certificate cost must be confirmed for the VIN and importer before a purchase contract is finalized.

## What Must Be Checked Before You Buy?

Saudi Arabia does not treat vehicle compliance as a document to solve after arrival. SASO advises importers of new and used vehicles to verify compliance **before shipping**. The practical sequence is:

1. Confirm that the exact model, model year and specification can meet Saudi technical and energy-efficiency requirements.
2. Register the vehicle-import request through the SABER vehicle service.
3. Upload the vehicle and shipment information, pay the platform and assessment charges shown for the application, and select an SASO-accepted inspection body in China.
4. Complete the required document review and physical inspection.
5. Obtain the shipment conformity certificate before loading.
6. Submit the customs declaration and supporting documents through the Saudi clearance process.

SASO also provides a separate electric-vehicle conformity certificate for imported EVs exceeding 25 km/h. A generic GCC specification claim is not a substitute for checking the exact Saudi requirement. Ask the exporter to identify the conformity route for the actual VINs, not merely send a brochure labelled “GCC spec.”

**Certification cost:** there is no responsible single flat number to quote. The payable amount depends on the vehicle category, assessment body, inspection location, shipment size and whether additional testing is needed. Obtain a written SABER/inspection quotation before signing the proforma invoice.

![A vehicle undergoing a pre-shipment quality inspection](/images/services/inspection.webp)

## Which Vehicles Are Not Safe to Ship First and Fix Later?

ZATCA's current vehicle-import controls are clear about several risk categories. Light vehicles generally must be within the permitted five-model-year window. The vehicle must satisfy the energy-efficiency requirement, its VIN must be intact, and stolen, flooded, burned, overturned, structurally damaged, former police/taxi and armored vehicles are restricted or prohibited. Saudi rules also prohibit vehicles whose steering has been converted from right to left.

For a Chinese exporter this means the commercial invoice, VIN list and model-year declaration must match the inspected units. A low FOB price is irrelevant if the vehicle cannot obtain the Saudi shipment certificate or energy-efficiency notice.

## What Taxes and Charges Should an Importer Budget?

The safest budget is a landed-cost worksheet rather than a single percentage copied from an old guide.

| Cost line | Basis | What to confirm before payment |
| --- | --- | --- |
| Vehicle price | FOB or CIF contract value | Exact trim, VIN and Incoterm |
| Customs duty | Saudi tariff classification and customs value | Current ZATCA rate for the HS code |
| VAT | Applied under Saudi VAT rules | Current rate and taxable base with broker |
| SABER/SASO compliance | Application, assessment and inspection | Written quote for the shipment |
| Freight and insurance | China port to Jeddah or Dammam | Sailing, RoRo/container and coverage |
| Port and clearance | Terminal, broker, storage and delivery | Free days and demurrage exposure |

Saudi Arabia's standard VAT rate is 15%, but duty treatment and the VAT base must be confirmed with ZATCA or a licensed Saudi customs broker for the specific shipment. Do not use an informal landed-price calculator as the final customs quotation.

## Dammam or Jeddah: Which Port Fits the Buyer?

**King Abdulaziz Port in Dammam** is the natural gateway for Riyadh, the Eastern Province and buyers distributing toward other Gulf markets. It reduces inland distance for Dammam, Khobar and many Riyadh-bound loads.

**Jeddah Islamic Port** fits western Saudi demand, including Jeddah, Makkah and Madinah, and may offer the better sailing depending on the China origin port. The cheapest ocean quote is not automatically the cheapest delivered route: compare ocean freight, sailing frequency, terminal charges and final trucking together.

| Buyer destination | Usually compare first | Decision factor |
| --- | --- | --- |
| Riyadh / Eastern Province | Dammam | Shorter inland leg and Gulf-side access |
| Jeddah / western region | Jeddah Islamic Port | Shorter final delivery |
| Mixed national dealer stock | Both ports | Sailing schedule plus total delivered cost |

![Passenger vehicles boarding a RoRo vessel at a commercial port](/images/services/shipping.webp)

## Which Powertrain Fits Saudi Heat and Driving Patterns?

Saudi buyers should separate two questions: can the vehicle be certified, and will the powertrain suit the customer's daily use? Extreme heat raises battery-cooling loads, while public charging is strongest in major cities and less predictable on long intercity routes.

The [Deepal S07](/cars/deepal-s07/) is an EREV: the wheels retain electric-drive characteristics while a gasoline range extender removes dependence on public charging. The [Deepal S09](/cars/deepal-s09/) applies the same logic to a larger six-seat flagship. The [Jetour T2](/cars/jetour-t2/) is a seven-seat PHEV aimed at buyers wanting four-wheel-drive utility and both charging and fuel flexibility.

![Deepal S07 exterior photographed from the front three-quarter angle](/images/vehicles/evautopro-deepal-s07-appearance-01.webp)

![Deepal S09 cockpit and front cabin](/images/vehicles/evautopro-deepal-s09-console-01.webp)

| Buyer use | Better starting point | Not ideal when |
| --- | --- | --- |
| Urban commuting with home charging | BEV or PHEV | Building has no reliable charger |
| Riyadh/Jeddah plus long intercity trips | EREV or PHEV | Buyer wants the lowest mechanical complexity |
| Large family / premium fleet | Deepal S09 EREV | Six-seat size and price exceed the segment |
| Adventure and mixed-road use | Jetour T2 PHEV | Buyer wants a compact city SUV |

![Jetour T2 exterior showing its upright SUV body](/images/vehicles/evautopro-jetour-t2-appearance-02.webp)

**Best for:** Saudi dealers and fleet buyers who can confirm certification before deposit, order left-hand-drive units and maintain a local clearance and after-sales plan.

**Not ideal for:** a buyer trying to ship an unverified domestic-market trim first and arrange compliance after arrival. It is also not ideal to recommend a pure BEV solely because its China price is attractive when the end user lacks dependable home or workplace charging.

## What Documents Are Normally Needed?

Prepare the document set before loading, then have the Saudi broker confirm whether the importer or vehicle category requires anything additional:

- Commercial Invoice and Packing List with VINs
- Bill of Lading and insurance certificate where applicable
- Certificate of Origin
- China export declaration
- SABER vehicle shipment conformity certificate
- Vehicle technical data and energy-efficiency evidence
- GCC/Saudi conformity evidence required for the model
- Importer's Saudi commercial and customs records

The VIN, model year, trim and powertrain description must be consistent across the invoice, conformity application and shipping documents. A mismatch can delay clearance even when the physical car is acceptable.

## A Practical Import Timeline

Start with compliance, not freight. Model verification and the SABER/inspection process happen before loading; production or stock preparation, PDI and export documents follow. Ocean transit and Saudi customs timing then depend on the sailing, port and document accuracy. Build contingency into the sales promise instead of advertising a fixed delivery date before the certificate is issued.

EV Auto Pro can prepare China-side export documents, VIN-level inspection photos and a shipment proposal for Dammam or Jeddah. The Saudi importer or its licensed broker remains responsible for final local declarations and should verify current charges directly with ZATCA.

## Confirm the Saudi Route Before Paying a Deposit

Send the target model, quantity, destination city and preferred port. We will return a China-side vehicle quotation, available specification and document checklist so your Saudi conformity body and broker can validate the route before the cars ship.

**Official references:** [SASO Certificates of Conformity](https://saso.gov.sa/en/sectors/certificates/compliance_certificate/pages/default.aspx) · [SASO vehicle import service announcement](https://saso.gov.sa/ar/mediacenter/news/Pages/saso-news-1473.aspx) · [ZATCA Vehicle Import Controls](https://zatca.gov.sa/en/RulesRegulations/Taxes/Pages/customs-individual/import-vehicles.aspx).

**Talk to us:** WhatsApp [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%20need%20a%20Saudi%20Arabia%20vehicle%20import%20quote%20with%20SABER%20requirements) or email [info@evautopro.com](mailto:info@evautopro.com).`,
    faqs: [
      { q: 'Do cars imported into Saudi Arabia need SABER certification?', a: 'The importer should use the SABER vehicle-import service before shipping, select an accepted inspection body and obtain the vehicle shipment conformity certificate. Electric vehicles also fall under SASO electric-vehicle conformity requirements. Confirm the route for the exact model and VIN before loading.' },
      { q: 'How much does Saudi vehicle conformity certification cost?', a: 'There is no dependable universal flat fee. Cost varies by vehicle category, assessment body, inspection location, shipment size and any additional testing. Request the live amount shown by SABER and a written inspection-body quotation before signing the vehicle order.' },
      { q: 'Should Chinese cars ship to Dammam or Jeddah?', a: 'Dammam usually fits the Eastern Province and many Riyadh-bound shipments; Jeddah fits western Saudi destinations. Compare the complete delivered cost, sailing schedule, terminal charges and inland trucking rather than ocean freight alone.' },
      { q: 'Are right-hand-drive cars allowed for Saudi registration?', a: 'Saudi Arabia is a left-hand-drive market, and ZATCA prohibits importing vehicles whose steering has been converted from right to left. Order a factory left-hand-drive specification and confirm Saudi conformity before shipment.' },
      { q: 'Which Chinese powertrain is practical for Saudi Arabia?', a: 'BEVs can suit buyers with dependable home or workplace charging in major cities. For long intercity driving and uneven charging access, EREV or PHEV models such as Deepal S07/S09 or Jetour T2 provide fuel backup, subject to VIN-level Saudi certification.' },
    ],
    related: ['jetour-x90-plus-import-guide-2026', 'chinese-car-dealers-uae-vs-direct-import-2026', 'how-to-verify-a-chinese-car-exporter-before-you-pay'],
  },

  '2026-china-nev-export-rules-guide': {
    expertInsight: 'In our experience the authorized-exporter certificate scan is the easy part to produce; the number that actually matters is the MOFCOM registration you can independently confirm through a Chinese embassy or consulate, since a grey-market reseller can still print a convincing-looking document. Watch the ten-unit line as well, because the mandatory third-party inspection and battery health certification only trigger at orders of ten units or more, so a dealer placing a small trial batch can quietly forfeit the exact quality control these 2026 rules were built to guarantee. We tell buyers to demand the 360-degree photo and video report and the pre-approved factory batch for their destination certification, whether EAC, GCC or INMETRO, regardless of order size, and to treat that destination pre-approval as the real driver of faster customs clearance rather than the brand name on the car.',
    slug: '2026-china-nev-export-rules-guide',
    category: 'industry',
    categoryLabel: 'Industry & Policy',
    title: "China's New NEV Export Policy 2026: A Complete Guide by EV Auto Pro",
    excerpt: "Starting 2026, China's auto export sector pivots to quality with stricter standards for sustainable growth.",
    hero: '/images/faq-logistics.webp',
    date: '2026-05-15',
    readMin: 8,
    body: `## Why Did China Update Its NEV Export Policy?

In 2026, China's Ministry of Commerce (MOFCOM) jointly with NDRC and Ministry of Industry, introduced the "Quality Export Initiative" — a structural shift from quantity-first to quality-first auto export policy. The goal: ensure China's growing global auto market share is built on reliable products and trusted dealer relationships.

## Key Policy Changes for 2026

**1. Authorized Exporter Registration (Mandatory)**
- All entities exporting passenger vehicles must hold MOFCOM-issued authorized exporter status
- Grey-market resellers no longer permitted
- Trace each unit back to OEM-authorized dealer channel

**2. Enhanced Pre-Shipment Quality Standards**
- Mandatory third-party inspection for orders ≥10 units
- Standardized 360° photo + video QC report
- Battery health certification for BEV/PHEV/EREV

**3. Destination Country Compliance Pre-Approval**
- Exporters must verify destination certification (EAC / GCC / INMETRO / etc) before shipment
- MOFCOM maintains list of pre-approved factory batches for each market

**4. After-Sales Network Requirement**
- Exporters must demonstrate after-sales / parts supply capability in target market
- Or designate authorized partner network

## What This Means for International Dealers

For dealers importing Chinese vehicles, 2026 brings stronger guarantees:

- **No more grey market surprises** — every vehicle traceable to factory
- **Higher quality consistency** — mandatory 360° inspection
- **Faster customs clearance** — pre-approved destination compliance
- **Better after-sales** — required parts/warranty network

## How EV Auto Pro Complies

We supply vehicles across our active export catalog — [Jetour, Changan NEVO, Volkswagen and more](/cars/) — with pre-shipment photo/video inspection on every order and full export documentation. Before ordering, ask us to walk you through the export licensing and destination-market certifications (EAC / GCC / INMETRO) that apply to your specific model and route — don't take any general claim on any supplier's page, including this one, as a substitute for seeing the actual documents.

## What's Next: 2027 Outlook

China's auto industry is expected to export 6+ million vehicles in 2026, up from 4.9M in 2025. The Quality Export Initiative aims to maintain growth while building global brand reputation. For dealers, this means:

- Larger model availability (60+ Chinese brands actively exporting)
- More EV / PHEV / EREV options
- Stronger warranty + parts support globally
- Better financing terms (more banks accepting L/C for Chinese exports)

## What China's 2026 NEV Export Policy Means for Dealers

The 2026 policy update strengthens China auto export's foundation. International dealers benefit from clearer rules, better quality control, and longer-term partnerships with authorized exporters.

If you're entering Chinese vehicle import — now is the time. Contact EV Auto Pro for compliant authorized supply.

Want specs, FOB pricing and a direct quote? See the [Jetour T2 i-DM](/cars/jetour-t2/) product page in our export catalogue.`,
    faqs: [
      { q: 'Does the new policy apply to used cars too?', a: 'The 2026 Quality Export Initiative primarily targets new vehicles. Used car export rules are evolving separately. EV Auto Pro focuses on new vehicles, with certified used coming Q3 2026.' },
      { q: 'How do I verify an exporter is MOFCOM-authorized?', a: 'Ask for the MOFCOM authorized exporter certificate scan. Real authorization includes registration number you can verify via Chinese embassy/consulate in your country.' },
      { q: 'Does this affect prices?', a: 'Slightly higher in short-term due to compliance costs. But long-term lower total cost — fewer customs delays, fewer warranty disputes, fewer grey-market quality issues.' },
    ],
    related: ['changan-uni-t-vs-jetour-t2-comparison', 'top-7-chinese-suv-for-russia-2026'],
  },

  'changan-uni-t-vs-jetour-t2-comparison': {
    expertInsight: 'In our experience the per-unit margin gap everyone fixates on — $14,000-21,000 on the T2 versus $7,500-12,500 on the UNI-T — is the wrong number to optimize first. What actually decides a first Russia order is working capital and turnover: a T2 ties up roughly $33,800 landed per unit and moves slower, while a UNI-T locks up about $22,500 and clears faster off a deeper 45-unit stock, so a cash-constrained dealer recovers and reorders sooner even at the thinner margin. We usually tell newer importers to prove the channel on UNI-T volume, then layer in T2 units once the cash cycle is established — which is exactly why we load both in one mixed container.',
    slug: 'changan-uni-t-vs-jetour-t2-comparison',
    category: 'product',
    categoryLabel: 'Model Comparison',
    title: 'Changan UNI-T vs Jetour T2: Which Coupé SUV for Export?',
    excerpt: 'Both models target the global compact-mid SUV segment but with distinct positioning. Detailed export buyer comparison.',
    hero: '/images/vehicles/evautopro-jetour-t2-01.webp',
    date: '2026-05-12',
    readMin: 6,
    body: `## Quick Verdict

**Changan UNI-T** is for buyers wanting sport-styled coupé SUV at the lowest entry price ($13,800 FOB). Best for young urban demographics in Russia, Central Asia, Middle East.

**Jetour T2** is for buyers wanting 7-seater adventure SUV with PHEV technology at $22,500 FOB. Best for family-oriented buyers in Central Asia, Russia interior, Gulf.

## Side-by-Side Comparison

| Spec | Changan UNI-T | Jetour T2 |
|------|--------------|-----------|
| Body Type | Sport Coupé SUV | 7-Seater Adventure SUV |
| Fuel | 1.5T ICE + 7-DCT | PHEV (3.0L + 34.5 kWh) |
| Seats | 5 | 7 (2+3+2) |
| Drive | FWD | 4WD |
| 0-100 km/h | 7.5s | 6.5s |
| Top Speed | 205 km/h | 200 km/h |
| Length | 4515 mm | 4785 mm |
| Wheelbase | 2710 mm | 2800 mm |
| FOB Shanghai | $13,800 | $22,500 |
| In Stock | 45 units | 30 units |

## Best Markets

**UNI-T** wins in:
- Russia (sport coupé style appeals to younger Russian buyers)
- UAE / Saudi (urban driving, value-priced)
- Central Asia (entry sport SUV segment growing)

**T2** wins in:
- Uzbekistan (7-seater family vehicle dominant)
- Kazakhstan (adventure styling + PHEV technology)
- Saudi Arabia (large family fleet, off-road capable)
- Gulf premium buyers seeking alternative to Toyota Land Cruiser

## Powertrain Deep Dive

UNI-T uses Changan's mature 1.5T turbo engine + 7-speed DCT. Proven reliability. Standard fuel-efficient cruiser. No EV concerns for limited-charging markets.

T2 uses Jetour's most advanced PHEV system — 137 km WLTP pure electric range + 1000+ km combined range via gas extender. Plug-in benefits without range anxiety. 4WD electric all-wheel drive standard.

## Pricing Math for Russia Dealer

**UNI-T**: FOB $13,800, then CIF St. Petersburg $17,200, then Russian customs (12% + 12% VAT) + EAC ~$2,800, then Total landed ~$22,500, then Russian retail $30K-35K, then Dealer margin $7,500-12,500.

**T2**: FOB $22,500, then CIF SPB $26,300, then Customs + VAT + EAC ~$4,500, then Total landed ~$33,800, then Russian retail $48K-55K, then Dealer margin $14,000-21,000.

T2 has higher absolute margin per unit. UNI-T has higher volume + faster turnover.

## Changan UNI-T or Jetour T2: Which Should You Import?

There's no winner — both fill different demand segments. For first-time importers, UNI-T's lower entry price + larger stock + faster turnover make it easier to start. For established dealers seeking premium segment + higher unit margin, T2's 7-seater PHEV positioning is strong.

## Contact for Quote

We supply both Changan and Jetour models from our active export catalog. We can supply mixed orders (UNI-T + T2 in same container) for dealers wanting both segments.

Want specs, FOB pricing and a direct quote? See the [Changan UNI-T](/cars/changan-uni-t/) and [Jetour T2](/cars/jetour-t2/) product pages in our export catalogue.`,
    faqs: [
      { q: 'Which has better resale value in target markets?', a: 'Both hold value reasonably for Chinese brands. UNI-T resells faster due to higher volume in market. T2 resells at higher absolute price due to PHEV uniqueness.' },
      { q: 'Right-hand drive available?', a: 'UNI-T: factory RHD available, MOQ 20 units. T2: factory RHD development for 2026 Q4. Contact us for current RHD availability.' },
      { q: 'Can I order both models in one container?', a: 'Yes. Mixed-model 40HC container holds 2-3 UNI-T or 1-2 T2 depending on packaging. We coordinate optimal loading.' },
    ],
    related: ['top-7-chinese-suv-for-russia-2026', 'how-to-choose-jetour-lineup'],
  },

  'top-7-chinese-suv-for-russia-2026': {
    expertInsight: 'In our experience the model a new Russian dealer picks matters less than the route and the cold-weather spec behind it. The Khorgos block train runs 30% cheaper than RoRo and clears EAC in advance, so it usually moves landed cost more than chasing the small FOB spread between two similar ICE SUVs like the UNI-T and CS55 Plus. For anything electrified this far north the real deciding factor is range retention, not headline EV range, which is exactly why the EREV path pairs 200 km of urban electric with a 1000 km gas-assisted highway extender rather than leaning on the battery alone. If you can only stock one line first, we would weigh the CS55 Plus for its highest stock and fastest replenishment, because turnover in Russia is set by parts availability, not by the cheapest sticker.',
    slug: 'top-7-chinese-suv-for-russia-2026',
    category: 'market',
    categoryLabel: 'Market & Import',
    title: 'Top 6 Chinese SUVs for Russia in 2026',
    excerpt: 'Six models from EV Auto Pro\'s active export catalog, compared on real specs and pricing. Ideal for Russian dealer inventory 2026.',
    hero: '/images/vehicles/evautopro-geely-atlas-01.webp',
    date: '2026-05-10',
    readMin: 10,
    body: `## Why Russia Loves Chinese SUVs in 2026

Russian car market shifted dramatically post-2022. Western brands largely exited; Chinese brands filled the gap. By 2025, Chinese SUVs hold 55%+ market share. For 2026, the segment continues to grow with EREV and PHEV variants joining traditional ICE.

We focus on **SUVs suitable for Russian conditions**: cold-weather tested, all-wheel drive capable, robust suspension, parts availability. Every model below is in our active export catalog — [see full specs and current pricing](/cars/) before ordering.

## 1. Changan UNI-T (Sport Coupé)

FOB $13,800-17,200 · 5-seater · ICE · FWD · 188 PS

Best for: Urban Moscow / St. Petersburg dealers seeking sport coupé entry price. [Full specs](/cars/changan-uni-t/).

## 2. Changan CS55 Plus

FOB $14,500-17,900 · 5-seater · ICE · FWD · 188 PS

Best for: All-around family SUV and Changan's global best-seller — highest stock and fastest replenishment of any model in this list. [Full specs](/cars/changan-cs55-plus/).

## 3. Geely Atlas (博越 PRO)

FOB $17,800-22,500 · 5-seater · ICE · FWD · 218 PS

Best for: Mid-SUV segment. Volvo CMA platform = European safety standards. Premium positioning for Russian middle-class buyers. [Full specs](/cars/geely-atlas/).

## 4. Deepal S07 EREV

FOB $24,800-32,500 · 5-seater · EREV · RWD · 252 PS

Best for: Premium EREV segment. Solves cold-weather charging anxiety with gas extender. 200 km pure electric urban + 1000 km gas-assisted highway. [Full specs](/cars/deepal-s07/).

## 5. Jetour T2 PHEV

FOB $22,500 · 7-seater · PHEV · 4WD · 462 PS

Best for: Family 7-seater + PHEV technology + 4WD adventure capability. Strong in Russian interior + Siberian dealers. [Full specs](/cars/jetour-t2/).

## 6. Deepal S09 EREV

FOB $36,500-45,800 · 6-seater · EREV · 4WD · 462 PS

Best for: Premium flagship 6-seater EREV. Competes with Li Auto L9 / BMW X7 PHEV. Moscow VIP / executive segment. [Full specs](/cars/deepal-s09/).

## Cold-Weather Configuration (Critical for Russia)

All 6 models support cold-weather config:
- Battery thermal management to -30°C (BEV/PHEV/EREV)
- Engine block heater (ICE/PHEV)
- Cold-cranking battery upgrade
- Snow tires available (optional)
- Heated steering wheel + seats
- Russian-language infotainment pre-load

## Best Logistics Routes to Russia

**Block Train via Khorgos** (18-22 days): Best for Moscow / Yekaterinburg / Novosibirsk. EAC pre-clearance possible. 30% cheaper than RoRo.

**RoRo to St. Petersburg** (30-45 days): Lowest per-unit cost for ≥10 units. Direct sea via Suez.

**RoRo to Vladivostok** (12-15 days): Far East Russia. Winter ice may delay Dec-Mar.

## Final Recommendation

For new Russian dealers: start with a **CS55 Plus + UNI-T mix** (from $14,500 + $13,800 FOB). High volume, fast turnover, proven global sales record.

For established premium dealers: add **Geely Atlas / Deepal S07** for the $20-30K segment.

For VIP/executive: **Deepal S09 EREV** (from $36,500) — a 6-seat flagship EREV positioned against premium PHEV SUVs at a lower price point.

## Contact for Russia Quote

We handle EAC certification and can quote all six models above from our active export catalog. Contact us via WhatsApp for current stock, lead times and a formal quote.`,
    faqs: [
      { q: 'Best Chinese SUV for Russian rural / Siberia?', a: 'Jetour T2 PHEV — 4WD + PHEV (engine works in extreme cold when EV alone has range loss). Deepal S07 EREV — gas extender solves remote area charging.' },
      { q: 'Cheapest reliable Chinese SUV for Russia?', a: 'Changan CS55 Plus ($14,500 FOB). Best-seller globally + Russia, strongest parts availability.' },
      { q: 'Premium Chinese SUV for Moscow?', a: 'Deepal S09 EREV ($36,500). Competes with German premium. Triple Snapdragon 8295 screens + Meridian audio + air suspension.' },
    ],
    related: ['jetour-x90-plus-import-guide-2026', 'changan-uni-t-vs-jetour-t2-comparison', '2026-china-nev-export-rules-guide'],
  },



  'geely-coolray-export-deep-dive': {
    expertInsight: 'In our experience the real deciding factor on a first Coolray order is not the $15,200 FOB but whether the build already matches your market homologation, because each destination certifies differently — GCC and ESMA in the UAE, EAC in Kazakhstan, INMETRO in Brazil — and Brazil additionally requires the E25 flex-fuel engine, so a unit specced for one market can be stuck at customs in another. The buyers who get burned are the ones who lock price before confirming certification and fuel spec. On right-hand-drive, note that the MOQ of 20 units and 45 to 60 day lead leaves no room for a cheap test order, so treat RHD as a market commitment rather than a trial.',
    slug: 'geely-coolray-export-deep-dive', category: 'market', categoryLabel: 'Market & Import',
    title: 'Geely Coolray Export Deep Dive: UAE, KZ, BR Markets',
    excerpt: 'Complete buyer guide for Geely Coolray RHD and LHD variants across UAE, Kazakhstan, and Brazil markets.',
    hero: '/images/vehicles/evautopro-geely-coolray-01.webp', date: '2026-05-08', readMin: 7,
    body: `## Geely Coolray Overview

Geely Coolray (also known as Binyue 缤越 domestically) is built on the CMA platform jointly developed with Volvo Cars. 1.5T turbo + 7-speed DCT. FOB Shanghai $15,200.

## UAE Market Fit

Top-3 Chinese compact SUV in UAE 2025. GCC + ESMA certified. Hot-climate cooling upgrade standard for export.

## Kazakhstan Market

Khorgos rail freight makes Coolray competitive against Hyundai Tucson / Toyota RAV4 at lower price. EAC certified.

## Brazil Market

INMETRO certified. Ethanol-compatible engine (E25 flex-fuel) required. We coordinate Brazilian customs broker for INMETRO clearance.

## Right-Hand Drive (RHD)

Factory RHD available for UK, SA, Pakistan, Indonesia markets. MOQ 20 units, 45-60 day lead.

## Pricing

FOB Shanghai $15,200 (LHD). RHD +$800. CIF varies by destination.

Want specs, FOB pricing and a direct quote? See the [Geely Coolray](/cars/geely-coolray/) product page in our export catalogue.`,
    faqs: [
      { q: 'Coolray vs Binyue?', a: 'Same vehicle. Coolray is export name, Binyue (缤越) is China domestic name.' },
      { q: 'CMA platform meaning?', a: 'Shared with Volvo XC40. European safety standards at China prices.' },
    ], related: ['top-7-chinese-suv-for-russia-2026'],
  },

  'how-to-choose-geely': {
    slug: 'how-to-choose-geely', category: 'product', categoryLabel: 'Model Comparison',
    title: 'How to Choose a Geely for Export: Coolray, Monjaro, Okavango and the Badge Trap',
    seoTitle: 'Geely Export Guide: Coolray vs Monjaro vs Okavango',
    excerpt: 'Geely is the most-searched Chinese brand in Russia, but the Coolray is sold there as the Belgee X50. Which model to stock, why the T5 beats the T4, and the rebadge names your buyers actually search.',
    expertInsight: 'Geely is the second-largest Chinese exporter into Africa and the CIS and the most-searched Chinese brand in Russia, but the badge changes by market: the Coolray is the Belgee X50 in Russia, which was the country\'s fourth best-selling model in 2025 at 38,304 units. Stock the Coolray first, then the Monjaro T5 as the halo car - take the T5 over the T4 for its 177 kW, all-wheel drive and 8-speed Aisin torque-converter automatic rather than a dual-clutch. Note the Okavango offers no torque-converter option at all, both engines run a seven-speed DCT, so plan for dual-clutch servicing in the destination market.',
    hero: '/images/vehicles/evautopro-geely-coolray-01.webp', date: '2026-09-11', readMin: 9,
    body: `Geely is the second-largest Chinese exporter into the markets this site serves, and in Russia it is the **most-searched Chinese car brand outright**. In June 2026 Geely Holding shipped 15,352 units to Africa and 23,518 to the CIS. Its export target for the year is 920,000 vehicles.

The catch for a dealer is that Geely's lineup spans a naturally aspirated sedan at one end and a Volvo-engined flagship at the other, and the badge changes from country to country. Here is how we sort it.

## The Rebadge Problem, First

Before anything else: **the car your customers search for may not be called a Geely.**

- **Coolray** is sold as **Belgee X50** in Russia and Belarus, and as **Proton X50** in Malaysia. Belgee X50 was Russia's fourth best-selling model in 2025 at 38,304 units.
- **Monjaro** is the **Xingyue L** in China and has been sold as the **Tugella** in some export markets.

Advertise under the Chinese domestic name in Russia and you will not be found. We list every rebadge name on the model pages for exactly this reason.

## The Volvo Connection Is Real, and It Sells

Geely has owned Volvo since 2010, and the 2.0-litre Drive-E engine in the Monjaro and Okavango comes from that shared engineering family. For a buyer who is hesitant about Chinese powertrains, that is a verifiable fact rather than a marketing line, and in our experience it closes more deals than any spec-sheet number.

## The Four SUVs

### Coolray — the volume car you already know by another name

Compact SUV. It is the seventh most-exported Chinese vehicle overall, and Geely's single strongest export nameplate. If you sell into Russia, the CIS or Africa, this is the anchor. We hold it in stock with published FOB pricing — see [Coolray stock and price](/cars/geely-coolray/).

### Boyue Pro — mature, cheap to run, two transmission choices

4,544 mm, 5 seats, 2,670 mm wheelbase.

- **1.5T:** 130 kW / 255 Nm, 7-speed DCT
- **1.8T:** 135 kW / 300 Nm, **6-speed torque-converter automatic**

The Boyue family has been in export production since 2016, sold as the **Atlas** in Russia and elsewhere. That maturity is the selling point: design faults were resolved years ago, parts are cheap and abundant, and mechanics across Africa and Central Asia already know the car.

**Specify the 1.8T where servicing is basic or traffic is heavy.** Its torque-converter automatic handles heat and stop-start use better than the 1.5T's dual-clutch, and local workshops are more comfortable with it. [Boyue Pro specifications](/brands/geely/geely-boyue-pro/).

### Monjaro — the flagship, and the Volvo engine argument

4,770 mm, 5 seats, 2,845 mm wheelbase.

- **T4 Evo:** 163 kW / 325 Nm, 7-speed DCT, front-wheel drive
- **T5:** 177 kW / 350 Nm, **8-speed Aisin torque-converter automatic**, all-wheel drive

Lead with the **T5**. It has the AWD system, the stronger 350 Nm output, and the Aisin 8-speed rather than a dual-clutch — the combination that competes with Japanese mid-size SUVs on refinement instead of on price alone. Cross-shopped against the Toyota RAV4, Haval H6 and Chery Tiggo 8. [Monjaro specifications](/brands/geely/geely-monjaro/).

### Okavango — seven seats at mid-size money

4,860 mm, 7 seats, 2,825 mm wheelbase. 2.0T Volvo-derived Drive-E at 160 kW / 325 Nm, plus a 1.5T, **both through a 7-speed dual-clutch**.

In the Gulf, Central Asia and much of Africa, seat count decides the purchase before specification does. The Okavango gives three rows in a mid-size body.

One thing to be straight with customers about: **there is no torque-converter automatic on this car**. Both engines use the DCT, so plan for dual-clutch servicing wherever the units are going and confirm a local workshop can handle it. [Okavango specifications](/brands/geely/geely-okavango/).

## The Sedan and the EV

### Emgrand — the fleet and taxi workhorse

4,638 mm compact sedan, 1.5-litre **naturally aspirated** petrol at 80 kW, CVT or five-speed manual.

No turbocharger means fewer failure points and better tolerance of variable fuel quality — a practical advantage where fuel standards are inconsistent. More than a decade of export production across Africa, Russia and the Middle East means parts cost very little and every workshop knows the car. For a taxi operator calculating cost per kilometre over five years, that maturity beats a longer feature list. [Emgrand specifications](/brands/geely/geely-emgrand/) · From US$11,500 FOB.

### Geometry C — the compact electric

4,432 mm electric SUV, 149 kW / 310 Nm, CATL NMC batteries: **53 kWh for 400 km NEDC**, or **70 kWh for 500 km NEDC**.

Two honest notes. First, those are **NEDC** figures, an older and more optimistic cycle than WLTP — expect roughly 20 to 30% less in real comparison, and quote the standard explicitly. Second, production of this model ended in 2024, so confirm availability before you build a campaign around it. [Geometry C specifications](/brands/geely/geely-geometry-c/).

## What We Would Stock First

1. **Coolray** — the export volume nameplate, and the one already in stock with FOB pricing. Sell it under the local badge.
2. **Monjaro T5** — the halo car; the Volvo engine and Aisin automatic do the persuading
3. **Okavango** — where families need seven seats
4. **Emgrand** — fleet, taxi and entry retail

Adjust for your market: in Russia lead with Coolray as the **Belgee X50**; in the Gulf, Okavango's third row moves it up.

## Confirm Before You Order

Geely specifications vary by destination and model year, and rebadged versions differ from the Chinese domestic car. Figures here come from our own model research, with the confidence level and sources stated on each specification page — the Emgrand and Boyue Pro pages carry lower confidence than the Monjaro, and we say so rather than presenting everything as equally certain. Confirm the exact trim, engine and transmission on the invoice.

## Get Geely Pricing for Your Market

Send us the models, quantity and destination port. We return an itemised quote — vehicle, inland transport, export handling, documentation and freight stated separately as EXW, FOB or CIF.

**Talk to us now:** WhatsApp [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%27d%20like%20Geely%20export%20pricing) or [request a Geely quote](/brands/geely/#quote).`,
    faqs: [
      { q: 'Which Geely should I import first?', a: 'The Coolray. It is the seventh most-exported Chinese vehicle overall and Geely\'s strongest export nameplate, and we hold it in stock with published FOB pricing. Add the Monjaro T5 next as the halo car, then the Okavango where families need seven seats and the Emgrand for fleet and taxi buyers. In Russia and Belarus, advertise the Coolray as the Belgee X50 — that is the name buyers search.' },
      { q: 'Is the Volvo engine connection genuine?', a: 'Yes, and it is verifiable. Geely has owned Volvo since 2010, and the 2.0-litre Drive-E engine in the Monjaro and Okavango comes from that shared engineering family. For buyers hesitant about Chinese powertrains it is the most useful fact you can give them, because it is a matter of corporate record rather than a marketing claim.' },
      { q: 'Monjaro T4 or T5?', a: 'T5 in almost every case. It has 177 kW and 350 Nm against the T4\'s 163 kW and 325 Nm, it adds all-wheel drive, and critically it uses an 8-speed Aisin torque-converter automatic rather than the T4\'s dual-clutch. Torque-converter units handle heat, towing and stop-start traffic better and are easier for local workshops to service. Take the T4 only where duty or budget makes the difference decisive.' },
      { q: 'Does the Okavango have a torque-converter automatic?', a: 'No. Both the 2.0T and the 1.5T drive the front wheels through the same seven-speed dual-clutch — there is no torque-converter option on this car. Plan for DCT servicing wherever the units are going and confirm a local workshop can handle it, particularly in heavy stop-start traffic where dual-clutch units wear faster.' },
      { q: 'Why does the same Geely have different names in different countries?', a: 'Geely badges by market. The Coolray is the Belgee X50 in Russia and Belarus and the Proton X50 in Malaysia; the Monjaro is the Xingyue L in China and has been sold as the Tugella in some export markets. Belgee X50 was Russia\'s fourth best-selling model in 2025 at 38,304 units — advertise it as a Coolray there and you will not be found. Every rebadge name we can source is listed on the model pages.' },
    ],
    related: ['how-to-choose-chery-suv', 'how-to-choose-changan-suv', 'import-cars-from-china-to-kazakhstan-2026'],
  },
  'how-to-choose-chery-suv': {
    slug: 'how-to-choose-chery-suv', category: 'product', categoryLabel: 'Model Comparison',
    title: 'How to Choose a Chery SUV for Export: Tiggo 7 vs 8 vs 9 and the C-DM Question',
    seoTitle: 'Chery SUV Export Guide: Tiggo 7 vs 8 vs 9 (2026)',
    excerpt: 'Chery is the largest Chinese exporter into Africa, the CIS and the Middle East. Which Tiggo to stock, when the C-DM plug-in hybrid pays for itself in duty, and the rebadge names your buyers actually search.',
    expertInsight: 'Chery is the largest Chinese exporter into the markets this site serves — 16,564 units to Africa and 39,338 to the CIS in June 2026 alone, against BYD\'s 4,491 and 10,631 — so the question is not whether to stock Chery but which models. Decide on powertrain before size: every Tiggo comes in petrol and in C-DM plug-in hybrid form, and the electrified version can save six to eight thousand dollars in duty on a single Ghana shipment. For most dealers the order is Tiggo 7 1.5T for volume, Tiggo 8 for seven seats, Tiggo 9 C-DM as the halo unit with 210 km electric and 1,400 km combined. Note that every range figure is CLTC, which reads 20-30% above WLTP.',
    hero: '/images/faq-sourcing.webp', date: '2026-09-11', readMin: 9,
    body: `Chery is the largest Chinese vehicle exporter, and in the markets this site serves it is not close. In June 2026 Chery Holding shipped **16,564 units to Africa** and **39,338 to the CIS**, against BYD's 4,491 and 10,631. If you are buying for Nigeria, Ghana, Kazakhstan, Russia or the Gulf, Chery is the volume brand — but the lineup is wide enough that picking the wrong model wastes a container.

This is how we sort it for dealers.

## Start With the Powertrain Question, Not the Size

Every Chery SUV in the export range now comes in petrol and in **C-DM plug-in hybrid** form. That decision matters more than body size, because it determines both the duty band and whether the car works where your customers actually drive.

**Take petrol** if your market has thin charging infrastructure, if buyers do long inter-city runs, or if your duty regime does not reward electrification. Petrol Tiggos are mechanically conventional, and independent workshops across Africa and Central Asia already know them.

**Take C-DM plug-in hybrid** if your market gives electrified vehicles a duty advantage — Ghana's reduced band and Nigeria's Green Tax exemption for units under 2,000cc are both real money — or if urban buyers can charge at home. C-DM cars drive as electric vehicles for the first 90 to 210 km and then run as hybrids, so they never strand a driver.

Run both through the [landed-cost calculator](/tools/import-cost-calculator/) before you decide. On a Ghana shipment the gap between a petrol SUV in the 35–45% duty band and an electrified unit in the 5–15% band is six to eight thousand dollars on a single car.

## The Four SUVs, and Who Each One Is For

### Tiggo 7 — the volume compact

4,500 mm, 5 seats, 2,670 mm wheelbase.

- **1.5T (230T):** 116 kW / 230 Nm, 6-speed manual or CVT
- **1.6T (290T):** 147 kW / 290 Nm, 7-speed DCT, front or all-wheel drive
- **1.5T C-DM plug-in hybrid:** 240 kW / 545 Nm, 18.3 kWh, **93 km electric**

This is the model most dealers should anchor on. It sits in the compact SUV segment where the volume is, the manual 1.5T keeps entry pricing low for fleet and taxi buyers, and the 1.6T DCT covers retail. Cross-shopped against the Haval Jolion, MG HS and Toyota Corolla Cross.

Note the rebadging before you advertise: this car is sold as **Tenet T7** and **Xcite X-Cross 7** in Russia and as the **Chirey Tiggo 7 Pro** in Mexico. See the [Tiggo 7 specifications](/brands/chery/tiggo-7/).

### Tiggo 8 — when the customer needs seven seats

4,745 mm, 5 or 7 seats, 2,710 mm wheelbase.

- **1.5T:** 115 kW / 230 Nm · **1.6T:** 145 kW / 290 Nm · **2.0T:** 187 kW / 390 Nm, front or four-wheel drive
- **1.5T C-DM:** 255 kW front-drive or **368 kW all-wheel drive**, 18.3 kWh, 90 km electric

In the Gulf, Central Asia and much of Africa, seat count decides the sale before specification does. The Tiggo 8 gives you three rows at compact-SUV money. The 2.0T with 4WD is the version to lead with where customers tow or drive unsealed roads. [Tiggo 8 specifications](/brands/chery/tiggo-8/).

### Tiggo 9 — the flagship, and the one with real range

4,850 mm, 7 seats, 2,820 mm wheelbase.

- **2.0T petrol:** 195 kW / 400 Nm, 8-speed automatic, front or four-wheel drive
- **C-DM plug-in hybrid:** 34.46 kWh CATL LFP, **210 km electric and 1,400 km combined (CLTC)**

The Tiggo 9 C-DM is the strongest single argument in the Chery range for a market with patchy charging: 210 km of electric running covers a week of urban use, and the combined 1,400 km figure removes range anxiety entirely. The 8-speed torque-converter automatic on the petrol version is also more durable under heat and load than the DCTs elsewhere in the range — worth knowing for Gulf and African fleet buyers. [Tiggo 9 specifications](/brands/chery/tiggo-9/).

## Two Sedans Worth Stocking

### Arrizo 8 — the executive sedan

4,780 mm, 2,790 mm wheelbase. 1.6T at 145 kW or 2.0T at 186 kW / 390 Nm, both 7-speed DCT. Positioned against the Toyota Camry and Kia K5 at a substantially lower landed cost. Strongest in Russia, the CIS, Central Asia and the Gulf, where large sedans still carry status. [Arrizo 8 specifications](/brands/chery/arrizo-8/).

### Fulwin A8L — the efficiency play

4,790 mm plug-in hybrid sedan, C-DM 5.0. The long-range version carries 18.67 kWh, **145 km electric and a claimed 2,100 km combined on CLTC**. Where fuel is expensive and duty favours electrification, this is the cheapest car per kilometre in the Chery range. [Fulwin A8L specifications](/brands/chery/fulwin-a8l/).

## A Straight Note on Range Figures

Every electric range above is **CLTC**, China's domestic test cycle. CLTC reads roughly 20 to 30% higher than WLTP for the same car. If your customers compare against European figures, adjust before you quote, or you will have a complaint after delivery rather than before. We always attach the standard to the number for exactly this reason.

## What We Would Stock First

For a dealer opening a Chery line in Africa, Central Asia or the Gulf, the sequence we would run:

1. **Tiggo 7 1.5T** — entry price point, largest addressable segment
2. **Tiggo 8 1.6T or 2.0T** — seven seats, where the family money is
3. **Tiggo 9 C-DM** — the halo unit that proves the brand is not budget-only
4. Add **Arrizo 8** once the SUVs have established the showroom

Adjust that order if your duty regime rewards electrification, in which case the C-DM versions move up.

## Confirm Before You Order

Chery specifications vary by destination market and model year, and rebadged versions differ from the Chinese domestic car. Figures here come from our own model research, with the confidence level and sources stated on each specification page. Before you commit, confirm the exact trim, powertrain and homologation status for your market on the invoice.

## Get Chery Pricing for Your Market

Send us the models, quantity and destination port. We return an itemised quote — vehicle, inland transport, export handling, documentation and freight stated separately as EXW, FOB or CIF — so you can see exactly what is and is not included before any deposit.

**Talk to us now:** WhatsApp [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%27d%20like%20Chery%20export%20pricing) or [request a Chery quote](/brands/chery/#quote).`,
    faqs: [
      { q: 'Which Chery SUV should I import first?', a: 'For most dealers the Tiggo 7 1.5T, because it sits in the compact SUV segment where volume is and the manual version keeps entry pricing low for fleet and taxi buyers. Add the Tiggo 8 next for customers who need seven seats, then the Tiggo 9 C-DM as a halo unit. Move the C-DM plug-in hybrid versions up the order if your destination gives electrified vehicles a duty advantage.' },
      { q: 'What is Chery C-DM and how is it different from a normal hybrid?', a: 'C-DM is Chery\'s plug-in hybrid system. The car drives as an electric vehicle for the first 90 to 210 km depending on model and battery, then runs as a hybrid using the petrol engine, so it never strands a driver in a market with thin charging. That matters commercially because many duty regimes treat plug-in hybrids more favourably than petrol vehicles — Ghana\'s reduced band and Nigeria\'s Green Tax exemption for units under 2,000cc are both real savings.' },
      { q: 'Is Chery bigger than BYD for export?', a: 'In the markets this site serves, yes, and not by a small margin. Gasgoo\'s June 2026 regional figures put Chery Holding at 16,564 units to Africa and 39,338 to the CIS, against BYD at 4,491 and 10,631. BYD\'s export volume is concentrated in Latin America and Europe. If you are buying for Africa, Central Asia, Russia or the Gulf, Chery is the volume brand.' },
      { q: 'Why is the Chery Tiggo sold under different names?', a: 'Chery badges the same vehicle differently by market. The Tiggo 7 is sold as the Tenet T7 and Xcite X-Cross 7 in Russia and as the Chirey Tiggo 7 Pro in Mexico. Check which nameplate your customers search for before you advertise, because a listing under the Chinese domestic name may not be found by buyers who only know the local badge.' },
      { q: 'Are the electric range figures comparable to European numbers?', a: 'No. Every electric range figure we publish for Chery is CLTC, China\'s domestic test cycle, which reads roughly 20 to 30% higher than WLTP for the same vehicle. We attach the standard to every number so you can adjust before quoting. Quote a CLTC figure to a customer who expects WLTP and you will have a complaint after delivery.' },
    ],
    related: ['how-to-choose-changan-suv', 'bev-vs-phev-vs-erev-vs-hybrid-which-to-import', 'import-chinese-cars-to-ghana'],
  },
  'how-to-choose-changan-suv': {
    expertInsight: 'In our experience the choice buyers agonize over here is narrower than it looks: both SUVs run the identical 188 PS 1.5T and 7-speed DCT, so you are picking a body style, not a different car. That reframes the real deciding factor — for a first order into an unproven market it is restock velocity, not the UNI-T slightly lower FOB floor or its coupe looks. We steer new dealers onto the CS55 Plus first because as Changan\'s global best-seller it carries the deepest stock and fastest replenishment; add the UNI-T once you know your buyers will pay for styling over the extra cabin height (1680mm vs 1565mm) that the conventional body gives you.',
    slug: 'how-to-choose-changan-suv', category: 'guide', categoryLabel: 'Buyer Guide',
    title: "Changan UNI-T vs CS55 Plus: Which Changan SUV Should You Import?",
    excerpt: "A guide to choosing between EV Auto Pro's two Changan SUVs in stock — UNI-T's sport-coupé styling vs CS55 Plus's best-seller volume positioning.",
    hero: '/images/vehicles/evautopro-changan-cs55-plus-01.webp', date: '2026-05-21', readMin: 6,
    body: `## Changan's Two SUVs in Our Catalog

We currently export two Changan SUVs: the [UNI-T](/cars/changan-uni-t/), a sport-coupé styled SUV, and the [CS55 Plus](/cars/changan-cs55-plus/), Changan's global best-selling compact SUV. Both share the same 188 PS / 300 N·m 1.5T engine and 7-speed DCT — the difference is body style and positioning, not powertrain.

## When to Choose UNI-T

FOB $13,800-17,200 · Coupé SUV body style · dimensions 4515×1870×1565mm · wheelbase 2710mm.

Best for: buyers targeting younger, style-conscious urban customers who want sport-coupé looks over maximum cabin space. [Full specs](/cars/changan-uni-t/).

## When to Choose CS55 Plus

FOB $14,500-17,900 · Conventional SUV body style, more cabin/cargo space · dimensions 4515×1865×1680mm · wheelbase 2656mm.

Best for: buyers prioritizing volume and parts availability — this is Changan's best-selling model globally, which means the deepest stock and fastest replenishment of any Changan model we carry. [Full specs](/cars/changan-cs55-plus/).

## Decision Summary

Choose **UNI-T** if styling and a sportier profile matter more to your target buyer than interior space. Choose **CS55 Plus** if you want the highest-volume, most broadly proven model with the fastest restock — it's the safer first order for a new market.

Looking for a wider Changan lineup (UNI-K, CS75 Plus, and other models not shown here)? Contact us — we can check current factory availability for models outside our standard catalog on a case-by-case basis, but cannot commit to stock, pricing or lead time until we've confirmed with the factory.`,
    faqs: [
      { q: 'Best-selling Changan model we export?', a: 'CS55 Plus — Changan\'s global best-seller, with the deepest stock of the two Changan models in our catalog.' },
      { q: 'Do you supply other Changan SUVs (UNI-K, CS75 Plus, etc.)?', a: 'Our standing catalog covers UNI-T and CS55 Plus. Other Changan models can sometimes be sourced case-by-case — contact us with your target model and we\'ll confirm current factory availability and pricing before you order.' },
    ], related: ['changan-uni-t-vs-jetour-t2-comparison'],
  },

  'jetour-t2-vs-geely-coolray-africa': {
    expertInsight: 'In our experience the real deciding factor is not off-road capability versus city size, it is how fast your working capital turns. The T2 ties up roughly 7,300 dollars more per unit at FOB (22,500 versus 15,200), so its 14K-21K dealer margin only pays off if you have the fleet and rural channels to move a 7-seater, and on an urban lot, where the article itself flags the T2 as too large, that capital just sits. Most first-time Africa buyers get this wrong by chasing the higher headline margin instead of the market they can actually reach, and remember the PHEV edge is decisive only where charging is genuinely absent, which is the one gap the cheaper Coolray cannot close.',
    slug: 'jetour-t2-vs-geely-coolray-africa', category: 'product', categoryLabel: 'Model Comparison',
    title: 'Jetour T2 vs Geely Coolray: Which Small SUV Fits Africa Better?',
    excerpt: 'Africa SUV buyers face a choice — Jetour T2 7-seater PHEV adventure or Geely Coolray compact CMA platform. Detailed comparison.',
    hero: '/images/vehicles/evautopro-jetour-t2-01.webp', date: '2026-05-12', readMin: 5,
    body: `## Africa SUV Market Context

Africa's SUV market grows 8-12% annually. Two segments dominate Chinese exports:
1. **Family 7-seater** — large family + commuter combo
2. **Compact urban** — city + secondary roads

## Jetour T2 — 7-Seater Adventure PHEV

FOB $22,500. 7-seater 2+3+2. PHEV (137 km WLTP electric + 1000 km combined). 4WD off-road capable.

**Best for**: Nigeria / Kenya / Egypt fleet operators. Large family + adventure.

## Geely Coolray — Compact CMA Platform

FOB $15,200. 5-seater compact. 1.5T turbo + 7-DCT. Volvo CMA platform safety.

**Best for**: South Africa / Kenya / Egypt urban buyers. Modern compact at affordable price.

## Africa-Specific Considerations

**Charging infrastructure**: Limited in most African markets, so a PHEV (T2) is better than a BEV.
**Road conditions**: Rural roads favor higher ground clearance (T2). Cities OK with Coolray.
**Family size**: Large families are dominant in Africa, so the 7-seater T2 wins.
**Fuel quality**: T2's PHEV reduces fuel quality sensitivity. Coolray's modern engine OK with E20 ethanol.

## Verdict

**Choose T2** for: Fleet operators, large families, off-road / rural markets.
**Choose Coolray** for: Urban dealers, value buyers, fuel-efficient compact segment.

Both available via EV Auto Pro authorized export.

Want specs, FOB pricing and a direct quote? See the [Jetour T2](/cars/jetour-t2/) and [Geely Coolray](/cars/geely-coolray/) product pages in our export catalogue.`,
    faqs: [
      { q: 'Better for Lagos / Cairo traffic?', a: 'Coolray (compact, easier parking). T2 too large for dense city.' },
      { q: 'Best ROI for Africa dealer?', a: 'T2 higher unit margin ($14K-21K dealer margin). Coolray faster turnover, larger volume.' },
    ], related: ['changan-uni-t-vs-jetour-t2-comparison'],
  },

  'deepal-s07-alternatives': {
    expertInsight: 'In our experience the common mistake here is assuming the S07 premium buys more range, and it does not. The cheaper NEVO A07 actually posts more pure-electric range (310km versus 200km) and more combined range (1,570km versus 1000+km) while sitting $5,000-10,000 lower FOB, so the S07 premium is really paying for the SUV body and the Snapdragon 8295 cabin, not the powertrain. That makes body style the real deciding factor: if your market needs a sedan the A07 is not a compromise EREV but the stronger range play, and the S07 only earns its price when the buyer specifically wants an SUV silhouette or the premium cabin to compete with Li Auto and AITO.',
    slug: 'deepal-s07-alternatives', category: 'product', categoryLabel: 'Model Comparison',
    title: 'Affordable Deepal S07 Alternatives: Value EREV SUVs from China',
    excerpt: 'Looking for a Deepal S07 EREV alternative at lower price? Compare with the NEVO A07 EREV sedan, Geely Coolray, and Jetour T2 PHEV from our catalog.',
    hero: '/images/vehicles/evautopro-deepal-s07-01.webp', date: '2026-05-11', readMin: 6,
    body: `## Deepal S07 Baseline

FOB $24,800-32,500. EREV SUV (200km WLTP electric + 1000+ km gas-extender). Snapdragon 8295 cabin. CATL battery. [Full specs](/cars/deepal-s07/).

## Alternative 1: NEVO A07 EREV Sedan

FOB $19,640-22,450. Also a genuine EREV — 200kW/268PS motor + 1.5L range-extender, 35.1kWh battery, 310km pure-electric / 1,570km combined. Sedan body instead of SUV, ~$5,000-10,000 lower FOB than S07. [Full specs](/cars/nevo-a07/).

Best for: markets wanting real EREV technology in a sedan body at a lower price point.

## Alternative 2: Geely Coolray (Compact, not EREV but lower price)

FOB $15,200-18,800. ICE only. Different segment but if EREV is not required, it is significantly cheaper. [Full specs](/cars/geely-coolray/).

## Alternative 3: Jetour T2 PHEV

FOB $22,500. 7-seater PHEV (4WD). If family and adventure matter more than a premium cabin, the T2 is the better choice. [Full specs](/cars/jetour-t2/).

## When to Stay with S07

If buyer specifically wants:
- Snapdragon 8295 premium cabin
- True EREV (long range with gas extender) in an SUV body
- RWD sporty driving
- Competing with Li Auto / AITO

The Deepal S07 is the right choice — the NEVO A07 is the closest real EREV alternative in our catalog, but it's a sedan, not an SUV.

## Decision Tree

Need EREV (long range, limited charging)?
- Yes, and you want an SUV body: Deepal S07 (best in class in our catalog)
- Yes, and you want a sedan body or a lower budget: NEVO A07 EREV
- No: Geely Coolray (lowest FOB, ICE only)`,
    faqs: [
      { q: 'EREV vs PHEV difference?', a: 'EREV: gas engine only charges battery (no mechanical drive). PHEV: both engines can drive directly. EREV simpler, smoother.' },
      { q: 'Why S07 over Li Auto L7?', a: 'Same segment, meaningfully lower FOB. Same Snapdragon 8295 chip, similar feature set.' },
    ], related: ['top-7-chinese-suv-for-russia-2026'],
  },

  'changan-uni-t-vs-uni-z-comparison': {
    expertInsight: 'In our experience the real deciding factor between the UNI-T and a model like the UNI-Z is not styling or the spec sheet buyers find online, it is whether an exporter can actually confirm current factory allocation and back the listing with real photos and export-market specs. The UNI-T earns its catalog spot partly because its 1.5T / 188 PS / 300 N·m powertrain is shared across several Changan and NEVO models, which quietly solves parts supply and mechanic familiarity in the markets that buy it — Russia, Kazakhstan, UAE and Egypt. Most dealers chase a number for a model that is not yet in any verified export pipeline, then lose weeks when the quote cannot be honored — which is why the UNI-T, with its published catalog specs and export markets, is the safer place to put first orders, and we would rather tell you the UNI-Z is unconfirmed than quote a page built on unverified figures.',
    slug: 'changan-uni-t-vs-uni-z-comparison', category: 'product', categoryLabel: 'Model Comparison',
    title: 'Changan UNI-T Review: Specs, Pricing — and Do We Export the UNI-Z?',
    excerpt: "A full look at the Changan UNI-T sport coupé SUV we export, plus a straight answer on UNI-Z availability for buyers researching Changan's UNI lineup.",
    hero: '/images/vehicles/evautopro-changan-uni-t-01.webp', date: '2026-05-09', readMin: 5,
    body: `## Changan UNI-T: What's Actually in Our Catalog

The [Changan UNI-T](/cars/changan-uni-t/) is a sport-coupé styled SUV — FOB $13,800-17,200, 1.5T turbo engine, 188 PS / 300 N·m, 7-speed DCT, 4515×1870×1565mm, 2710mm wheelbase.

Best for: buyers wanting sport-coupé styling at an accessible entry price within Changan's export lineup.

## Do You Export the UNI-Z?

If you're comparing Changan's UNI series and came across the UNI-Z: it is not currently in our standing export catalog. We only list models here once we can back the listing with real photos and confirmed export-market specs — rather than publish a UNI-Z page built on unverified numbers, we're keeping this honest: ask us directly if you need UNI-Z, and we'll check current factory availability before quoting anything.

## Best Markets for UNI-T

Russia, Kazakhstan, UAE, Egypt — established demand for Chinese coupé-styled SUVs in this price segment.

## Compare UNI-T Against What We Actually Carry

Rather than an unverifiable UNI-Z comparison, see how UNI-T stacks up against models we do export and can confirm specs for: [UNI-T vs Jetour T2](/news/changan-uni-t-vs-jetour-t2-comparison/) (different segment, PHEV 7-seater vs coupé SUV) or [UNI-T vs CS55 Plus](/news/how-to-choose-changan-suv/) (same brand, different body style).`,
    faqs: [
      { q: 'What powertrain does the UNI-T use?', a: '1.5T turbo + 7-speed DCT, 188 PS / 300 N·m — the same core Changan powertrain used across several of our Changan and Changan NEVO models.' },
      { q: 'Can I order the UNI-Z through EV Auto Pro?', a: "It's not in our standing catalog today. Contact us with your target spec and we'll confirm with the factory whether current allocation is possible — we won't quote a model we haven't verified is actually available." },
    ], related: ['changan-uni-t-vs-jetour-t2-comparison', 'how-to-choose-changan-suv'],
  },

  'how-to-choose-jetour-lineup': {
    expertInsight: 'In our experience the real deciding factor on a first Jetour order is not the model tier but whether the destination market can actually charge, because if it cannot, the T2 PHEV 137 km electric range is dead weight and you have paid the extra 4,000 dollars FOB over the X70 Plus for a benefit the market never uses. Most first-time dealers over-index on the flashier PHEV spec sheet, but we push the X70 Plus at 18,500 FOB first, not because it is cheapest but because established parts and the fastest stock turnover are what carry a new dealer through the first sales cycle. Keep the PHEVs for markets like the UAE or Moscow where charging exists occasionally, and treat the off-road ShanHai T1 as a niche add-on rather than a volume bet.',
    slug: 'how-to-choose-jetour-lineup', category: 'guide', categoryLabel: 'Buyer Guide',
    title: "How to Choose a Jetour Car: Complete Guide to Jetour's Vehicle Lineup",
    excerpt: "Jetour focuses exclusively on SUVs and adventure-styled family vehicles. Complete guide to choosing between T2, X70 Plus, Dasheng.",
    hero: '/images/vehicles/evautopro-jetour-dasheng-01.webp', date: '2026-05-08', readMin: 7,
    body: `## Jetour Brand Position

Chery Group's SUV specialist sub-brand. Launched 2018. Focus 100% on SUVs and 7-seater adventure vehicles. No sedans.

## Model Lineup

**Jetour T2 PHEV** ($22,500 FOB) — Flagship 7-seater adventure PHEV. 4WD, 137 km electric range.
**Jetour X70 Plus ICE** ($18,500 FOB) — 7-seater family SUV. Most popular Jetour globally.
**Jetour Dasheng PHEV** ($21,800 FOB) — Premium 5-seater SUV with PHEV.
**Jetour X90** ($19,800 FOB) — 7-seater MPV.
**Jetour X95** ($24,500 FOB) — Flagship SUV.
**Jetour ShanHai T1** ($25,800 FOB) — Off-road hybrid (boxy 70s-styling).

## Decision by Market

**Central Asia (KZ/UZ)**: T2 + X70 Plus dominant. 7-seater family + adventure.
**Middle East**: Dasheng PHEV growing in Saudi VIP. X70 Plus fleet.
**Russia**: T2 PHEV + ShanHai T1 (off-road) for Siberian markets.

## When PHEV vs ICE

PHEV (T2 / Dasheng): Markets with sometime-charging-available (UAE / Moscow).
ICE (X70 / X90 / X95): Markets with no charging infrastructure (Africa, rural KZ).

## Volume Picks

For first-time Jetour dealer: **X70 Plus** ($18,500). Highest global volume, fastest stock turnover, established parts.

For premium positioning: **T2 PHEV** ($22,500). Modern PHEV adventure styling.

For off-road niche: **ShanHai T1** ($25,800). Boxy retro styling popular in 2026.

Want specs, FOB pricing and a direct quote? See the [Jetour X90 Plus](/cars/jetour-x90-plus/) and [Jetour T2](/cars/jetour-t2/) product pages in our export catalogue.`,
    faqs: [
      { q: 'Jetour vs Chery — same?', a: 'Jetour is Chery Group sub-brand (since 2018). Separate brand, separate dealer network. Sharing engines + R&D.' },
      { q: 'Best-selling Jetour?', a: 'X70 Plus globally. T2 PHEV in Central Asia + Russia specifically.' },
    ], related: ['jetour-x90-plus-import-guide-2026', 'jetour-dashing-vs-x50-entry-level-comparison', 'jetour-t1-vs-t1-idm-ice-or-phev'],
  },

  'can-you-drive-phev-without-charging': {
    expertInsight: 'In our experience the deciding factor is not the headline electric range but whether the buyer will ever charge at all. A PHEV like the Jetour T2, with its 137 km electric range, becomes a heavier ICE that burns 5-15% more fuel when it never sees a plug, so for genuinely charge-less markets we steer dealers toward an EREV such as the Deepal S07, which still runs as a series hybrid when uncharged. The point most buyers miss is that a battery kept topped up by the engine rather than by frequent DC fast charging actually cycles less and lasts longer, so zero charging is a fuel-cost problem, not a durability one.',
    slug: 'can-you-drive-phev-without-charging', category: 'guide', categoryLabel: 'Buyer Guide',
    title: 'Can You Drive a Plug-In Hybrid Without Charging? An Essential Guide',
    seoTitle: 'Can You Drive a Plug-In Hybrid Without Charging?',
    excerpt: 'PHEV / EREV explained for markets with limited charging infrastructure. Practical guide for African, Central Asian, and Latin American dealers.',
    hero: '/images/vehicles/evautopro-jetour-t2-02.webp', date: '2026-04-30', readMin: 6,
    body: `## Short Answer: Yes, but...

PHEV (Plug-in Hybrid) and EREV (Extended-Range EV) **can run on gas alone if you never charge**. But you lose the fuel efficiency benefit.

## How PHEV Works

PHEV has a gas engine + a battery + electric motor:
- **Charged**: Drives 30-150 km purely on battery, then gas engine takes over.
- **Uncharged**: Gas engine runs full-time, battery is dead weight. Fuel economy similar to ICE.

## How EREV Works

EREV has a gas engine but it's only a battery charger (not direct drive):
- **Charged**: Drives 200 km purely on battery, then gas engine starts as range extender.
- **Uncharged**: Gas engine runs charging battery continuously. Less efficient but works.

## When PHEV/EREV Beats ICE

- Charging available occasionally (home and work): save 50-70% fuel cost
- City driving with regenerative braking: battery topped up free
- Government EV tax or parking incentives: financial benefit
- Quieter, smoother drive: premium feel

## When PHEV/EREV Doesn't Help

- Zero charging access ever: just a heavier ICE car
- Long highway driving only: minimal regen, mostly ICE mode
- Fuel cheap, electricity expensive (rare but possible)

## Best PHEV/EREV from China for Limited-Charging Markets

**Deepal S07 EREV** — Best EREV. Even uncharged drives well as series hybrid.
**Jetour T2 PHEV** — Strong PHEV with 137 km electric range.
**Jetour T1 i-DM PHEV** — Compact SUV PHEV entry, 26.7kWh battery, lower FOB than T2.

## Markets Where PHEV/EREV Wins

- **Africa (Egypt / Kenya / Nigeria)**: Limited grid, so an EREV (S07) is best.
- **Russia rural**: Long distances, so the S07 or T2.
- **Saudi Arabia desert**: Charging stations are sparse, so an EREV is ideal.
- **LATAM rural**: Spread-out infrastructure, so a PHEV is a good middle ground.

Want specs, FOB pricing and a direct quote? See the [Jetour T2 PHEV](/cars/jetour-t2/) and [Deepal S07 EREV](/cars/deepal-s07/) product pages in our export catalogue.`,
    faqs: [
      { q: 'PHEV without charging vs ICE — fuel use?', a: 'Without charging, PHEV uses 5-15% MORE fuel than equivalent ICE due to battery weight. With charging, PHEV uses 50-70% less fuel. Charging makes huge difference.' },
      { q: 'EREV battery degradation if always gas?', a: 'EREV battery cycles less when constantly gas-charged vs frequently DC-fast-charged. Actually longer battery life.' },
    ], related: ['bev-vs-phev-vs-erev-vs-hybrid-which-to-import', 'deepal-s07-alternatives'],
  },

  'guide-to-sourcing-chinese-auto-parts': {
    expertInsight: 'In our experience the money a dealer loses in Africa is rarely the part price, it is the 7 to 14 day wait to reship from Shanghai because there is still no local parts depot. So the real deciding factor is which wear items you pre-stock, not whether you buy OEM or Tier-1. Most buyers get this backwards: they agonize over the 20 to 40 percent they save on aftermarket brake pads, then run out because they carried normal inventory instead of the 2x we recommend. Air filters are the quiet killer at 3x faster clogging on dust roads, so treat them as consumables to over-stock, and save the OEM premium for the safety-critical brake and suspension work where a cheap copy is not worth the risk.',
    slug: 'guide-to-sourcing-chinese-auto-parts', category: 'guide', categoryLabel: 'Buyer Guide',
    title: "A Guide to Sourcing China's Dustproof Auto Parts for African Roads",
    excerpt: 'African road conditions demand robust auto parts. Guide to sourcing dustproof, vibration-resistant Chinese OEM and aftermarket parts.',
    hero: '/images/vehicles/evautopro-changan-cs55-plus-01.webp', date: '2026-04-28', readMin: 6,
    body: `## African Road Reality

Dusty unpaved roads + extreme heat + rough vibration take a toll on auto parts. Sourcing the right parts matters more than vehicle choice.

## High-Risk Parts in African Conditions

1. **Air filters** — clog 3x faster on dust roads
2. **Suspension bushings** — rubber degrades in heat + UV
3. **Brake pads** — dust + heat = faster wear
4. **A/C compressor** — works overtime in 45°C ambient
5. **Engine seals** — fine dust penetrates failed seals

## Sourcing Strategy

**Genuine OEM** (best): Original parts from factory. Higher cost. 100% spec compliance.

**Quality Aftermarket** (value): Tier-1 supplier parts (CATL / Bosch / ZF) sold separately. 60-80% OEM price.

**Generic Aftermarket** (avoid for safety-critical): Cheap copies. Acceptable for cosmetic / interior, risky for brakes / suspension / electrical.

## EV Auto Pro Parts Supply

We supply parts via 3 channels:
1. Genuine OEM (factory direct, premium price)
2. Bosch / ZF / CATL Tier-1 (value, near-OEM)
3. Curated aftermarket (cosmetic / interior only)

## Africa-Specific Recommendations

- Stock 30% more air filters than EU/US dealers
- Recommend customers replace cabin filters every 6 months (vs 12)
- Brake pads inventory 2x normal
- Suspension bushings + ball joints stock 1.5x

## CKD Assembly Partners

For Egypt / Algeria / South Africa with CKD assembly programs, we supply parts kits at lower duty rates. Long-term partnership only.

Want specs, FOB pricing and a direct quote? See the [Changan CS55 Plus](/cars/changan-cs55-plus/) product page in our export catalogue.`,
    faqs: [
      { q: 'How fast can parts ship to Africa?', a: '7-14 days from Shanghai via DHL/FedEx Express. We do not yet have Africa parts depot — Shanghai direct ship.' },
      { q: 'OEM warranty on aftermarket parts?', a: 'OEM parts: factory warranty applies. Quality aftermarket: supplier warranty (Bosch/ZF/CATL). Cheap aftermarket: no warranty.' },
    ], related: ['changan-uni-t-vs-jetour-t2-comparison'],
  },

  'china-vs-japan-vs-usa-models': {
    expertInsight: 'In our experience the platform matters more than the badge on the grille, and that is exactly why we steer dealers toward Volkswagen China over the legacy JV nameplates: the ID series rides the same MEB platform as Europe at 30-40% lower FOB, so the price gap costs you almost nothing in engineering, whereas a China-built Toyota or Honda often trades a smaller 1.5T engine and stripped trim for that same discount. The mistake most first-time buyers make is chasing FOB and skipping the warranty line, because a China JV frequently will not honor coverage in your market, so get it confirmed in writing before you sign or the savings vanish at the first aftersales claim. Read the spec sheet the way we source it, feature by feature, not by assuming the China car equals the Japan or US version.',
    slug: 'china-vs-japan-vs-usa-models', category: 'product', categoryLabel: 'Model Comparison',
    title: 'Toyota, Honda, Mercedes: China vs. USA Model Differences & Import Guide',
    seoTitle: 'China vs USA Toyota, Honda, Mercedes: Import Guide',
    excerpt: 'Chinese-built Toyota / Honda / Mercedes models differ from US/Japan versions. Import guide for international dealers.',
    hero: '/images/faq-sourcing.webp', date: '2026-01-31', readMin: 5,
    body: `## Chinese-Built International Brand Models

Toyota, Honda, Mercedes, BMW, VW all manufacture in China via JVs. These China-built versions differ from USA/Japan/Europe spec.

## Key Differences

**Engine spec**: China models often have smaller engines (1.5T vs 2.0T) for tax efficiency.
**Trim**: Some features removed for China market price points.
**Infotainment**: Chinese-language UI, sometimes Baidu maps instead of Google.
**Safety equipment**: Generally similar to global spec (mandatory regulations).
**Warranty**: China JV may not cover overseas. Verify before purchase.

## Toyota in China

Made by GAC-Toyota + FAW-Toyota. Camry, Corolla, RAV4, Highlander available. China-spec generally similar to global but cheaper FOB.

## Honda in China

Made by Dongfeng-Honda + GAC-Honda. Civic, Accord, CR-V. China hybrid versions use different battery chemistry.

## Mercedes in China

Made by Beijing-Benz. C-Class, E-Class, GLC, EQE. Long-wheelbase variants only in China (not available globally).

## BMW in China

Made by BBA Brilliance-BMW. 1/3/5 Series. China L variants (long wheelbase) sometimes exclusive.

## Volkswagen in China

Made by SAIC-VW + FAW-VW. ID series EV, Tiguan L (China-only LWB), Magotan, Lamando. ID series MEB platform identical to global.

## EV Auto Pro Scope

We focus on **Chinese domestic brands** primarily (Changan, Geely, Jetour, Deepal, Qiyuan). We supply Volkswagen China via authorized JV access. Other JV brands (Toyota/Honda/Mercedes/BMW) we source via case-by-case partner network.

Want specs, FOB pricing and a direct quote? See the [Volkswagen Magotan](/cars/volkswagen-magotan/) product page in our export catalogue.`,
    faqs: [
      { q: 'Should I buy China-built Toyota vs Japan-built?', a: 'For domestic Chinese market models (Camry, Corolla) — yes, lower FOB. For premium (Lexus) — Japan-built only.' },
      { q: 'Why VW China is interesting?', a: 'MEB EV platform identical to European market. 30-40% lower FOB. Same engineering standards.' },
    ], related: ['2026-china-nev-export-rules-guide'],
  },

  'import-cars-from-china-to-angola-2026': {
    slug: 'import-cars-from-china-to-angola-2026', category: 'market', categoryLabel: 'Market & Import',
    title: 'Import Cars from China to Angola (2026): the Five-Year Rule and What Actually Sells',
    seoTitle: 'Import Cars from China to Angola (2026): 5-Year Rule',
    excerpt: 'Angola caps used light vehicles at five years from first registration, which pushes the market toward new units. The verified age limits, the real brand ranking, and the FX constraint that decides whether an order completes.',
    expertInsight: 'Angola caps imported light vehicles at five years from first registration under Decreto Presidencial 155/20, which is tight enough to remove most used-import trade and push the market toward new units — and China was already the largest single origin for Angolan vehicle imports in H1 2024 at 2,148 of 8,207. Two numbers get repeated wrongly: the age limit is five years, not the three or six from the superseded 2010 and 2018 decrees, and Jetour is not Angola\'s top-selling brand — Suzuki is, at roughly 31% share, with Chery the highest Chinese brand at fourth. The real constraint on an Angolan order is foreign exchange and letter-of-credit access, not duty.',
    hero: '/images/vehicles/evautopro-jetour-x70-plus-01.webp', date: '2026-09-11', readMin: 9,
    body: `## The Rule That Decides Everything: Five Years

Angola caps the age of imported used vehicles, and the cap is tight enough to change what you should ship.

Under **Decreto Presidencial n.º 155/20**, in force since 1 June 2020, Article 17(2) sets the limits **counted from the date of first registration**, not from manufacture:

| Category | Maximum age |
|---|---|
| Light vehicles (ligeiros) | **5 years** |
| Heavy vehicles (pesados) | **8 years** |
| Heavy vehicles for collective passenger transport | 5 years — Article 17(4) |
| Motorcycles (motociclos) | 3 years |

**Check the number your freight forwarder gave you.** Two older regimes are still quoted all over the internet: Decreto Presidencial 135/10 set light vehicles at 3 years, and 161/18 set them at 6. Both were superseded by 155/20. If someone quotes you 3 or 6 years for a light vehicle in 2026, they are reading a repealed decree.

Article 17(6) lists the exceptions where the age cap does not apply — diplomatic and consular vehicles, competition vehicles, collector and exhibition vehicles, vehicles over 30 years imported for cultural purposes, donations to recognised non-profits, inherited vehicles, vehicles belonging to Angolan diplomats, students or workers returning after more than a year abroad, agricultural tractors, and specialised equipment such as concrete mixers, cranes and street sweepers.

## Why This Favours New Chinese Vehicles

A five-year cap on light vehicles removes most of the used-import trade that dominates neighbouring markets. In Ghana the limit is fifteen years; in Kenya it is eight and tightening. In Angola, a five-year-old car is already at the edge, which pushes buyers toward **new or nearly-new units** — exactly what a China export programme supplies.

The trade data agrees. In the first half of 2024, Angola imported **8,207 vehicles** in total, new and used, and **China was the single largest origin at 2,148 units**, ahead of the UAE (1,208), Japan (1,005), India (831), Belgium (828) and South Korea (803).

## Be Realistic About Market Size

Angola is a small, volatile market, and anyone telling you otherwise is selling something.

- **2014: 40,686 new units.** **2018: 2,654.** **2025: 6,175** per ACETRO, the dealers' association covering 33 member dealers, or **8,141** on Best Selling Cars Blog's broader count.
- Today's market is roughly **15–20% of its 2014 peak**
- The 2025 recovery was real, though: ACETRO recorded **+37.7%** year on year, with light passenger vehicles up **49%** to 4,876 units
- Total H1 2024 imports fell **66%** year on year, from 23,823 to 8,207 — the swings are violent

Drivers cited for the 2025 rebound: better foreign-exchange availability, the 50th anniversary of independence, and buyers shifting to smaller, cheaper models as purchasing power fell.

## Who Actually Sells Here — and One Claim to Stop Repeating

The ACETRO brand ranking for 2025:

| Rank | Brand | Units |
|---|---|---|
| 1 | Suzuki | **3,414** |
| 2 | Toyota | 689 |
| 3 | Hyundai | 375 |
| **4** | **Chery** | **270** |
| 5 | Renault | 207 |
| 6 | Nissan | 139 |

**Jetour does not appear in that table**, and it is not in Best Selling Cars Blog's 2025 top ten either. You will see "Jetour is the top-selling brand in Angola" repeated across the trade press. The original source is a Jetour press release from March 2025, and what it actually claims is narrower: *"Jetour Angola has held the top spot in market share within the country's SUV sector since 2021."* That is an SUV-segment claim with no units and no percentage attached. Both independent datasets put **Suzuki clearly first overall**, with roughly 31% share.

We would rather tell you that than have you build a business case on a paraphrase.

What **is** verifiable about Jetour in Angola is the retail footprint, and it is substantial: **seven or more showrooms** — five in Luanda (Viana, Kilamba Kiaxi, Talatona, 1 de Maio, Benfica) plus Benguela and Lubango — a new Mutamba store opened 24 July 2026, the G700 launched in April 2026, and a presence at FILDA 2026. That is a real dealer network, not a paper distributor.

Other Chinese brands with confirmed presence: **GAC** is strong at model level (GS4 was the #3 best-selling model in 2025, GS3 was #7), **Chery** is the #4 brand overall, and **Changan**, **Dongfeng** and **Geely** all operate in Luanda.

## Local Assembly Has Started

**Opaia Motors** launched on 20 January 2026 in the Luanda Special Economic Zone at Icolo e Bengo, described as Angola's only operational vehicle assembly plant. Claimed capacity is **22,000 light vehicles and 1,000 buses per year**, with 1,500 employees and a target of 3,500. Its named partners include **Volvo, Chery and DONGYANG**, financed by Afreximbank.

For an exporter this matters in two directions: it creates a CKD/SKD channel that may carry different duty treatment from fully-built units, and it signals that the Angolan government is pushing assembly over import. Confirm which side your shipment falls on before you price it.

## Duties: What We Will Not Tell You

We publish landed-cost estimates for eleven markets with rates traced to an external authority. **Angola is not one of them**, because we have not found a duty schedule we can source and stand behind.

We are not going to invent a percentage. What we can tell you is that the binding constraint in Angola is usually not the duty rate at all — it is **foreign exchange**. Kwanza availability and letter-of-credit access have gated vehicle imports for years, and the 2025 recovery was attributed largely to FX loosening rather than demand returning.

Send us the model, quantity and destination port and we will have the current stack confirmed by a licensed Angolan clearing agent before you commit to a price. If you need a market where we already publish the full duty stack, the [landed-cost calculator](/tools/import-cost-calculator/) covers Nigeria, Ghana, Kenya, the UAE, Saudi Arabia, Kazakhstan, Russia, Chile, Uzbekistan, Georgia and Ethiopia.

## Practical Notes for an Angola Shipment

**Port:** Luanda is the main entry; Lobito serves the central corridor.

**Currency:** Invoice in USD. The kwanza was around 919 to the dollar in April 2026 and has moved substantially; a Kwanza-denominated quote held for weeks is a margin you have already lost.

**Payment:** Back first orders with a letter of credit. LC access is the practical bottleneck for Angolan importers, and a buyer who can open one is a buyer who can actually complete.

**Language:** Angola is Portuguese-speaking. Manuals, infotainment language packs and service documentation in Portuguese are worth specifying at order stage, not after arrival.

**Age documentation:** Because the cap runs from **first registration**, the registration document — not the build plate — is what customs will read. For new units this is moot, which is another reason the five-year rule pushes this market toward new vehicles.

## Confirm Before You Order

Angola has changed its vehicle import decree three times since 2010, and there are public calls to suspend the current restriction, so this is politically live. The age limits above were verified against the text of Decreto Presidencial 155/20 on 11 September 2026. Have your clearing agent confirm the current position for your HS code and shipping date before you buy.

**Sources & further reading:** [Decreto Presidencial n.º 155/20 — full text, LEX.AO](https://lex.ao/docs/presidente-da-republica/2020/decreto-presidencial-n-o-155-20-de-01-de-junho/) · [Polígrafo África fact-check on the age limit](https://poligrafoafrica.com/fact-check/presidente-joao-lourenco-havia-autorizado-a-entrada-no-pais-de-carros-com-mais-de-cinco-anos-de-fabrico/) · [Ministério dos Transportes — enforcement of the import law](https://mintrans.gov.ao/web/noticias/ag%C3%AAncia-de-transportes-defende-observ%C3%A2ncia-da-lei-de-importa%C3%A7%C3%A3o-de-carros)

## Get an Angola Quote With the Numbers Confirmed

Tell us the model, quantity and destination port. We return an itemised quote — vehicle, inland transport, export handling, documentation and freight stated separately as EXW, FOB or CIF — with the Angolan duty position confirmed by a local agent rather than estimated.

**Talk to us now:** WhatsApp [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%27d%20like%20an%20Angola%20quote) or [request an Angola quote](/contact/quote/?market=angola).`,
    faqs: [
      { q: 'How old can a used car be to import into Angola?', a: 'Five years for light vehicles, counted from the date of first registration rather than manufacture, under Article 17(2) of Decreto Presidencial 155/20. Heavy vehicles are capped at eight years, heavy vehicles used for collective passenger transport at five, and motorcycles at three. Older figures of three or six years come from Decreto 135/10 and 161/18, both superseded in 2020.' },
      { q: 'Is Jetour really the best-selling brand in Angola?', a: 'No. That claim traces to a March 2025 Jetour press release whose actual wording is narrower: leadership in the SUV segment since 2021, with no units or percentage given. Both independent 2025 datasets put Suzuki clearly first overall at roughly 31% share, with Toyota second and Chery the highest-ranked Chinese brand at fourth on 270 units. Jetour does not appear in either top ten, although its Angolan retail network of seven-plus showrooms is real and verifiable.' },
      { q: 'Does the five-year rule mean I should ship new vehicles to Angola?', a: 'In most cases yes. A five-year cap counted from first registration leaves very little usable used inventory, which is why Angola behaves differently from Ghana at fifteen years or Kenya at eight. It also explains why China was the largest single origin for Angolan vehicle imports in the first half of 2024 at 2,148 of 8,207 units — new Chinese vehicles fit a market where used ones largely cannot.' },
      { q: 'What duty will I pay on a vehicle imported into Angola?', a: 'We do not publish an Angolan duty figure because we have not found a schedule we can trace to an authority and stand behind, and we would rather say that than guess. In practice the binding constraint in Angola is usually foreign exchange and letter-of-credit access rather than the duty rate itself. Send us the model and destination and we will have the current stack confirmed by a licensed Angolan clearing agent before quoting.' },
      { q: 'How big is Angola\'s vehicle market?', a: 'Small and volatile. New-vehicle sales were 6,175 units in 2025 per the ACETRO dealers\' association, or 8,141 on a broader independent count, against 40,686 units in 2014 — roughly 15 to 20% of the peak. The direction is positive, with ACETRO recording growth of 37.7% in 2025 and light passenger vehicles up 49%, but total imports had fallen 66% year on year in the first half of 2024. Plan for swings.' },
    ],
    related: ['import-chinese-cars-to-ghana', 'import-cars-from-china-to-nigeria-2026', 'import-cars-from-china-to-kenya-2026'],
  },
  'import-chinese-cars-to-ghana': {
    slug: 'import-chinese-cars-to-ghana', category: 'market', categoryLabel: 'Market & Import',
    title: 'Import Cars from China to Ghana (2026): the 15-Year Rule, CoC and Real Duty Stack',
    seoTitle: 'Import Cars from China to Ghana (2026): Duty & Age Rule',
    excerpt: 'Ghana\'s vehicle import rules changed in August 2026 — 15-year age limit from 1 October, mandatory pre-shipment Certificate of Conformance, and a duty stack where powertrain matters more than FOB price.',
    expertInsight: 'Ghana\'s used-vehicle rules changed twice in 2026 and the number most importers still quote is wrong: the age limit is 15 years from 1 October 2026, not ten, and from that date every used unit needs a Certificate of Conformance issued by a GSA-approved inspector in the country of origin, before shipment. On cost, the decisive variable is powertrain rather than FOB price — a petrol SUV falls in a 35-45% duty band set by engine size while a BEV or PHEV has carried a reduced 5-15% rate, a gap worth six to eight thousand dollars on a single 20,000 USD unit. That EV advantage rides on a government incentive written for public-transport vehicles, so confirm your unit\'s classification before quoting a customer, not after.',
    hero: '/images/vehicles/evautopro-geely-coolray-01.webp', date: '2026-09-11', readMin: 9,
    body: `## What Changes on 1 October 2026

The Ghana Standards Authority issued a new Public Notice on 13 August 2026 setting out how Ghana's vehicle standards will be enforced from **1 October 2026**. It replaces the notice issued weeks earlier, and it changed the single number every importer quotes.

**The age limit is 15 years, not 10.** An earlier notice would have barred used vehicles older than ten years from the same date. The 15-year threshold supersedes it. If your supplier or clearing agent is still working to a 10-year rule, they are working from a withdrawn document.

Also prohibited from 1 October, regardless of age:

- Vehicles **submerged in water or flood-damaged**
- **Burnt or fire-damaged** vehicles
- Vehicles with **chassis or safety-cage damage** — broken, cracked, bent or twisted
- Vehicles **assembled from spare parts**
- Vehicles **without a speedometer reading in km/h**

**Transition:** units shipped before 1 October 2026 are exempt even if they arrive later, and vehicles already in Ghana are exempt. The shipping date is what counts, not the arrival date — get the bill of lading date documented.

## The Right-Hand-Drive Question — Sources Disagree, So Confirm in Writing

The right-hand-drive question for Ghana is the trap that can strand a whole shipment, and we are not going to pretend it is settled.

Some reporting of the August notice states that **right-hand-drive vehicles are now permitted** under a government-regulated conversion regime with designated conversion centres. Other coverage of the same notice states that **originally manufactured right-hand-drive vehicles remain prohibited**.

Both readings are circulating in Ghanaian media. We have not been able to reconcile them from a single authoritative text, and we will not guess on a point where being wrong means a container that cannot clear.

**What to do:** before you buy a single RHD unit for Ghana, get written confirmation from the GSA or your licensed clearing agent covering your specific HS code and shipping date. For China-sourced vehicles this is usually moot — Chinese factory production for export is overwhelmingly left-hand drive, which is one quiet advantage of sourcing new from China rather than used from Japan or the UK.

## Pre-Shipment Inspection Is the New Hard Gate

From 1 October, every used vehicle must be inspected **in the country of origin, before shipment**, by a GSA-approved third-party inspection body, which issues a **Certificate of Conformance (CoC)**.

That reverses the old order of operations. Inspection used to be something that happened after arrival. Now a unit that ships without a CoC is a unit that may not be allowed to land.

Two further requirements sit alongside it:

- **Importers and dealers must register** with the GSA Vehicle Homologation Unit
- **New models require homologation**, and the minimum emissions standard is **Euro 2**

The legal basis is Section 61 of Act 891 as amended by the Customs (Amendment) Act 2020 (Act 1014), operating against standard **GS 4510:2022**, which Ghana notified to the WTO in April 2022.

Worth knowing for context: Act 1014 originally banned vehicles over ten years old and salvaged vehicles back in 2020, but implementation was **suspended in September 2020** after trader pressure and never took effect. The 2026 notices are the enforcement framework that was missing for six years. Treat this one as real.

## The Cost Stack

Ghana assesses on **CIF value**, and the duty band for combustion vehicles is set by engine size.

| Charge | Rate | Calculated on |
|---|---|---|
| Import duty — petrol / diesel / hybrid | **35–45%** (band by engine size) | CIF value |
| Import duty — BEV / PHEV under the EV incentive | **5–15%** | CIF value |
| VAT | 17.5% | CIF plus duty and levies |
| NHIL | 2.5% | CIF plus duty and levies |

Two honest caveats on this table. First, the EV incentive rate is a government policy that has been narrowed before — Ghana's 2024 budget waiver was written for **public transport** vehicles (buses, tro-tros, taxi sedans) and explicitly excludes fully-built electric cars for personal use. Confirm which side of that line your unit falls on before you quote a retail customer. Second, Ghana applies an **over-age penalty on top of normal duties** for older units, and the Ghana Revenue Authority does not publish a codified schedule — it is assessed case by case in ICUMS. Ask your agent for the actual figure on your model year rather than working from a table you found online.

## Worked Example

A new Chinese SUV at **USD 20,000 FOB**, with USD 1,500 freight and USD 200 insurance, gives a CIF of **USD 21,700**.

- As a **petrol SUV** at the 35–45% band: duty USD 7,595–9,765, then VAT and NHIL on the total. Landed estimate roughly **USD 33,600–36,000**.
- As a **BEV** at the 5–15% incentive band: duty USD 1,085–3,255. Landed estimate roughly **USD 27,300–29,900**.

That gap — six to eight thousand dollars on the same shipment — is the whole commercial case for taking a Chinese BEV or EREV into Ghana rather than an equivalent petrol SUV. It also rides entirely on an incentive that can be changed in a budget statement, which is why we confirm the rate before quoting, not after.

Run your own numbers on our [landed-cost calculator](/tools/import-cost-calculator/?country=ghana) — every rate carries the source we took it from and the date we last checked it.

## Why Chinese Brands Are Already Winning Here

Ghana has the strongest Chinese-brand penetration of any West African market we track. In the 2025 new-vehicle top ten, **five models were Chinese**: Haval Jolion, Geely Coolray, Jetour T2, Great Wall Poer and MG ZS.

The pattern behind that is worth copying. Ghana's Chinese brands sit inside the **established distributor houses** rather than standalone Chinese-owned entities — Geely with Japan Motors Trading (which assembles the Coolray locally), Changan with Automobile Industries Ltd under the Stallion Group. Service networks and parts channels came with the franchise. That is the opposite of the model used in Nigeria, and it is a large part of why Chinese cars convert in Ghana.

Note the scale honestly: Ghana's **new** vehicle market was only **6,523 units in 2025**, down 60% year on year. More than 90% of the roughly 100,000 vehicles imported annually are used. The new-car market is small and volatile; the used and near-new segments are where the volume is.

## Step-by-Step Process

1. **Confirm the rules for your shipping date** — age limit, RHD status and CoC requirement, in writing from your clearing agent
2. **Send us the model, quantity and destination port** (Tema or Takoradi) — we come back within 24 hours
3. **Proforma invoice and 30% T/T deposit**; we invoice in USD because Cedi movement can erase a margin faster than duty does
4. **Pre-shipment inspection and CoC** by a GSA-approved body, in China, before loading
5. **Shipping** — container or RoRo, roughly 28–40 days to Tema
6. **Clearance** — duty band, VAT and NHIL assessed on CIF in ICUMS
7. **Delivery** — Tema to Accra, Kumasi or Tamale

## Documents You Need

Commercial invoice · packing list · bill of lading · certificate of origin · **Certificate of Conformance from a GSA-approved inspector** · GSA homologation for new models · importer registration with the GSA Vehicle Homologation Unit.

## Common Traps

**Working from the 10-year rule.** It was withdrawn. The threshold is 15 years from 1 October 2026.

**Assuming the EV rate applies to a private car.** The published waiver was written for public-transport vehicles. Get your unit's classification confirmed.

**Shipping before the CoC exists.** From 1 October the inspection happens in the country of origin. A unit loaded without one is a risk you cannot fix at Tema.

**Quoting a landed price in Cedi weeks ahead.** Invoice in USD and back first orders with a letter of credit.

**Assuming local assembly still carries the VAT break.** The 20% VAT waiver on locally assembled vehicles was **removed at the start of 2026**, and assemblers have been lobbying publicly for its restoration. Do not build a business case on it without checking its current status.

## Confirm Before You Order

Ghana changed this framework twice in 2026 and suspended a near-identical rule in 2020. Rates and thresholds in this guide were checked on 11 September 2026 against the sources below. Have your clearing agent confirm the full stack in writing for your model year, HS code and shipping date before you price a unit.

**Sources & further reading:** [Ghana Standards Authority public notice coverage — Graphic Online](https://www.graphic.com.gh/news/general-news/ghana-standards-authority-to-strictly-enforce-guidelines-on-importation-of-used-vehicle-october-1-2026.html) · [Citi Newsroom — no more used vehicles 15 years and older from 1 October](https://www.citinewsroom.com/2026/08/no-more-importation-of-used-vehicles-15-years-and-older-from-october-1/) · [Ghana Revenue Authority — Customs Division](https://gra.gov.gh/customs/)

## Lock In Today's Numbers Before They Move Again

Send us the model, quantity and destination port and we return an itemised quote — vehicle, inland transport, export handling, documentation and freight stated separately as EXW, FOB or CIF, so you can see exactly what is and is not included before any deposit.

**Talk to us now:** WhatsApp [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%27d%20like%20a%20Ghana%20landed-cost%20quote) or [request a Ghana quote](/contact/quote/?market=ghana).`,
    faqs: [
      { q: 'Is the Ghana used-car age limit 10 years or 15 years?', a: 'Fifteen. The Ghana Standards Authority notice of 13 August 2026 sets the limit at 15 years from 1 October 2026, superseding an earlier notice that would have set it at ten. Vehicles shipped before 1 October are exempt even if they arrive later, and vehicles already in Ghana are exempt. If a supplier or agent quotes you the 10-year rule they are working from a withdrawn document.' },
      { q: 'Can I import a right-hand-drive vehicle into Ghana in 2026?', a: 'Coverage of the August 2026 notice conflicts on this point: some reporting says right-hand-drive vehicles are permitted under a regulated conversion regime with designated conversion centres, other reporting says originally manufactured right-hand-drive vehicles remain prohibited. We cannot reconcile the two from an authoritative text, so get written confirmation from the GSA or your clearing agent for your HS code and shipping date before buying. For China-sourced vehicles the question is usually moot, since export production is overwhelmingly left-hand drive.' },
      { q: 'What is the Certificate of Conformance and when do I need it?', a: 'From 1 October 2026 every used vehicle must be inspected in the country of origin, before shipment, by a GSA-approved third-party inspection body, which issues the Certificate of Conformance. This reverses the old sequence where inspection happened after arrival. A unit that ships without a CoC may not be allowed to land, and it is not a problem you can fix at Tema.' },
      { q: 'How much duty will I pay on a Chinese car in Ghana?', a: 'Duty is assessed on CIF value. Petrol, diesel and hybrid vehicles fall in a 35-45% band set by engine size; battery-electric and plug-in hybrids have carried a reduced 5-15% rate under the government EV incentive. VAT of 17.5% and NHIL of 2.5% then apply on CIF plus duty and levies. Ghana also applies an over-age penalty on older units that the GRA does not publish as a codified schedule, so ask your agent for the figure on your specific model year.' },
      { q: 'Which Chinese models actually sell in Ghana?', a: 'Five Chinese models made Ghana\'s 2025 new-vehicle top ten: Haval Jolion, Geely Coolray, Jetour T2, Great Wall Poer and MG ZS. The common factor is distribution — Ghana\'s Chinese brands sit inside established distributor houses such as Japan Motors (Geely, which assembles the Coolray locally) and the Stallion Group\'s Automobile Industries (Changan), so service and parts came with the franchise.' },
    ],
    related: ['import-cars-from-china-to-nigeria-2026', 'import-cars-from-china-to-kenya-2026', 'bev-vs-phev-vs-erev-vs-hybrid-which-to-import'],
  },
  'mg-zs-vs-geely-coolray-africa': {
    expertInsight: 'In our experience the real decision here is capital allocation, not the spec sheet: both models run the same 1.5T turbo, so dealers over-index on the 177PS versus 156PS and the screen size when the number that actually moves the business is the FOB gap. At $9,000 to $13,500 the X50 lets a first-time dealer float more units and turn inventory faster to establish demand, while the Coolray at $15,200 to $18,800 only earns its premium once you have a proven base that will pay for its Volvo-platform resale story. One thing most buyers miss is that the X50 is export-only, so there is no China home-market price for customers to anchor against, which leaves you more room to set your own retail than the Coolray does.',
    slug: 'mg-zs-vs-geely-coolray-africa', category: 'product', categoryLabel: 'Model Comparison',
    title: 'Jetour X50 vs Geely Coolray: Which Small SUV Fits Africa Better?',
    excerpt: 'Two compact SUV options from our export catalog for African markets — budget-focused Jetour X50 vs premium-positioned Geely Coolray. Detailed comparison.',
    hero: '/images/vehicles/evautopro-geely-coolray-01.webp', date: '2026-05-12', readMin: 5,
    body: `## Two Compact SUVs, Two Different African Market Strategies

The [Jetour X50](/cars/jetour-x50/) and [Geely Coolray](/cars/geely-coolray/) are both compact SUVs in our export catalog, but they target different price points and buyer segments.

## Quick Compare

**Jetour X50**: $9,000-13,500 FOB. 1.5T turbo, 115kW/156PS/230N·m, 6-speed wet DCT. Export-only model (rebadged Soueast DX5, Soueast and Jetour are sibling brands under Chery Holding).
**Geely Coolray**: $15,200-18,800 FOB. 1.5T turbo, 177PS, 7-speed DCT. Volvo CMA platform (jointly developed with Volvo Cars).

## Engine + Drivetrain

X50: 1.5T turbo, 156PS. Simpler 6-speed wet DCT. Confirmed on-lot in UAE, Saudi Arabia, Kazakhstan, Panama, Chile, Philippines, Malaysia.
Coolray: 1.5T turbo, 177PS — more power. Modern 7-speed DCT. Volvo-developed platform.

## Platform + Safety

X50: 6 airbags (front + side + full-length curtain), 360° camera, L1 driver assist (blind spot, lane change assist, rear cross-traffic alert).
Coolray: Volvo CMA platform, European safety standards heritage.

## Pricing Math for African Dealer

**X50**: Lower FOB means lower retail and easier entry for budget-conscious markets — the tradeoff is a smaller screen (10.25" vs Coolray's larger display) and simpler feature set.
**Coolray**: Higher FOB but Volvo-platform positioning supports premium pricing and better unit margin for established dealers.

## EV Auto Pro Supply

Both models are in our standing export catalog — [X50](/cars/jetour-x50/) and [Geely Coolray](/cars/geely-coolray/). Contact us for current stock and lead times for your target market.`,
    faqs: [
      { q: 'Which has better resale value?', a: 'Coolray tends to hold value better due to Volvo-platform positioning. X50 is priced to compete on entry cost, not resale premium.' },
      { q: 'Which fits a first-time African dealer better?', a: 'X50 — lower FOB means lower capital commitment and faster inventory turnover while you establish demand. Add Coolray once you have a proven customer base wanting a step up.' },
    ], related: ['geely-coolray-export-deep-dive', 'jetour-t2-vs-geely-coolray-africa'],
  },

  'bev-vs-phev-vs-erev-vs-hybrid-which-to-import': {
    slug: 'bev-vs-phev-vs-erev-vs-hybrid-which-to-import',
    category: 'guide', categoryLabel: 'Buyer Guide',
    title: 'BEV vs PHEV vs EREV vs Hybrid: Which Should You Import for Your Market? (2026 Dealer Guide)',
    seoTitle: 'BEV vs PHEV vs EREV vs Hybrid: Which to Import (2026)',
    excerpt: 'The right powertrain to stock depends on charging infrastructure and climate at your destination, not on which one is "best." Here is the decision framework, real spec comparison, and region-by-region fit.',
    expertInsight: 'For most Chinese-EV import markets, EREV outperforms pure BEV where charging infrastructure is still developing — it delivers full electric-driving character with zero range-anxiety risk. BEV wins where charging is reliable and running cost matters most; ICE and HEV still lead in markets with little to no charging network. Match the powertrain to the destination city, not the country average.',
    hero: '/images/faq-hero.webp',
    date: '2026-07-09 09:00:00', readMin: 11,
    body: `The right EV powertrain to import is not "the best one" — it is whichever one matches the charging infrastructure and climate at your destination. A BEV that sells well in the UAE's growing charging network can sit unsold in a market with patchy grid coverage, while an EREV that looks like a compromise on paper solves the exact anxiety that stops a hesitant buyer from signing. This guide breaks down all five powertrain types EV Auto Pro ships, when each one wins, and which of our in-stock models fit which market.

## The Five Powertrain Types, Defined

**BEV (Battery Electric Vehicle)** — no combustion engine at all, runs entirely on battery power, plugs in to recharge. Best fit: markets with reliable home or public charging and moderate climate. Zero tailpipe emissions, lowest running cost per km, but range and charging speed depend entirely on grid access.

![Deepal S05 battery-electric SUV — 510 km CLTC range, real production unit](/images/vehicles/evautopro-deepal-s05-appearance-01.webp)

**PHEV (Plug-in Hybrid Electric Vehicle)** — a combustion engine paired with a mid-sized battery (typically 15-35 kWh) that plugs in and covers daily driving on electricity alone, with the engine taking over for longer trips. Best fit: markets where charging exists but isn't universal — buyers get electric commuting most days with zero range anxiety on a road trip.

![Jetour T2 PHEV — 7-seat adventure SUV, 34.5 kWh battery, real production unit](/images/vehicles/evautopro-jetour-t2-appearance-02.webp)

**EREV (Extended-Range Electric Vehicle)** — drives like a BEV day-to-day (100% electric drive, no mechanical connection from engine to wheels), but carries a small combustion engine that only generates electricity to extend range once the battery runs low. Best fit: cold climates and markets with limited charging — buyers get a genuinely electric driving experience with none of the range anxiety.

![Deepal S07 EREV — 200 km CLTC electric range plus 1,000 km+ combined, real production unit](/images/vehicles/evautopro-deepal-s07-appearance-01.webp)

**HEV (Hybrid Electric Vehicle)** — a small battery (under 2 kWh) that recharges only through braking and the engine, never plugs in. Best fit: markets with no charging infrastructure at all, where the buyer wants better fuel economy than a pure ICE vehicle with zero behavior change required.

**ICE (Internal Combustion Engine)** — standard gasoline power, no electrification. Best fit: markets where fuel is cheap, charging is absent, and buyers prioritize lowest purchase price and universal parts/service availability.

## Which Powertrain Fits Which Market

| Powertrain | Best-Fit Market Conditions | Charging Dependency | Typical Buyer |
| --- | --- | --- | --- |
| BEV | Reliable home/public charging, moderate climate | High | Urban, environmentally motivated, lowest running cost priority |
| PHEV | Some charging access, mixed city/highway driving | Medium | Wants electric daily driving without range anxiety on trips |
| EREV | Cold climate, patchy or growing charging network | Low | Wants EV driving feel, cannot risk running out of charge |
| HEV | Little to no charging infrastructure | None | Wants better fuel economy, zero change in driving habits |
| ICE | Charging absent, fuel affordable, price-sensitive buyers | None | Lowest upfront cost, universal parts and service |

![Matrix chart: powertrain fit by market — EREV and ICE strong in cold CIS, PHEV and EREV strong in the Gulf, HEV and ICE strong in Africa](/images/news/powertrain-matrix.svg)

## Region-by-Region Fit

**Russia and Central Asia (cold climate, uneven charging build-out).** Battery range drops meaningfully in sub-zero temperatures, and public charging is concentrated in major cities. This is exactly why EREV performs well here — [Deepal S07](/cars/deepal-s07/) and [Deepal S09](/cars/deepal-s09/) give buyers real electric-driving character with a combustion engine as a safety net, so a cold snap or a trip outside city limits never strands the car. Straight ICE models remain the volume play for budget-conscious buyers — [Changan CS55 Plus](/cars/changan-cs55-plus/) is our fastest-moving model in the region for exactly that reason.

**Middle East and Gulf (hot climate, fast-growing but uneven charging network).** The Gulf's charging network is expanding quickly in the UAE and Saudi Arabia but is still inconsistent outside major cities, and extreme heat affects battery thermal management. EREV again solves the anxiety without asking the buyer to gamble on infrastructure that's still being built — the same logic that makes it a top seller for us in Russia applies here. PHEV models like the [Jetour T2](/cars/jetour-t2/) also perform well for buyers who want electric commuting with combustion-engine road-trip range.

**Africa (charging infrastructure still early-stage across most markets).** Outside a handful of major cities, public charging is minimal. HEV and ICE dominate for good reason — buyers need a vehicle that works identically to what they already know, with better fuel economy as the only change. This is where models like [Geely Coolray](/cars/geely-coolray/) do the heaviest volume.

**Latin America (mixed — strong in a few urban centers, thin elsewhere).** Similar logic to Africa outside major metro areas, with pockets (particularly Brazil's larger cities) where PHEV and BEV are becoming viable. Match the powertrain to the specific city or region you're importing into rather than treating the whole country as one market.

![Extended-range electric SUV driving on a snowy northern highway](/images/news/powertrain-2.webp)

## What's Actually in Stock

| Model | Powertrain | Battery | Electric Range | FOB (USD) | In Stock |
| --- | --- | --- | --- | --- | --- |
| [Deepal S05](/cars/deepal-s05/) | BEV | 56.1 kWh | 510 km CLTC | $19,200 - $24,500 | 15 units |
| [Jetour T2](/cars/jetour-t2/) | PHEV | 34.5 kWh | 137 km WLTP + ~1,000 km combined | $22,500 - $28,900 | 30 units |
| [Deepal S07](/cars/deepal-s07/) | EREV | 31.7 kWh | 200 km CLTC + 1,000 km+ combined | $24,800 - $32,500 | 18 units |
| [Deepal S09](/cars/deepal-s09/) | EREV | 42 kWh | 215 km CLTC + 1,000 km+ combined | $36,500 - $45,800 | 12 units |
| [Changan UNI-T](/cars/changan-uni-t/) | ICE | — | — | $13,800 - $17,200 | 45 units |
| [Changan CS55 Plus](/cars/changan-cs55-plus/) | ICE | — | — | $14,500 - $17,900 | 50 units |
| [Geely Coolray](/cars/geely-coolray/) | ICE | — | — | $15,200 - $18,800 | 28 units |
| [Geely Atlas](/cars/geely-atlas/) | ICE | — | — | $17,800 - $22,500 | 22 units |

We do not currently hold HEV models in ready stock. If a market you're stocking needs a self-charging hybrid, [send us your target model and destination](/contact/quote/) and we'll source it — we work with 15+ OEM brands beyond our ready-stock lineup.

![Battery-electric and hybrid Chinese SUVs lined up at an export yard, one charging](/images/news/powertrain-1.webp)

## Does Powertrain Type Affect Import Duty?

Often, yes — and the rules change faster than most buyer guides acknowledge. Kazakhstan is a concrete, current example: EVs still clear at 0% import duty under Kazakhstan's WTO commitments, but the country's duty-and-VAT-free EV quota was exhausted in October 2025, and VAT on vehicle imports rose to 16% from January 2026. A PHEV or EREV may be classified differently from a pure BEV in the same market, which changes the total landed cost math significantly.

**Don't assume your market's rules from a general guide — including this one.** Duty and VAT treatment by powertrain type varies by country and changes on government timelines outside anyone's control. Confirm current rates for your specific destination before finalizing an order; we track this for our active markets and will flag anything relevant when you request a quote.

## How to Decide

1. **Start with charging infrastructure at your specific destination city**, not the country average — a capital city and a secondary market in the same country can have completely different answers.
2. **Factor in climate** — cold climates lose meaningful BEV range in winter; extreme heat affects battery thermal management. Both push toward EREV or PHEV over pure BEV unless charging is genuinely reliable.
3. **Match to your buyer's actual driving pattern** — short urban commutes favor BEV/PHEV; long-distance or unpredictable routes favor EREV/HEV/ICE.
4. **Check current duty and VAT treatment** for your destination before pricing — see the section above.
5. **Consider mixing powertrains in one order.** A 40HQ container fits multiple models — many of our dealers stock an ICE volume model alongside one EREV or PHEV model to test electrified demand without betting the whole order on it.

## Get a Powertrain Recommendation for Your Market

Guessing wrong on powertrain is expensive — a container of the wrong technology sits unsold while a competitor with the right one turns their stock in weeks. You don't have to guess. Tell us your destination city, climate and buyer profile, and we'll recommend which of our in-stock BEV, PHEV, EREV or ICE models fits — with a landed-cost quote attached.

**Talk to us now:** WhatsApp [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%27d%20like%20powertrain%20recommendations%20for%20my%20market) or email [info@evautopro.com](mailto:info@evautopro.com) — we reply within 24 hours, usually faster.`,
    faqs: [
      { q: 'Which powertrain is best for cold-climate markets with limited charging infrastructure?', a: 'EREV. It drives like a full electric vehicle day-to-day but carries a small combustion engine purely to generate power once the battery runs low, so cold-weather range loss or a gap in the charging network never strands the buyer. Deepal S07 and Deepal S09 are our top-performing models for exactly this reason in Russia and Central Asia.' },
      { q: 'Does powertrain type affect import duty or VAT in CIS/Gulf markets?', a: 'Often, yes, and the rules change over time. Kazakhstan is a current example: EVs clear at 0% duty under WTO terms, but the duty-and-VAT-free quota was exhausted in October 2025 and VAT rose to 16% from January 2026. Confirm current treatment for your specific destination before finalizing an order — do not rely on a general guide for this.' },
      { q: 'Can I stock a mixed container of BEV and PHEV models?', a: 'Yes. A 40HQ container fits multiple models, and many dealers order one electrified model alongside a proven ICE volume seller to test demand without committing the whole order to a single powertrain.' },
      { q: 'What is the real-world range difference between EREV and PHEV?', a: 'PHEVs typically carry a smaller battery (15-35 kWh) with 30-50 km of pure electric range before the engine mechanically takes over. EREVs carry a similar-or-larger battery but the engine never mechanically drives the wheels — it only generates electricity — which usually gives a longer pure-electric range (150-215 km CLTC on our current models) with the combustion engine purely as a range extender rather than the primary driver.' },
      { q: 'Which EV Auto Pro models are ready stock in each powertrain category?', a: 'BEV: Deepal S05. PHEV: Jetour T2. EREV: Deepal S07 and Deepal S09. ICE: Changan UNI-T, Changan CS55 Plus, Geely Coolray, Geely Atlas. We do not currently hold HEV in ready stock but can source on request.' },
    ],
    related: ['jetour-t1-vs-t1-idm-ice-or-phev', 'nevo-a07-buying-guide-bev-vs-erev', 'can-you-drive-phev-without-charging'],
  },

  'import-cars-from-china-to-kazakhstan-2026': {
    slug: 'import-cars-from-china-to-kazakhstan-2026',
    category: 'market', categoryLabel: 'Market & Import',
    title: 'How to Import Cars from China to Kazakhstan (2026): Duty, VAT, Recycling Fee & Process',
    seoTitle: 'Import Cars from China to Kazakhstan (2026): Duty & VAT',
    excerpt: 'The rules changed hard in 2025–26: the EV duty-free quota is gone and VAT rose to 16%. Here is the current landed-cost math, document list, and step-by-step process for dealers importing from China.',
    expertInsight: 'Importing a car from China to Kazakhstan in 2026 costs duty (0% on EVs under WTO terms, 15% on combustion cars), 16% VAT from January 2026, and a power/age-based recycling fee — the EV duty-free quota that made this route especially cheap was exhausted in October 2025. Vehicles cleared at the 0% EV tariff cannot legally be re-exported to Russia or other EAEU states.',
    hero: '/images/vehicles/evautopro-geely-coolray-01.webp',
    date: '2026-07-09 11:00:00', readMin: 10,
    body: `Importing a car from China to Kazakhstan in 2026 means budgeting for four things: the customs duty (0% on electric vehicles under WTO terms, 15% on combustion cars for companies), 16% VAT from January 2026, the recycling fee (утильсбор), and — for combustion engines — excise. The single biggest change dealers miss is that Kazakhstan's duty-and-VAT-free EV quota was exhausted in October 2025, so an electric car no longer clears free. This guide breaks down the real landed cost, the documents you need, and the route from a Chinese port to Almaty.

## What Changed in 2025–26

Kazakhstan spent two years as one of the most attractive EV import markets in the region — a quota let the first 15,000 electric vehicles in at 0% duty and 0% VAT. That window is now closed:

- **The 15,000-unit EV quota was exhausted around 15 October 2025.** After it, VAT applies to electric vehicle imports.
- **VAT rose to 16% from 1 January 2026** across vehicle categories (it was 12%).
- **The 0% customs tariff on EVs still applies** under Kazakhstan's WTO commitments — but only if the vehicle stays in Kazakhstan.

That last point is the trap most guides skip.

![Passenger cars secured on an export block train bound for Central Asia](/images/news/kazakhstan-1.webp)

## The "Kazakhstan-Only" Rule on 0%-Tariff Cars

A vehicle brought in at the 0% WTO tariff **cannot be re-exported to other EAEU countries** (Russia, Belarus, Armenia, Kyrgyzstan), and this clause is strictly enforced. If your plan was to clear cars cheaply in Kazakhstan and move them to Russia, that backdoor is closed. Import for the Kazakhstan market, not as a transit hack.

## The Four Cost Components

| Cost | Electric vehicle (BEV) | Combustion car (company import) |
| --- | --- | --- |
| Customs duty | 0% (WTO, stays in KZ) | 15% ad valorem |
| VAT (from Jan 2026) | 16% | 16% |
| Recycling fee (утильсбор) | 50 MRP × EV coefficient | 50 MRP × coefficient (by engine volume & age) |
| Excise | Exempt | By engine displacement (cm³) |

**MRP** is Kazakhstan's Monthly Calculation Index, reset annually — confirm the current-year value before you price, because the recycling fee moves with it. Individuals importing for personal use pay a combined customs payment (СТП) calculated per cm³ of engine volume instead of the company duty structure.

## Worked Example — Landed Cost of a BEV

Take a [Deepal S05](/cars/deepal-s05/) (battery-electric compact SUV) at an FOB China price around $19,200:

![Deepal S05 interior — 14.6-inch floating touchscreen, real production unit](/images/vehicles/evautopro-deepal-s05-console-01.webp)

| Line item | Approx. (USD) |
| --- | --- |
| FOB China | 19,200 |
| Ocean/rail freight + insurance to KZ | ~2,000 |
| Customs duty (0%, BEV under WTO) | 0 |
| VAT 16% (on CIF + duty) | ~3,390 |
| Recycling fee (EV coefficient) | confirm current MRP |
| **Indicative landed, before recycling fee** | **~24,600** |

![Chart: landed-cost breakdown of a battery-electric Deepal S05 to Kazakhstan — FOB, freight and 16% VAT totalling about $24,590 before the recycling fee](/images/news/kazakhstan-cost.svg)

A combustion equivalent like the [Changan CS55 Plus](/cars/changan-cs55-plus/) (~$14,500 FOB) carries the 15% duty and engine-based excise on top, so run the math per powertrain — the cheaper FOB doesn't always win once duty and excise are added. Not sure which powertrain fits Kazakhstan's climate and charging reality? See our guide on [which powertrain to import for your market](/news/bev-vs-phev-vs-erev-vs-hybrid-which-to-import/).

![Changan CS55 Plus — Changan's best-selling export SUV, real production unit](/images/vehicles/evautopro-changan-cs55-plus-appearance-01.webp)

## Step-by-Step Process

1. **Confirm the model and powertrain** for the Kazakhstan market, and get a firm FOB/CIF quote.
2. **Sign the contract and pay the deposit** (T/T 30% is standard; L/C at sight accepted).
3. **Pre-shipment inspection** — every unit is inspected, photographed and documented before loading.
4. **Ship via the Khorgos land border or block train** to Almaty / Aktau — the block-train route is usually the most economical for Central Asia and avoids sea freight entirely.
5. **Customs clearance in Kazakhstan** — declare, pay duty (0% BEV / 15% ICE), 16% VAT, recycling fee and any excise; register the vehicle.
6. **Delivery** to your city.

We handle the China-side export and documentation; a local broker or your own team handles Kazakhstan clearance, and we can recommend partners.

![Imported vehicles at a customs clearance yard in Kazakhstan](/images/news/kazakhstan-2.webp)

## Documents You Need

- Commercial Invoice and Packing List
- Bill of Lading / rail waybill (CMR for truck)
- Certificate of Origin
- Export declaration (China side)
- Certificate of Conformity / EAC where required
- Vehicle passport / SBKTS for registration in Kazakhstan

![Container gantry cranes at the Khorgos dry port on the China–Kazakhstan border](/images/news/kazakhstan-3.webp)

## Common Traps

- **Assuming EVs still clear free.** The quota is gone; budget 16% VAT.
- **Planning to re-export to Russia.** The 0%-tariff Kazakhstan-only clause blocks it.
- **Forgetting the recycling fee.** It's tied to the current MRP and engine/age coefficient — confirm it before quoting a retail price.
- **Using an old customs calculator.** Rates changed in October 2025 and January 2026; verify against current figures for your exact model and date.

## Confirm Before You Order

Duty, VAT and the recycling fee in Kazakhstan changed twice in the last year and can change again on government timelines. Treat this guide as orientation, not a final quote — confirm current rates for your specific model and import date before finalizing. We track the numbers for our active [Kazakhstan buyers](/markets/kazakhstan/) and will flag anything relevant with your quote.

**Sources & further reading:** [U.S. International Trade Administration — Kazakhstan Import Tariffs](https://www.trade.gov/country-commercial-guides/kazakhstan-import-tariffs) · [PwC Tax Summaries — Kazakhstan, Other Taxes](https://taxsummaries.pwc.com/kazakhstan/corporate/other-taxes). Always confirm current figures with Kazakhstan customs (КГД) or a licensed broker before ordering.

## Lock In Today's Numbers Before They Move Again

Kazakhstan's rules have already changed twice in the last year — the quota closed, then VAT rose. Waiting rarely makes the math better. If Almaty or Aktau is your market, send us your target model and quantity and we'll return a full landed-cost quote — FOB, freight, duty and current VAT — so you're pricing against real numbers, not last year's.

**Talk to us now:** WhatsApp [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%27d%20like%20a%20Kazakhstan%20landed-cost%20quote) or email [info@evautopro.com](mailto:info@evautopro.com) — we reply within 24 hours, usually faster.`,
    faqs: [
      { q: 'Do electric cars still clear duty-free in Kazakhstan in 2026?', a: 'The 0% customs tariff still applies to EVs under Kazakhstan\'s WTO commitments if the vehicle stays in the country, but the duty-and-VAT-free quota was exhausted around 15 October 2025, and VAT rose to 16% from 1 January 2026. So an EV is no longer fully free — budget the 16% VAT plus the recycling fee.' },
      { q: 'Can I import a car cheaply into Kazakhstan and move it to Russia?', a: 'No. A vehicle cleared at the 0% WTO tariff carries a "Kazakhstan-only" clause and cannot be re-exported to other EAEU countries (Russia, Belarus, Armenia, Kyrgyzstan). It is strictly enforced. Import for the Kazakhstan market, not as transit.' },
      { q: 'What is the recycling fee (утильсбор) and how is it calculated?', a: 'It is calculated as 50 MRP multiplied by a coefficient that depends on engine volume and vehicle age, with a separate coefficient for electric vehicles. MRP (the Monthly Calculation Index) resets each year, so confirm the current value before pricing.' },
      { q: 'What is the cheapest way to ship a car from China to Kazakhstan?', a: 'For Central Asia the block train via the Khorgos border to Almaty or Aktau is usually the most economical option and avoids sea freight. Truck and container are also available. We quote the current lane rate with your order.' },
      { q: 'Which Chinese models are best for Kazakhstan?', a: 'It depends on climate and charging access — EREV and ICE models handle cold winters and thin charging networks well, while BEVs suit the major cities. Ask us for a stock list matched to your region and we\'ll include landed-cost math.' },
    ],
    related: ['volkswagen-china-export-program-explained', 'bev-vs-phev-vs-erev-vs-hybrid-which-to-import', 'geely-coolray-export-deep-dive'],
  },

  'import-cars-from-china-to-russia-2026-recycling-fee': {
    slug: 'import-cars-from-china-to-russia-2026-recycling-fee',
    category: 'market', categoryLabel: 'Market & Import',
    title: 'Importing Cars from China to Russia in 2026: The Recycling Fee Reform and the 160 HP Line',
    seoTitle: 'Import Cars from China to Russia (2026): Recycling Fee',
    excerpt: 'Russia now ties the recycling fee (утильсбор) to engine power, with the preferential rate kept only up to 160 hp. Here is what that means for landed cost, and where the popular Chinese SUVs actually sit.',
    expertInsight: 'Since December 2025, Russia\'s vehicle recycling fee scales with engine power, and the preferential rate applies only up to 160 hp — above that line the fee rises sharply on top of the existing 15% import tariff and VAT. Nearly every popular Chinese export SUV (177–462 PS) sits above that line, so the fee must be modelled per model, not assumed from FOB price alone.',
    hero: '/images/vehicles/evautopro-changan-uni-t-01.webp',
    date: '2026-07-08 10:00:00', readMin: 9,
    body: `Russia's recycling fee (утильсбор) is now the single number that decides whether a Chinese car pencils out for import. From December 2025 the fee is tied to engine power on a progressive scale, and the preferential rate is kept only for cars up to 160 horsepower. Above that line the fee climbs steeply — on top of the 15% import tariff and VAT. For dealers importing from China, the model you choose, and specifically its power output, now drives the landed cost more than the FOB price does.

## What Changed

Russia has been raising the recycling fee in steps since 2024, and the 2026 reform sharpened it:

- **The fee is now tied to engine power (hp), on a progressive scale** (from December 2025), not just engine volume.
- **The preferential rate is retained only for cars up to 160 hp.** Above that, the fee rises sharply.
- **Annual indexation of 10–20%** continues on top, by vehicle category.
- This sits **on top of the 15% import tariff** and VAT.

The stated goal is to make local assembly more attractive than direct import — so the reform is designed to raise the cost of bringing finished cars in.

![Roll-on roll-off car carrier vessel loaded with vehicles at port](/images/news/russia-1.webp)

## Why the 160 HP Line Matters for Chinese SUVs

Most popular Chinese SUVs produce well over 160 hp. That puts them above the preferential band, where the recycling fee is highest. Here is where our current lineup actually sits (metric PS is close to hp — 160 hp ≈ 162 PS):

| Model | Power | Above the 160 hp band? |
| --- | --- | --- |
| [Geely Coolray](/cars/geely-coolray/) | 177 PS | Yes (just over) |
| [Changan UNI-T](/cars/changan-uni-t/) | 188 PS | Yes |
| [Changan CS55 Plus](/cars/changan-cs55-plus/) | 188 PS | Yes |
| [Geely Atlas](/cars/geely-atlas/) | 218 PS | Yes |
| [Deepal S05](/cars/deepal-s05/) | 218 PS | Yes |
| [Deepal S07](/cars/deepal-s07/) | 252 PS | Yes |
| [Jetour T2](/cars/jetour-t2/) | 462 PS | Yes |
| [Deepal S09](/cars/deepal-s09/) | 462 PS | Yes |

The honest takeaway: the current export-favourite SUVs all sit above the preferential line. That is not unique to any one brand — it reflects how modern turbocharged and electrified Chinese SUVs are specced. It means the recycling fee is a real cost line for all of them, and it should be modelled per unit before you commit to a container.

![Chart: Chinese SUV engine power in PS versus Russia's 160 hp recycling-fee preferential line — every current model sits above it](/images/news/russia-160hp.svg)

![Changan CS55 Plus — Changan's fastest-moving volume SUV in Russia, real production unit](/images/vehicles/evautopro-changan-cs55-plus-appearance-02.webp)

![Deepal S09 flagship EREV — 462 PS, real production unit](/images/vehicles/evautopro-deepal-s09-appearance-01.webp)

## What This Means for Your Landed Cost

Three practical consequences:

1. **Budget the fee explicitly, per model.** Because it scales with power, a 462 PS flagship carries a very different fee from a 177 PS compact — the gap can outweigh differences in FOB price.
2. **Compare on landed cost, not FOB.** A cheaper sticker price above 160 hp can land higher than a slightly pricier lower-power car. Run the full math.
3. **The fee hits every importer equally.** Chinese brands still hold the majority of Russia's market. The reform raises everyone's cost, so your competitiveness is relative — the dealers who model the fee accurately and price for it keep their margin; the ones who don't get squeezed.

## Should You Still Import to Russia?

Yes — with eyes open. Chinese vehicles continue to dominate Russian sales, and demand is real. The change is not a ban; it is a cost increase aimed at favouring local assembly. What it rewards is precision: pick models deliberately, model the recycling fee for each one before ordering, and price your retail to absorb it. Guessing is what loses money now.

![Rows of new Chinese SUVs in a snow-dusted dealer inventory yard](/images/news/russia-2.webp)

Not sure which models and powertrains fit Russia's cold climate and this cost structure? See our guide on [which powertrain to import for your market](/news/bev-vs-phev-vs-erev-vs-hybrid-which-to-import/), or send your target city and volume for a landed-cost breakdown.

## Confirm Before You Order

Russia's recycling fee has changed several times and is indexed annually — the exact figure for a given model and date moves. Treat this as orientation, not a final quote. We track current rates for our active [Russia buyers](/markets/russia/) and include the fee in the landed-cost math with every quote.

**Sources & further reading:** [The Moscow Times — importers rush to beat the recycling-fee hike](https://www.themoscowtimes.com/2025/11/17/thousands-of-car-carriers-backed-up-at-russias-borders-as-importers-rush-to-beat-fee-hike-a91137) · [Interfax — recycling fee to rise for cars over 160 hp](https://interfax.com/newsroom/top-stories/112438/). Confirm the exact current coefficient for your model and date before pricing.

## Model Your Exact Fee Before You Order

The queues at Russia's borders in late 2025 were dealers who waited too long to model this fee — don't repeat that scramble. Send us your target model and volume and we'll return the full landed cost, recycling fee included, calculated against current rates rather than a guess.

**Talk to us now:** WhatsApp [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%27d%20like%20a%20Russia%20landed-cost%20quote%20including%20recycling%20fee) or email [info@evautopro.com](mailto:info@evautopro.com) — we reply within 24 hours, usually faster.`,
    faqs: [
      { q: 'How is Russia\'s recycling fee calculated in 2026?', a: 'Since December 2025 it is tied to engine power on a progressive scale, with the preferential (lower) rate kept only for cars up to 160 hp. Above 160 hp the fee rises sharply. It is indexed 10–20% annually and sits on top of the 15% import tariff and VAT.' },
      { q: 'Do most Chinese SUVs fall under the 160 hp preferential band?', a: 'No. Most modern Chinese SUVs — including the popular export models — produce well over 160 hp (typically 177–260 PS, and much higher for PHEV/EREV flagships), which places them above the preferential band where the fee is highest. Budget the fee explicitly per model.' },
      { q: 'Is it still worth importing Chinese cars to Russia in 2026?', a: 'Yes, with careful cost modelling. Chinese brands still hold the majority of Russian car sales and demand is strong. The recycling fee reform raises cost for everyone importing finished cars, so competitiveness is relative — model the fee per unit and price retail to absorb it.' },
      { q: 'Does the recycling fee apply to electric vehicles too?', a: 'Yes, the recycling fee applies across categories, with the scale tied to the vehicle. Confirm the current coefficient for the specific model and date before pricing, as rates are indexed and have changed repeatedly.' },
      { q: 'Can EV Auto Pro include the recycling fee in a quote?', a: 'We track current Russia rates and include the recycling fee in the landed-cost math with every quote. Send your target model, city and volume and we\'ll break it down.' },
    ],
    related: ['bev-vs-phev-vs-erev-vs-hybrid-which-to-import', 'top-7-chinese-suv-for-russia-2026', 'import-cars-from-china-to-kazakhstan-2026'],
  },

  'how-to-verify-a-chinese-car-exporter-before-you-pay': {
    slug: 'how-to-verify-a-chinese-car-exporter-before-you-pay',
    category: 'guide', categoryLabel: 'Buyer Guide',
    title: 'How to Verify a Chinese Car Exporter Before You Pay (2026 Dealer Checklist)',
    seoTitle: 'How to Verify a Chinese Car Exporter Before You Pay',
    excerpt: 'Before you wire a deposit to a Chinese car supplier, run these seven checks. They separate a MOFCOM-authorized exporter from a grey-market reseller — and protect your money.',
    expertInsight: 'A legitimate Chinese car exporter can produce a MOFCOM authorized-exporter licence number, invoices from a company bank account matching that same registered name, and offers pre-shipment photo/video inspection as standard — a grey-market reseller usually fails at least one of these. The single biggest red flag is a mismatch between the invoicing company and the bank account receiving payment.',
    hero: '/images/news/russia-1.webp',
    date: '2026-07-07 10:00:00', readMin: 9,
    body: `Before wiring a deposit to any Chinese car exporter, verify seven things: their MOFCOM export licence, an OEM authorization or dealer channel, the company registration behind the bank account, a pre-shipment inspection commitment, the full export document set, realistic payment terms, and traceable references. The single biggest loss in this trade is a deposit sent to a company that turns out to be a grey-market reseller — or not a company at all. This checklist is how a professional importer avoids that.

## The Fastest Signal: Authorized Exporter Status

China requires anyone exporting passenger vehicles to hold **MOFCOM authorized exporter registration**. A legitimate exporter can show you that registration number, and you can verify it through the Chinese embassy or consulate in your country. Grey-market resellers — who buy from domestic dealers and ship without authorization — cannot. Ask for it first; if the answer is vague, stop there.

## The 7-Point Verification Checklist

| # | Check | What to ask for | Red flag |
| --- | --- | --- | --- |
| 1 | Export licence | MOFCOM authorized exporter certificate + number | "We don't need one" / can't produce it |
| 2 | OEM channel | Dealer authorization or a named OEM supply relationship | Claims to sell every brand with no proof of any |
| 3 | Company identity | Business licence; the name must match the bank account | Bank account is a personal name, not the company |
| 4 | Inspection | Written commitment to pre-shipment photo & video PDI | Refuses inspection or "trust us" only |
| 5 | Documents | Sample Invoice, Packing List, B/L, CO, CoC | Can't show a real document set |
| 6 | Payment terms | T/T 30% deposit + 70% before shipment, or L/C | Demands 100% up front to a personal account |
| 7 | References | Contactable dealers in your region + delivery proof | No references, no verifiable track record |

## Match the Bank Account to the Company

Paying into a bank account that does not match the exporter's company is where money is lost. A legitimate exporter invoices from a registered company and receives payment to a **company bank account in that same name**. If the proforma invoice says one company but the bank details are a personal account or an unrelated third party, treat it as a stop sign — no matter how good the price. Insist the beneficiary name on the wire matches the business licence.

## Payment Terms That Protect You

Standard, safe terms in this trade:

- **T/T 30% deposit + 70% before shipment** — you pay the balance once the vehicle is prepared and (ideally) after you've seen the pre-shipment inspection report.
- **L/C at sight** from a major bank — the bank releases funds only against correct shipping documents.

A supplier demanding **100% payment up front**, especially to a personal account, is asking you to carry all the risk. Real exporters don't need that; they have the working capital and the track record.

## Insist on Pre-Shipment Inspection

A serious exporter inspects every unit before loading and sends you a **photo and video report of your actual cars** — not stock images. This is your proof the vehicle exists, matches the order, and is undamaged before your balance payment leaves your account. If a supplier resists inspection or only offers brochure photos, that tells you what you need to know. You can also commission an independent third-party inspection (SGS or similar) at your cost.

## The Documents a Real Exporter Provides

Ask to see a **sample set** up front — a legitimate exporter has these ready:

- Commercial Invoice and Packing List
- Bill of Lading (or rail waybill / CMR)
- Certificate of Origin
- Certificate of Conformity (and market certifications: EAC / GCC / etc.)
- Export declaration

If they can't produce a specimen of these, they haven't shipped legally before.

## Key Takeaways

- **Ask for the MOFCOM export licence number first** — it's the quickest way to separate a real exporter from a reseller.
- **The bank account name must match the invoicing company.** Personal-account payment is the top scam signal.
- **Never pay 100% up front.** T/T 30/70 or L/C at sight are the safe standards.
- **Demand a photo & video inspection of your actual units** before the balance payment.
- **No verifiable references or documents = walk away**, regardless of price.

## How EV Auto Pro Checks Out

Every order runs the [EV Auto Pro Export PDI](/services/inspection/) with a photo and video report before loading, on standard T/T 30/70 or L/C terms, with the full document set provided.

## Put Us Through the Checklist

Don't take our word for anything on this page — ask us to prove every item in the checklist above before you commit a deposit anywhere, on your specific target model. Pick a model from our [in-stock vehicle lineup](/cars/) and tell us your destination; we'll walk you through our export documentation and licence details for that order before you pay anything.

**Talk to us now:** WhatsApp [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%27d%20like%20to%20verify%20your%20export%20credentials%20before%20ordering) or email [info@evautopro.com](mailto:info@evautopro.com) — we reply within 24 hours, usually faster.

Want specs, FOB pricing and a direct quote? See the [Geely Coolray](/cars/geely-coolray/) product page in our export catalogue.`,
    faqs: [
      { q: 'How do I verify a Chinese car exporter is legitimate?', a: 'Ask for their MOFCOM authorized exporter certificate and number (verifiable via the Chinese embassy/consulate), confirm the invoicing company matches the bank account name, require a pre-shipment photo & video inspection, and check contactable references with delivery proof. A legitimate exporter passes all of these; a grey-market reseller usually cannot show the export licence.' },
      { q: 'What is the safest way to pay a Chinese car supplier?', a: 'T/T 30% deposit + 70% before shipment (ideally after you receive the pre-shipment inspection report), or an L/C at sight from a major bank. Never pay 100% up front, and never wire to a personal bank account that does not match the invoicing company name.' },
      { q: 'What is the biggest red flag when buying cars from China?', a: 'A mismatch between the invoicing company and the bank account — especially a personal account — is the top scam signal. Others: a supplier who cannot produce a MOFCOM export licence, refuses inspection, demands 100% up front, or has no verifiable references.' },
      { q: 'Should I pay for a third-party inspection?', a: 'A serious exporter already includes a pre-shipment photo & video inspection of your actual units at no charge. For extra assurance, especially on a first order or a large one, an independent third-party inspection (SGS or similar) at your cost is a reasonable safeguard.' },
      { q: 'What documents should a Chinese car exporter provide?', a: 'Commercial Invoice, Packing List, Bill of Lading (or rail waybill/CMR), Certificate of Origin, Certificate of Conformity, and the relevant market certifications (EAC, GCC, etc.). Ask for a sample set up front — a legitimate exporter has these ready.' },
    ],
    related: ['2026-china-nev-export-rules-guide', 'import-cars-from-china-to-kazakhstan-2026', 'bev-vs-phev-vs-erev-vs-hybrid-which-to-import'],
  },

  'chinese-car-dealers-uae-vs-direct-import-2026': {
    slug: 'chinese-car-dealers-uae-vs-direct-import-2026',
    category: 'market', categoryLabel: 'Market & Import',
    title: 'Chinese Car Dealers in the UAE vs Direct Import from China: A 2026 Buyer\'s Guide',
    seoTitle: 'Chinese Car Dealers in UAE vs Direct Import (2026)',
    excerpt: 'The UAE now has official distributors for every major Chinese brand — and a thriving direct-import channel through Jebel Ali. Which one you should use depends entirely on who you are: retail buyer, fleet operator, or trader.',
    expertInsight: 'UAE buyers who contact me usually start by asking for a price — but the first question should be channel. A retail buyer in Dubai is almost always better served by the official distributor (warranty, service, finance); a fleet operator, wholesale trader or re-exporter is usually better served importing directly from China, where the same vehicle typically lands 15–25% cheaper through Jebel Ali. This guide maps both channels honestly.',
    hero: '/images/vehicles/evautopro-jetour-t2-01.webp',
    date: '2026-07-10 09:00:00', readMin: 12,
    body: `The UAE is the most mature market in the Gulf for Chinese vehicles — Jetour became the best-selling Chinese brand in the country in 2024, and every major Chinese OEM now has an official distributor network. That maturity gives buyers a real choice: buy locally from an official dealer, or import directly from China through Jebel Ali. This guide covers both channels — who each one is genuinely right for, the real cost structure, and where a China-side exporter like us honestly fits (and where we don't).

## Why the UAE Is Different from Other Import Markets

Three things make the UAE unlike Russia, Central Asia or Africa for Chinese-car buyers:

- **Official networks are already built.** Most major Chinese brands have signed established UAE dealer groups — this is not a grey-market-only country.
- **Jebel Ali is a re-export hub.** A large share of vehicles entering the UAE do not stay there; they move on to Africa, the wider GCC and CIS. That trade runs on direct import, not showrooms.
- **Import costs are low.** Customs duty on passenger vehicles is approximately 5%, plus 5% VAT — among the lowest of any market we ship to. The gap between "official retail price" and "direct-import landed cost" is therefore mostly distributor margin, not tax.

## The Official Chinese-Brand Distributors in the UAE

The official Chinese-brand distributors below are the established UAE channels as of early 2026 — verified against UAE motoring directories:

| Brand | Official UAE channel | Known for |
| --- | --- | --- |
| Jetour | The Elite Cars (Dubai) | Best-selling Chinese brand in the UAE, 2024 |
| Geely | AGMC | Established multi-brand dealer group |
| BYD | Al-Futtaim | EV & hybrid retail network across emirates |
| Chery | AW Rostamani Group | Value-focused lineup |
| Zeekr | AW Rostamani Group | Premium EV positioning |

![Jetour T2 — the best-selling Chinese brand in the UAE in 2024, real production unit](/images/vehicles/evautopro-jetour-t2-appearance-03.webp)

**Best for:** private buyers, small businesses buying 1–3 vehicles for own use, anyone who wants local warranty, service network, registration support and bank financing in one place.

**Not ideal for:** wholesale buyers, fleet operators buying 5+ units, and re-export traders — the distributor margin that pays for showrooms and service networks is exactly the cost you're trying to avoid.

## When You Should Just Buy from a Local UAE Dealer

Honest answer first: **if you are a retail buyer in the UAE, buy from the official distributor.** You get GCC-spec warranty honored locally, established service, and finance. Direct import saves you real money only when you can spread the fixed effort (shipping, clearance, registration) across multiple units — for one family car, the saving rarely justifies the process. We say this as a China-side exporter: single-vehicle retail buyers are not our customer, and anyone telling you otherwise is selling you complexity you don't need.

## Direct Import from China: How the Channel Works

For dealers, fleets and traders, the direct channel is straightforward and mature:

- **Route:** RoRo or container from Shanghai/Ningbo to Jebel Ali. Container transit is typically 2–4 weeks depending on sailing.
- **Costs on arrival:** ~5% customs duty + 5% VAT on CIF value. GCC conformity certification required — our UAE-bound units ship GCC-certified.
- **Real CIF Jebel Ali reference lanes from our current catalog:** [Geely Coolray](/cars/geely-coolray/) $15,200–20,200 · [Deepal S05](/cars/deepal-s05/) $21,200–27,200 · [Jetour T2](/cars/jetour-t2/) $24,200–30,800 · [Deepal S07](/cars/deepal-s07/) $26,800–34,800.
- **Volume logic:** MOQ from 1 unit, but the channel's economics shine from 3–5 units up — many of our UAE buyers run mixed containers (e.g., two T2 + one S07).

![Matrix chart: powertrain fit by market — EREV and PHEV are strong fits for the Gulf](/images/news/powertrain-matrix.svg)

Heat matters here: the Gulf's charging network is growing but uneven, which is why **EREV models** ([Deepal S07](/cars/deepal-s07/), [S09](/cars/deepal-s09/)) do so well — full electric driving character with no charging-network dependence. See our [powertrain-by-market guide](/news/bev-vs-phev-vs-erev-vs-hybrid-which-to-import/) for the full logic.

![Deepal S07 EREV interior — Snapdragon 8295 cockpit, real production unit](/images/vehicles/evautopro-deepal-s07-console-02.webp)

## Local Dealer vs Direct Import: Decision Matrix

| Criterion | Official UAE distributor | Direct import from China |
| --- | --- | --- |
| Best for | Retail, 1–3 units, own use | Dealers, fleets, re-export, 3+ units |
| Price | Retail incl. distributor margin | Typically 15–25% lower landed |
| Lead time | Immediate (in stock) | 4–7 weeks door to port |
| Warranty | Local, honored at dealer network | Factory-backed via exporter/partners |
| Finance | Bank finance available | T/T or L/C, trade terms |
| Customization | Showroom options only | Factory trims, colors, batch config |
| Re-export | Not designed for it | Built for it (Jebel Ali hub) |

## Where EV Auto Pro Fits

I run EV Auto Pro, so I'll be direct: **we are a China-side export company, not a UAE dealership.** We don't compete with The Elite Cars or Al-Futtaim for retail customers — and won't pretend to. Where we fit is the trade channel: dealers and fleet buyers importing 3+ units, re-exporters using Jebel Ali as a hub, and buyers who want factory trims or models the official networks don't stock. Every unit ships GCC-certified with our [photo & video pre-shipment inspection](/services/inspection/), on T/T 30/70 or L/C terms, 12–25 day dispatch from deposit.

![Geely Coolray — top-3 Chinese compact SUV in the UAE, real production unit](/images/vehicles/evautopro-geely-coolray-appearance-03.webp)

**Cai's field note:** the most common mistake I see from first-time UAE trade buyers is comparing our CIF price against the official showroom price and assuming the whole gap is profit. Budget the 5% duty, 5% VAT, port handling and registration first — the honest gap is still healthy, but it's 15–25%, not 40%. Buyers who model it correctly re-order; buyers who don't, don't last.

## Confirm Before You Order

Distributor line-ups and UAE fees change — brands re-sign dealers, and GCC conformity requirements get updated. Treat this guide as orientation: confirm the current official distributor for any brand directly, and confirm current duty/VAT with UAE customs or your clearing agent. We track the trade-channel side daily for our active [UAE buyers](/markets/uae/).

**Sources & further reading:** [DubiCars — Chinese car dealers in the UAE: official list](https://www.dubicars.com/news/chinese-car-dealers-uae-official-list.html) · [Gulf News — Chinese carmakers sign UAE dealers](https://gulfnews.com/business/retail/in-uae-chinese-carmakers-are-gunning-for-market-share-as-byd-exeed-geely-sign-dealers-1.94631103) · [DriveArabia — guide to Chinese makes in the UAE](https://www.drivearabia.com/news/2025/08/08/chinese-cars-a-guide-to-all-available-makes-in-the-uae/).

## Get a Trade-Channel Quote for the UAE

If you're buying at trade volume — dealer stock, fleet, or re-export through Jebel Ali — send us your target models and quantity. We'll return CIF Jebel Ali pricing with GCC certification, current duty/VAT math, and container configuration, so you can compare the two channels on real numbers instead of showroom guesses.

**Talk to us now:** WhatsApp [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%27d%20like%20a%20CIF%20Jebel%20Ali%20trade%20quote) or email [info@evautopro.com](mailto:info@evautopro.com) — we reply within 24 hours, usually faster.`,
    faqs: [
      { q: 'Who are the official Chinese car distributors in the UAE?', a: 'As of early 2026: Jetour is sold through The Elite Cars in Dubai, Geely through AGMC, BYD through Al-Futtaim, and Chery and Zeekr through AW Rostamani Group. Line-ups change as brands re-sign dealers, so confirm directly with the brand before relying on this.' },
      { q: 'Is it cheaper to import a Chinese car directly from China to the UAE?', a: 'At trade volume, yes — typically 15–25% lower landed cost than official retail, because UAE import costs are low (~5% duty + 5% VAT) and the saving is mostly distributor margin. For a single retail vehicle, the saving rarely justifies the import process; buy from the official dealer instead.' },
      { q: 'What import duty and VAT apply to cars in the UAE?', a: 'Approximately 5% customs duty on the CIF value plus 5% VAT — among the lowest of any major import market. GCC conformity certification is required. Confirm current rates with UAE customs or your clearing agent before ordering.' },
      { q: 'How long does shipping take from China to Jebel Ali?', a: 'Container transit from Shanghai/Ningbo to Jebel Ali typically runs 2–4 weeks depending on sailing, plus 12–25 days production/dispatch lead time from deposit. Budget 4–7 weeks door to port overall.' },
      { q: 'Which Chinese models suit the UAE climate best?', a: 'Extreme heat plus an uneven charging network favors EREV models (like Deepal S07/S09 — electric driving with zero charging dependence) and proven ICE SUVs. Pure BEVs work well in Dubai and Abu Dhabi where charging is good. See our powertrain-by-market guide for the full decision framework.' },
    ],
    related: ['bev-vs-phev-vs-erev-vs-hybrid-which-to-import', 'how-to-verify-a-chinese-car-exporter-before-you-pay', 'import-cars-from-china-to-kazakhstan-2026'],
  },

  'import-cars-from-china-to-uzbekistan-2026': {
    slug: 'import-cars-from-china-to-uzbekistan-2026', category: 'market', categoryLabel: 'Market & Import',
    title: 'Import Cars from China to Uzbekistan (2026 Guide)',
    excerpt: 'Import cars from China to Uzbekistan with a current tariff check, vehicle conformity plan, recycling-fee budget and China-to-Tashkent rail route.',
    expertInsight: 'Uzbekistan is not an EAEU member, so a vehicle does not inherit Kazakhstan or Russia customs treatment: tariff, VAT, recycling fee and conformity must be calculated under Uzbek rules. Since September 2025, new M/N-category vehicles use the general wheeled-vehicle safety regulation for environmental compliance, while pure EVs are not assessed for an emissions category.',
    hero: '/images/vehicles/evautopro-deepal-s05-01.webp', date: '2026-07-12 14:00:00', readMin: 9,
    body: `To import cars from China to Uzbekistan in 2026, calculate the shipment under Uzbekistan's own customs system, not EAEU rules copied from Kazakhstan. Confirm the HS code in the State Customs Committee's Integrated Tariff service, add VAT, customs processing and the applicable vehicle recycling fee, then verify conformity for the exact model before dispatch. Pure electric vehicles are not assessed for an emissions category, but they still require the relevant vehicle-safety conformity process.

## Why Kazakhstan Rules Do Not Carry Into Uzbekistan

Uzbekistan is not a member of the Eurasian Economic Union. Clearing a car in Kazakhstan does not automatically make it duty-paid or registrable in Uzbekistan, and the Kazakhstan-only restriction on EVs cleared under Kazakhstan's WTO tariff is another reason not to treat Almaty clearance as a shortcut.

The practical route may still cross Kazakhstan, but that is **transit**, not Uzbek customs clearance. Keep the rail/road transit documents intact and clear the vehicle in Uzbekistan through the importer and its broker.

## What Changed in Vehicle Conformity?

Uzbekistan's Cabinet Resolution No. 597 of 19 September 2025 simplified environmental compliance for new category M and N vehicles. New imported vehicles are assessed under the General Technical Regulation on wheeled-vehicle safety. Combustion vehicles must still meet the Euro-4 requirement through an accredited conformity body; electric vehicles are not assessed against an emissions category.

That does not mean an EV has no compliance work. The importer still needs the model/VIN documents, safety conformity, customs declaration and registration documents. Ask the accredited body to confirm whether one vehicle, a batch or a model approval is being assessed before shipment.

![A vehicle inspector checking an SUV before export](/images/services/inspection.webp)

## How Should You Calculate Import Charges?

Do not publish or quote from an old “EV duty-free since 2019” blog without checking the live tariff. Uzbekistan's official Integrated Tariff service calculates treatment from HS code, origin, sending country and trading country. The Ministry of Investment also confirms that Uzbekistan levies a vehicle utilization/recycling fee under Cabinet decisions, with rates depending on vehicle category.

| Cost line | How to verify |
| --- | --- |
| Import duty | Query the current HS code in the official Integrated Tariff service |
| VAT | Confirm the current import VAT rate and taxable base with the broker |
| Recycling/utilization fee | Apply the live category/rate under Cabinet rules |
| Conformity | Quote from an accredited assessment body for the exact model |
| Freight | Rail/truck quote to the Uzbek terminal plus border handling |
| Registration | Local registration, inspection and plate charges |

The landed-cost sheet should identify BEV, PHEV/EREV and ICE separately. A pure EV's emissions treatment is simpler, but that fact alone does not prove every customs charge is zero.

## China to Tashkent: Which Route Works?

A common Central Asia plan uses rail or truck from China through the Khorgos/Altynkol corridor in Kazakhstan, then onward under transit to Uzbekistan. Direct China–Central Asia services and multimodal routings vary by origin city, wagon availability and border congestion.

![Freight train carrying vehicles and containers on a route bound for Central Asia](/images/news/kazakhstan-1.webp)

The image above shows a Central Asia-bound rail movement; it is not presented as an Uzbek customs terminal. For Tashkent buyers, compare:

| Route | Best for | Main risk |
| --- | --- | --- |
| Rail through Kazakhstan under transit | Container/batch dealer stock | Border transfer and document continuity |
| Truck from western China | Smaller or urgent lots | Higher unit cost and seasonal border delay |
| Mixed rail + road | Inland cities beyond rail terminal | More handoffs and damage-control points |

Request a through quote that names the final Uzbek terminal and says who pays transit, transfer, storage and last-mile trucking.

![New SUVs transported on a multi-level car carrier](/images/about/loading-3.webp)

## Which Powertrain Fits the Uzbek Market?

BYD's local production changes the competitive benchmark: an independent importer should not assume an imported China-market EV can win only on price. Localized models may have stronger parts, finance and registration support. Imported stock needs a clear reason to exist: unavailable trim, fleet specification, delivery window or a segment local production does not cover.

The [Deepal S05](/cars/deepal-s05/) is the only pure BEV in our ready-stock eight-model range, with FOB pricing from $19,200 to $24,500. It is the cleanest starting point where a buyer specifically wants a pure electric compact SUV. The [Jetour T2](/cars/jetour-t2/) PHEV offers fuel backup for buyers traveling beyond dependable charging, but its customs and emissions treatment must be calculated separately from a BEV.

![Deepal S05 battery-electric SUV exterior](/images/vehicles/evautopro-deepal-s05-appearance-02.webp)

![Jetour T2 cockpit and dashboard](/images/vehicles/evautopro-jetour-t2-console-01.webp)

**Best for:** dealers with a named Uzbek importer, an accredited conformity partner and a model positioned beyond locally assembled competition.

**Not ideal for:** speculative shipments based on an old blanket EV-tax exemption, or vehicles routed through Kazakhstan without a documented Uzbek transit and clearance plan.

## Documents to Prepare

- Commercial Invoice and Packing List with VINs
- Rail waybill/CMR and transit documents
- Certificate of Origin
- China export declaration
- Vehicle technical file and conformity evidence
- Importer's contract and customs registration
- Documents required for Uzbek vehicle registration

Keep model, powertrain and VIN descriptions identical across all documents. If the vehicle crosses Kazakhstan in transit, the transport documents must show Uzbekistan as the destination rather than implying local Kazakhstan clearance.

## Confirm the Live Tariff Before Ordering

Send us the model, quantity and destination city. We will provide the China-side quotation and vehicle file; your Uzbek broker can then run the exact HS code through the live tariff system before the deposit becomes non-refundable.

**Official references:** [Uzbekistan Integrated Tariff](https://tarif.customs.uz/en?lang=en_EN) · [Government conformity update](https://gov.uz/en/eco/news/view/87493) · [Ministry guidance on customs payments and utilization fee](https://gov.uz/en/miit/sections/view/12769).

**Talk to us:** WhatsApp [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%20need%20an%20Uzbekistan%20vehicle%20import%20quote) or email [info@evautopro.com](mailto:info@evautopro.com).`,
    faqs: [
      { q: 'Are electric cars duty-free in Uzbekistan in 2026?', a: 'Do not assume a blanket exemption from an older article. Run the exact BEV HS code, origin and transaction through Uzbekistan’s official Integrated Tariff service and confirm VAT and recycling fee with a licensed broker before ordering.' },
      { q: 'Do electric cars need environmental certification in Uzbekistan?', a: 'Under the September 2025 reform, electric vehicles are not assessed for an emissions category. They still require the applicable wheeled-vehicle safety conformity, customs and registration documents.' },
      { q: 'Can cars clear in Kazakhstan and then enter Uzbekistan duty-free?', a: 'No. Uzbekistan is not an EAEU member and applies its own customs rules. Kazakhstan may be a transit route, but the car must be declared and cleared under Uzbek law.' },
      { q: 'What is the usual China-to-Tashkent shipping route?', a: 'Rail or road commonly moves through the Khorgos/Altynkol corridor in Kazakhstan under transit, then onward to Uzbekistan. Compare a through rate that includes border transfer, terminal and last-mile charges.' },
    ],
    related: ['import-cars-from-china-to-kazakhstan-2026', 'top-7-chinese-suv-for-russia-2026', 'bev-vs-phev-vs-erev-vs-hybrid-which-to-import'],
  },

  'import-cars-from-china-to-ethiopia-2026-ev-only': {
    slug: 'import-cars-from-china-to-ethiopia-2026-ev-only', category: 'market', categoryLabel: 'Market & Import',
    title: 'Import Electric Cars from China to Ethiopia (2026)',
    excerpt: 'Import electric cars from China to Ethiopia under the ICE-vehicle import ban, with EV tax verification, Djibouti logistics, charging and FX planning.',
    expertInsight: 'Ethiopia’s 2024 ban on gasoline- and diesel-vehicle imports remains part of its 2026 green-mobility policy, so the viable passenger-car channel is pure BEV—not PHEV or EREV. The opportunity is real, but weak public charging and foreign-exchange controls make long-range stock, charging support and bank-approved payment planning more important than headline FOB price.',
    hero: '/images/vehicles/evautopro-deepal-s05-01.webp', date: '2026-07-13 09:00:00', readMin: 9,
    body: `To import electric cars from China to Ethiopia in 2026, choose a pure battery-electric vehicle and verify the current customs treatment, foreign-exchange approval and charging plan before payment. Ethiopia banned imports of gasoline and diesel vehicles in February 2024; the government's 2025–2035 climate framework continues to describe Ethiopia as the first country to take that step. A PHEV or EREV still contains a fuel-burning engine, so it should not be assumed eligible.

## What Does the Fuel-Car Import Ban Cover?

The policy's purpose is to reduce fuel imports and accelerate electric mobility. Official Ethiopian climate material confirms the 2024 ICE-import ban and a target of 500,000 EVs on the road by 2033. For a commercial importer, the conservative compliance rule is simple:

- **Pure BEV:** the appropriate passenger-car product to evaluate.
- **PHEV:** do not ship without written Ethiopian customs approval; it has a gasoline engine.
- **EREV:** do not market as “electric-only” for import purposes; its range extender burns fuel.
- **ICE gasoline/diesel:** prohibited under the policy unless a documented exception applies.

The ban arrived quickly and caught some vehicles already in transit. That history makes written pre-clearance important: obtain the HS classification and admissibility decision before the vehicle leaves China.

![A vehicle undergoing a pre-shipment inspection](/images/services/inspection.webp)

## Which Ready-Stock Vehicle Fits?

The [Deepal S05](/cars/deepal-s05/) is the only pure BEV in EV Auto Pro's current eight-model ready-stock range. The S07 and S09 are EREVs, while Jetour T2 is a PHEV; none of those should be substituted into an Ethiopia EV-only quotation.

| Model | Powertrain | Ethiopia starting position |
| --- | --- | --- |
| Deepal S05 | Pure BEV | Evaluate for import |
| Deepal S07 | EREV with gasoline range extender | Do not recommend under EV-only policy |
| Deepal S09 | EREV with gasoline range extender | Do not recommend under EV-only policy |
| Jetour T2 | PHEV | Do not recommend under EV-only policy |

![Deepal S05 pure battery-electric SUV exterior](/images/vehicles/evautopro-deepal-s05-appearance-01.webp)

Our catalog lists the Deepal S05 at $19,200–$24,500 FOB. Other pure BEV models can be sourced to order through OEM channels, but availability, specifications and price must be quoted rather than implied as stock.

## What Taxes Apply to EV Imports?

Ethiopian tax policy has changed alongside the EV transition. Do not rely on a single percentage from a news article: the Customs Commission tariff, Ministry of Finance VAT/excise directives and any investment or fleet exemption must be checked for the importer and HS code at the order date.

| Cost line | Confirm with |
| --- | --- |
| Customs duty | Ethiopian Customs Commission tariff/classification |
| VAT and excise | Ministry of Finance directives and customs assessment |
| Port/transit | Djibouti agent and Ethiopian corridor operator |
| FX/bank cost | Importer's Ethiopian bank under current NBE directives |
| Charger | Plug standard, installation and local electrical approval |

The correct buyer promise is a documented landed-cost estimate, not “tax-free EV.” Where an exemption applies, retain the legal basis and approval in the shipment file.

## Djibouti Port to Addis Ababa

Landlocked Ethiopia relies heavily on the Djibouti corridor. Vehicles arrive by RoRo or container, clear/transit through Djibouti and move inland by rail or truck to Addis Ababa. The contract must state who handles Djibouti port charges, transit documents, Ethiopian customs and inland delivery.

![Vehicles being loaded on a RoRo vessel at a port](/images/news/russia-1.webp)

This is a generic RoRo loading image and is not represented as Djibouti. Compare RoRo for straightforward vehicle handling with container shipping where enclosed transport or mixed cargo is needed.

![An SUV secured inside a shipping container](/images/about/loading-2.webp)

## Charging Is the Main Commercial Constraint

Ethiopia's electricity is predominantly renewable, which strengthens the economic logic for EVs. Access is not the same as charging availability, however. Official and government-linked assessments acknowledge that charging infrastructure was extremely limited when the ban began. A dealer needs an operating plan, not just cars:

- prioritize buyers with home, depot or workplace charging;
- include compatible AC charging equipment and installation guidance;
- map realistic intercity charging before promising highway usability;
- hold diagnostic tools and high-voltage service training;
- explain that advertised test-cycle range is not guaranteed in every load, road and climate condition.

![Deepal S05 cockpit and dashboard](/images/vehicles/evautopro-deepal-s05-console-01.webp)

**Best for:** Addis Ababa fleets, businesses and private buyers with dedicated overnight charging and predictable daily mileage.

**Not ideal for:** users without secure electricity/parking, remote intercity operation with no verified charging, or importers expecting an EREV engine to solve charging gaps despite the ICE-import ban.

## Foreign Exchange and Payment Planning

The National Bank of Ethiopia controls foreign-exchange procedures and issued updated import/franco-valuta directives in May 2026. Before signing T/T terms, the importer should ask its bank which import registration, source-of-funds and document conditions apply. Do not send a deposit first and assume foreign currency for the balance will be available later.

Use a company account matching the invoice, agree a documentary payment schedule and make the vehicle, VIN and shipment descriptions consistent. See our [exporter verification checklist](/news/how-to-verify-a-chinese-car-exporter-before-you-pay/) before any transfer.

## Documents to Prepare

- Import permit or bank/import registration required under current rules
- Commercial Invoice and Packing List with VINs
- Bill of Lading and Djibouti transit documents
- Certificate of Origin and China export declaration
- Vehicle conformity and technical file
- Battery and charger documentation requested by authorities/carrier
- Ethiopian customs and registration documents

## Request a Pure-BEV Ethiopia Quote

Send the target quantity, Addis Ababa delivery point and charging plan. We will quote the Deepal S05 or source alternative pure BEVs, then provide the China-side file for your customs broker and bank to verify before payment.

**Official references:** [Ethiopia Ministry of Planning climate portal](https://climate.mopd.gov.et/about/) · [Ethiopian Customs Commission directives](https://www.ecc.gov.et/directives) · [National Bank foreign-exchange directives](https://nbe.gov.et/directives/foreign-exchange-management/) · [Ministry of Transport e-mobility strategy](https://www.motl.gov.et/news/-e-mobility-).

**Talk to us:** WhatsApp [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%20need%20a%20pure%20BEV%20quote%20for%20Ethiopia) or email [info@evautopro.com](mailto:info@evautopro.com).`,
    faqs: [
      { q: 'Can Ethiopia import gasoline or diesel cars in 2026?', a: 'Ethiopia introduced a ban on gasoline- and diesel-vehicle imports in February 2024, and official 2026 climate policy continues the electric-mobility transition. Obtain written customs confirmation for any claimed exception before shipping.' },
      { q: 'Can I import a PHEV or EREV as an electric car to Ethiopia?', a: 'Do not assume so. Both contain a fuel-burning engine. The conservative compliant recommendation is a pure BEV unless Ethiopian Customs gives written approval for the exact PHEV/EREV classification.' },
      { q: 'Which EV does EV Auto Pro have ready for Ethiopia?', a: 'Deepal S05 is the only pure BEV in the current eight-model ready-stock range. Deepal S07/S09 are EREVs and Jetour T2 is PHEV, so they are not presented as Ethiopia EV-only options.' },
      { q: 'How do electric cars ship from China to Ethiopia?', a: 'They normally move by RoRo or container to Djibouti, then under transit by rail or truck to Addis Ababa. Quote port, transit, Ethiopian customs and final delivery as separate cost lines.' },
      { q: 'What is the biggest EV-import risk in Ethiopia?', a: 'Charging and foreign-exchange execution are bigger risks than model selection. Secure depot/home charging and confirm bank-approved import payment procedures before committing to the shipment.' },
    ], related: ['import-chinese-cars-to-ghana', 'bev-vs-phev-vs-erev-vs-hybrid-which-to-import', 'how-to-verify-a-chinese-car-exporter-before-you-pay'],
  },

  'import-cars-from-china-to-chile-2026': {
    slug: 'import-cars-from-china-to-chile-2026', category: 'market', categoryLabel: 'Market & Import',
    title: 'Import Cars from China to Chile (2026 Guide)',
    excerpt: 'Import cars from China to Chile using FTA proof of origin, 3CV homologation, a 19% IVA budget and a San Antonio or Valparaíso delivery plan.',
    expertInsight: 'Chile is one of Latin America’s most open vehicle markets, but “China FTA” does not automatically mean a zero-duty car: the exact HS line must have reached zero and the shipment must satisfy origin and direct-transport rules. Budget 19% IVA and complete 3CV homologation before treating the vehicle as retail-ready.',
    hero: '/images/vehicles/evautopro-geely-coolray-01.webp', date: '2026-07-13 14:00:00', readMin: 8,
    body: `To import cars from China to Chile in 2026, verify the passenger-vehicle tariff line under the Chile–China FTA, obtain valid Chinese proof of origin, budget Chile's 19% IVA and complete vehicle homologation through 3CV. Chile is left-hand drive and has no large domestic passenger-car assembly barrier, but a low customs tariff does not remove certification, port, registration and after-sales costs.

## Does the Chile–China FTA Make the Car Duty-Free?

The FTA can provide preferential treatment to qualifying Chinese-origin goods, but the importer must verify the current schedule for the exact HS code. Customs decisions show that preference can be denied when the certificate of origin is invalid or when direct-shipment evidence through a non-party is insufficient.

Before loading, confirm:

- the exact 8703 tariff subheading and 2026 preferential rate;
- that the vehicle satisfies the FTA origin rule;
- a correctly completed certificate of origin tied to the Chinese invoice;
- direct transport or acceptable transshipment evidence;
- consistent exporter, consignee, VIN and invoice details.

If any condition fails, Chile can apply the general tariff instead. “Made in China” printed on a brochure is not proof of preferential origin.

![Export professionals reviewing a vehicle shipment file](/images/services/export-process.webp)

## What Does the Landed-Cost Sheet Include?

| Cost | Working treatment |
| --- | --- |
| FOB/CIF vehicle price | Contract and customs value |
| Import duty | FTA preferential rate only with valid origin claim |
| IVA | 19% on the applicable import tax base |
| Homologation | 3CV testing/document process for the model |
| Port | Terminal, broker, storage and delivery |
| Registration | Local documents, plates and any applicable annual charges |

Ask a Chilean customs broker to issue the calculation against the HS code and certificate before deposit. This is especially important for triangular invoicing or Hong Kong transshipment.

## What Is 3CV Homologation?

Chile's Centro de Control y Certificación Vehicular evaluates vehicle compliance for commercialization and registration. A dealer should determine whether the model already has a Chilean homologation, whether an existing homologation can cover the exact variant, or whether a new application and tests are required.

Prepare technical specifications, VIN/model identification, emissions or electric-powertrain data, safety systems and manufacturer documentation. Do not order a batch assuming a visually similar trim is covered by another variant's approval.

![A vehicle inspector checking an SUV in an inspection bay](/images/services/inspection.webp)

## San Antonio or Valparaíso?

Both central-Chile ports serve the Santiago market. Compare the carrier's actual service, RoRo/container availability, terminal free time and inland trucking rather than choosing by map alone.

| Port decision | Question |
| --- | --- |
| Sailing | Which port has the confirmed China service/date? |
| Terminal | What handling and storage apply to vehicles? |
| Inland | What is the delivered cost to the Santiago yard? |
| Risk | Who pays delay, inspection and demurrage? |

![Passenger vehicles boarding a RoRo vessel at a commercial port](/images/services/shipping.webp)

## Which Chinese Models Fit Chile?

The [Geely Coolray](/cars/geely-coolray/) is a compact ICE SUV with a $15,200–$18,800 FOB range in the current catalog and established Latin American brand recognition. The [Deepal S05](/cars/deepal-s05/) is a pure BEV alternative for urban buyers with dependable charging. Evaluate each as a separate homologation and tax case.

![Geely Coolray compact SUV exterior](/images/vehicles/evautopro-geely-coolray-appearance-01.webp)

![Deepal S05 battery-electric SUV exterior](/images/vehicles/evautopro-deepal-s05-appearance-03.webp)

**Best for:** importers with a Chilean homologation partner, valid FTA origin documents and dealer-level parts/service planning.

**Not ideal for:** a one-off China-market trim with no confirmed 3CV path, or a buyer relying on “zero duty” without checking the tariff line and origin certificate.

## Chile Versus Brazil as an Entry Market

Chile generally offers a more open import structure, while Brazil has been increasing EV import tariffs and emphasizes local industrial policy. That can make Chile a simpler first market operationally, but it is also highly competitive: low import barriers attract many brands. The advantage must come from model choice, supply reliability and after-sales—not tariff alone.

## Documents to Prepare

- Commercial Invoice and Packing List with VINs
- Bill of Lading and transshipment evidence
- Chile–China FTA certificate/proof of origin
- China export declaration
- 3CV homologation/technical documentation
- Insurance and customs valuation support
- Chilean registration documents

## Request a Chile Import File

Send the model, quantity and target port. We will provide the China-side quote, VIN/specification file and origin documents for your Chilean broker and 3CV partner to validate.

**Official references:** [Chile Customs](https://www.aduana.cl/) · [Chile Customs decision on China FTA origin evidence](https://www.aduana.cl/fallo-de-segunda-instancia-n-17-de-06-01-2010/aduana/2010-03-12/105416.html) · [3CV vehicle homologation](https://www.subtrans.gob.cl/3cv/homologacion-de-vehiculos-livianos-medianos-y-motocicletas/).

**Talk to us:** WhatsApp [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%20need%20a%20Chile%20vehicle%20import%20quote) or email [info@evautopro.com](mailto:info@evautopro.com).`,
    faqs: [
      { q: 'Are Chinese cars duty-free in Chile?', a: 'A qualifying vehicle may receive the Chile–China FTA preferential rate, but the importer must verify the exact 2026 HS schedule and provide valid proof of origin and transport evidence. Preference is not automatic.' },
      { q: 'What VAT applies to imported cars in Chile?', a: 'Chile’s IVA is 19%. Ask the broker to calculate it on the legally applicable import base together with any customs duty and charges for the exact shipment.' },
      { q: 'Do Chinese cars need 3CV homologation?', a: 'A vehicle offered and registered in Chile needs the applicable 3CV compliance/homologation route. Confirm that the exact model, powertrain and variant are covered before ordering a batch.' },
      { q: 'Should cars ship to San Antonio or Valparaíso?', a: 'Choose from the actual carrier service and total delivered cost to the buyer, including terminal handling, storage and Santiago trucking. Either can be practical for central Chile.' },
    ], related: ['bev-vs-phev-vs-erev-vs-hybrid-which-to-import', 'how-to-verify-a-chinese-car-exporter-before-you-pay', 'geely-coolray-export-deep-dive'],
  },

  'import-cars-from-china-to-georgia-2026-reexport-hub': {
    slug: 'import-cars-from-china-to-georgia-2026-reexport-hub', category: 'market', categoryLabel: 'Market & Import',
    title: 'Import Cars from China to Georgia: 2026 Re-Export Guide',
    excerpt: 'Import cars from China to Georgia through Poti or Batumi, calculate vehicle excise correctly and use the documented 180-day re-export refund route.',
    expertInsight: 'Georgia’s re-export advantage is procedural, not “tax-free by default”: Revenue Service says import duty and excise paid on a passenger car can be refunded 100% if it is exported and leaves Georgia within 180 days after release into free circulation. Right-hand-drive or converted-steering cars face punitive excise treatment, so separate transit/re-export stock from vehicles intended for Georgian registration.',
    hero: '/images/vehicles/evautopro-geely-atlas-01.webp', date: '2026-07-14 09:00:00', readMin: 8,
    body: `To import cars from China to Georgia in 2026, decide before shipping whether the vehicle will be registered in Georgia or re-exported. Georgia Revenue Service calculates passenger-car import duty and excise from the vehicle's age and technical characteristics. If a car released into free circulation is exported and leaves Georgia within 180 days, the importer may obtain a 100% refund of the paid excise and import duty.

## Why Georgia Works as a Re-Export Hub

Poti and Batumi connect Black Sea shipping with road routes into Armenia, Azerbaijan and wider Caucasus/Central Asia trade. The commercial advantage is organized customs handling, storage and a formal re-export/refund mechanism—not an assumption that every arriving car pays zero tax.

![Passenger vehicles boarding a RoRo vessel at a commercial port](/images/services/shipping.webp)

| Route | Best for | Main check |
| --- | --- | --- |
| China–Black Sea to Poti | Dealer batches and regional redistribution | Sailing/transshipment and terminal cost |
| China–Batumi | Alternative Black Sea service | Carrier schedule and inland route |
| China rail/Caspian corridor | Time-sensitive inland movement | Border handoffs and through documentation |

![Container gantry and rail infrastructure on a Eurasian inland freight corridor](/images/news/kazakhstan-3.webp)

This image is an inland freight-corridor scene and is not labelled as a Georgian port.

## How Does the 180-Day Refund Work?

Revenue Service states that a passenger car released into free circulation and then placed under export procedure and removed from Georgia within 180 calendar days can qualify for a 100% refund of paid excise and import duty. Preserve the import declaration, VIN, payment records, export declaration and proof of exit. Missing the time limit or failing to prove departure can destroy the economics.

Use the official Auto/Moto Levy Calculator for the VIN characteristics and obtain broker confirmation. VAT, service fees, storage and transport may follow separate rules; the refund statement should not be paraphrased as “all costs refunded.”

![Export professionals reviewing a vehicle shipment file](/images/services/export-process.webp)

## Right-Hand Drive Is a Cost and Registration Issue

Georgia's Tax Code applies multiplied excise rates to right-hand-drive and converted-steering vehicles. A car intended for Georgian registration should normally be factory left-hand drive. A right-hand-drive unit moving onward may still transit/re-export subject to customs rules, but do not promise Georgian registration or normal excise treatment.

## Example Product Fit

The [Geely Atlas](/cars/geely-atlas/) and [Geely Coolray](/cars/geely-coolray/) are factory-LHD SUVs in the current export catalog and provide different price/size positions.

![Geely Atlas SUV exterior](/images/vehicles/evautopro-geely-atlas-appearance-01.webp)

![Geely Coolray cockpit and dashboard](/images/vehicles/evautopro-geely-coolray-console-01.webp)

| Buyer | Better route | Not ideal for |
| --- | --- | --- |
| Georgian retail dealer | Import and local registration | RHD/converted vehicles |
| [Armenia](/news/import-cars-from-china-to-armenia-2026/)/Azerbaijan trader | Time-controlled re-export | Stock without confirmed onward buyer |
| Central Asia buyer | Compare Georgia hub vs direct rail | Extra handling that exceeds direct-route saving |

## Documents

- Invoice and Packing List with VINs
- Bill of Lading/transit document
- Certificate of Origin and China export declaration
- Georgian import declaration and payment proof
- Export declaration and proof of exit for refund
- Destination-country conformity and customs file

## Compare Georgia with Direct Shipping

Add both sets of handling, storage and border costs. Georgia wins when consolidation, buyer access or onward routing offsets the extra customs stage; direct rail wins when the final buyer and destination are already known.

**Official references:** [Georgia vehicle levy calculator and 180-day refund notice](https://www.rs.ge/CarClearance-en?cat=2&tab=1) · [Georgia HS/tax service](https://www.rs.ge/CommodityCodes-en) · [Georgia Tax Code](https://www.rs.ge/Media/Default/კანონმდებლობა/კანონები/tax%20code.pdf).

**Talk to us:** WhatsApp [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%20need%20a%20Georgia%20re-export%20vehicle%20quote) or email [info@evautopro.com](mailto:info@evautopro.com).`,
    faqs: [
      { q: 'Why is Georgia used for car re-export?', a: 'Poti/Batumi access and a formal customs mechanism support regional redistribution. Revenue Service states that eligible duty and excise can be refunded when the car is exported and leaves within 180 days.' },
      { q: 'Are imported cars tax-free in Georgia?', a: 'No. Import duty, excise and fees are calculated under Georgian rules. A qualifying 180-day re-export can refund paid import duty and excise, but other costs require separate treatment.' },
      { q: 'Can right-hand-drive cars register in Georgia?', a: 'Right-hand-drive and converted-steering cars face multiplied excise treatment. Confirm registration eligibility separately; factory LHD is the safer choice for Georgian retail.' },
      { q: 'Is Georgia cheaper than direct shipping to Central Asia?', a: 'Only when consolidation or onward-market access offsets the extra port, storage and customs stage. Compare both routes on total delivered cost and time.' },
    ], related: ['import-cars-from-china-to-armenia-2026', 'import-cars-from-china-to-russia-2026-recycling-fee', 'import-cars-from-china-to-kazakhstan-2026'],
  },

  'roro-vs-container-shipping-cars-from-china': {
    slug: 'roro-vs-container-shipping-cars-from-china', category: 'guide', categoryLabel: 'Buyer Guide',
    title: 'RoRo vs Container Shipping Cars from China',
    excerpt: 'Compare RoRo vs container shipping cars from China by unit economics, port access, cargo security, inland delivery, insurance and vehicle dimensions.',
    expertInsight: 'RoRo usually wins for operable vehicles moving to a RoRo-enabled seaport; a 40HQ container wins when two to four compatible vehicles can be professionally loaded, the destination is inland, or enclosed custody matters. Vehicle length alone never guarantees the count—height, width, loading frame, weight distribution and carrier acceptance decide the final plan.',
    hero: '/images/news/russia-1.webp', date: '2026-07-14 14:00:00', readMin: 8,
    body: `RoRo shipping drives an operable car onto a vessel and prices it by vehicle dimensions or unit. Container shipping secures vehicles inside a 40HQ and spreads the box cost across the load. RoRo is usually simpler for one or many running vehicles to a supported port; container is often better for inland destinations, mixed models and buyers who want sealed custody.

## Six-Way Comparison

| Factor | RoRo | 40HQ container |
| --- | --- | --- |
| Pricing | Per vehicle/measurement | Per container plus loading |
| Typical load | One unit upward | Usually 2–4 small/medium cars with engineered racks |
| Port | Must support vehicle RoRo | Any suitable container terminal |
| Vehicle condition | Must roll, steer and brake | Can handle non-running unit with equipment |
| Personal cargo | Usually prohibited | Only declared/secured cargo accepted |
| Custody | Vehicle accessible during handling | Sealed box after loading |

![Vehicles being loaded onto a RoRo vessel](/images/news/russia-1.webp)

## Why “Four Cars per 40HQ” Is Not a Promise

The [Geely Coolray](/cars/geely-coolray/) is 4,380 mm long; the larger [Deepal S09](/cars/deepal-s09/) is 5,205 mm. A loading engineer considers length, width, height, axle weight, rack angle, battery rules and door clearance. Two large SUVs may be straightforward; three compact SUVs may be practical with a certified frame; four requires small compatible vehicles and a specialist design. Confirm the exact VIN/model mix with a loading diagram.

![An SUV secured inside a shipping container with wheel chocks and tie-downs](/images/about/loading-2.webp)

![Container and rail cargo handling at an inland terminal](/images/news/kazakhstan-3.webp)

## Risk and Insurance

RoRo exposes the vehicle to more handoffs and normally forbids loose items. Container reduces casual access but adds lashing/rack risk: poor loading can damage roofs, suspension or bodywork. Insurance must state vehicle value, route, loading method and exclusions. Photograph every unit before loading and at handover.

![A vehicle undergoing a pre-shipment condition inspection](/images/services/inspection.webp)

**Best for RoRo:** running stock, direct port markets, flexible unit count.

**Best for container:** inland destinations, high-value/mixed cargo, ports without RoRo and loads where container sharing lowers unit cost.

## Ask for Comparable Quotes

Quote the same origin, destination, insurance and inland scope. Require RoRo port charges and container stuffing, rack, unloading and demurrage to be visible—not hidden outside the ocean rate.

WhatsApp [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20please%20compare%20RoRo%20and%2040HQ%20for%20my%20models) or [info@evautopro.com](mailto:info@evautopro.com).`,
    faqs: [
      { q: 'Is RoRo cheaper than container shipping?', a: 'Often for one operable vehicle to a RoRo port. A 40HQ can become cheaper per unit when several compatible cars share the box, but include racks, loading, unloading and inland charges.' },
      { q: 'How many cars fit in a 40HQ?', a: 'Common plans range from two to four, but no count is guaranteed from length alone. Model width/height, rack engineering, weight and carrier rules determine the approved load.' },
      { q: 'Can goods be left inside a RoRo vehicle?', a: 'Carriers normally prohibit undeclared personal or commercial cargo. Container cargo must also be declared and secured. Follow the carrier’s written rules.' },
      { q: 'Which method is safer?', a: 'Container limits access after sealing; RoRo avoids rack/loading-frame stresses. Safety depends on professional handling, lashing, inspection evidence and insurance.' },
    ], related: ['import-cars-from-china-to-kazakhstan-2026', 'import-chinese-cars-to-ghana', 'import-cars-from-china-to-georgia-2026-reexport-hub'],
  },

  'chinese-car-spare-parts-warranty-export-guide': {
    slug: 'chinese-car-spare-parts-warranty-export-guide', category: 'guide', categoryLabel: 'Buyer Guide',
    title: 'Chinese Car Spare Parts and Export Warranty Guide',
    excerpt: 'Understand Chinese car spare-parts availability and export warranty: three coverage models, VIN lookup, first-order spares and buyer safeguards.',
    expertInsight: 'A Chinese vehicle’s domestic warranty is not automatically valid overseas. Before buying, identify whether coverage comes from an official local OEM network, a written exporter parts arrangement, or no local warranty; then order a VIN-matched starter parts pack with the first shipment.',
    hero: '/images/services/after-sales.webp', date: '2026-07-15 09:00:00', readMin: 8,
    body: `Chinese car spare-parts availability is manageable when the importer plans by VIN before the first shipment; warranty is harder because three very different arrangements are often described with the same word. Get the provider, territory, term, exclusions, claim evidence and freight responsibility in writing.

## Three Warranty Arrangements

| Arrangement | Who handles claim | Strength | Limitation |
| --- | --- | --- | --- |
| Official local OEM warranty | Authorized local distributor | Local diagnosis/labor/parts | Only eligible local-spec vehicles |
| Exporter parts support | China exporter coordinates approved parts | Works in open markets | Local labor and freight may be buyer cost |
| Bare export/no local warranty | Importer | Lowest purchase price | Importer carries full risk |

![A vehicle inspector documenting an SUV's condition](/images/services/inspection.webp)

Never infer overseas coverage from a China-market warranty booklet. Ask whether the exact VIN appears in the destination network and obtain written claim steps.

![Automotive spare parts prepared for after-sales support](/images/services/after-sales.webp)

## Build a First-Order Parts Pack

For each model, price filters, brake wear parts, wiper/lighting items, suspension consumables, sensors prone to impact, body clips and one set of diagnostic/service consumables. High-voltage parts require trained handling; do not stock battery modules casually.

Use the VIN and electronic parts catalog. Model names can cover different engines, connectors and production revisions. Photograph labels and retain the original part number before ordering replacements.

![Changan CS55 Plus cockpit and dashboard](/images/vehicles/evautopro-changan-cs55-plus-console-01.webp)

The [Changan CS55 Plus](/cars/changan-cs55-plus/) illustrates the process: the importer should tie every fast-moving item to the exact exported trim/VIN, not merely search “CS55 Plus part” on a marketplace.

![Changan CS55 Plus cabin and seating](/images/vehicles/evautopro-changan-cs55-plus-space-01.webp)

## Questions Before Payment

- Who authorizes a claim and within what time?
- Are diagnostic labor and local labor covered?
- Who pays international freight and duty on replacement parts?
- Are consumables, collision and misuse excluded?
- How long are model-specific parts supplied?
- Can the supplier provide a VIN-linked catalog and quote?

**Best for:** dealers who hold service stock, train a workshop and sell a written local support policy.

**Not ideal for:** buyers expecting an official distributor to repair an unauthorized parallel-import vehicle for free.

Read the [China auto-parts sourcing guide](/news/guide-to-sourcing-chinese-auto-parts/) and verify the exporter before payment. WhatsApp [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20send%20a%20VIN-matched%20spare-parts%20and%20warranty%20plan) or [info@evautopro.com](mailto:info@evautopro.com).`,
    faqs: [
      { q: 'Do Chinese cars have an international warranty?', a: 'Not automatically. Confirm whether the VIN is covered by an official destination-country network or only by a written exporter parts arrangement.' },
      { q: 'Are Chinese car parts difficult to obtain?', a: 'They are easier when ordered by VIN and OEM part number. Dealers should import a fast-moving starter pack with the vehicles instead of waiting for a breakdown.' },
      { q: 'Who pays labor on an export warranty claim?', a: 'Only the written agreement answers this. Exporter support may supply a part while the importer pays local diagnosis, labor, freight or duty.' },
      { q: 'What spare parts should accompany the first order?', a: 'Filters, brake wear parts, wipers/lighting, common suspension consumables, clips, selected sensors and model-specific service items, all VIN matched.' },
    ], related: ['guide-to-sourcing-chinese-auto-parts', 'how-to-verify-a-chinese-car-exporter-before-you-pay', 'roro-vs-container-shipping-cars-from-china'],
  },

  'how-to-pay-chinese-car-exporter-tt-lc-guide': {
    slug: 'how-to-pay-chinese-car-exporter-tt-lc-guide', category: 'guide', categoryLabel: 'Buyer Guide',
    title: 'How to Pay a Chinese Car Supplier: T/T vs L/C',
    excerpt: 'Learn how to pay a Chinese car supplier using T/T 30/70 or L/C at sight, verify bank details, avoid soft clauses and reject unsafe payment channels.',
    expertInsight: 'T/T 30/70 is practical when the 70% balance is tied to VIN-level inspection and shipping readiness; L/C at sight shifts release to compliant documents but adds bank cost and documentary risk. In either method, the beneficiary must match the company on the contract and invoice.',
    hero: '/images/services/financing.webp', date: '2026-07-15 14:00:00', readMin: 8,
    body: `The safest common ways to pay a Chinese car supplier are T/T 30% deposit and 70% before shipment, or an irrevocable L/C at sight from acceptable banks. Neither method replaces exporter verification: the contract company, invoice issuer and bank beneficiary must match.

![Export professionals reviewing a vehicle shipment file](/images/services/export-process.webp)

## Payment Comparison

| Method | Best for | Main risk | Control |
| --- | --- | --- | --- |
| T/T 30/70 | Established supplier, small/mid orders | Deposit exposure | Inspection before balance |
| L/C at sight | Larger documentary shipments | Discrepant/soft documents | Bank-reviewed terms |
| Escrow | Platform-supported transaction | Fake/unlicensed intermediary | Verify regulated provider |
| Personal account/Western Union/crypto | None for B2B cars | Weak recovery/identity | Refuse |

![Trade-finance documents and payment planning](/images/services/financing.webp)

## Make T/T 30/70 Safer

Before 30%, verify registration/export authority and beneficiary. The contract should name models, quantity, Incoterm, delivery window and refund/default terms. Before 70%, receive VIN list, photos/video of actual units, inspection report and agreed shipping-readiness evidence. Payment does not itself transfer title; define that separately.

![A vehicle inspector checking an SUV before the balance payment](/images/services/inspection.webp)

## Avoid L/C Soft Clauses

L/C at sight pays against documents, not vehicle quality. Agree realistic presentation dates, ports, partial shipment, document wording and discrepancy handling. Reject clauses controlled only by the applicant or impossible certificates. Have both banks review the draft before issuance.

RMB settlement may be available through participating banks, but currency choice should follow the supplier invoice, importer rules and hedging needs. Do not convert through an unrelated personal account.

Link the payment to a real product such as [Geely Coolray](/cars/geely-coolray/) and require its exact trim/VIN in the commercial file. First complete the [exporter verification checklist](/news/how-to-verify-a-chinese-car-exporter-before-you-pay/).

![Geely Coolray cockpit and dashboard](/images/vehicles/evautopro-geely-coolray-console-01.webp)

**Never accept:** beneficiary mismatch, last-minute bank-detail change without independent callback, 100% to a personal account, Western Union or cryptocurrency for a normal B2B vehicle order.

WhatsApp [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20send%20your%20T%2FT%20and%20L%2FC%20payment%20terms) or [info@evautopro.com](mailto:info@evautopro.com).`,
    faqs: [
      { q: 'Is T/T 30/70 safe for buying cars from China?', a: 'It is common, but only after verifying the exporter and matching company bank account. Tie the 70% balance to VIN-level inspection and shipping readiness.' },
      { q: 'Is L/C safer than T/T?', a: 'It reduces payment risk when documents comply, but banks do not inspect vehicle quality. Poor wording and document discrepancies can still delay or trigger payment.' },
      { q: 'Can I pay a Chinese supplier in RMB?', a: 'Possibly through participating banks, subject to importer and supplier banking rules. Keep the currency and beneficiary consistent with the contract and invoice.' },
      { q: 'What payment methods should I refuse?', a: 'Personal accounts, Western Union, cryptocurrency and unexplained third-party beneficiaries are inappropriate for a normal B2B vehicle shipment.' },
    ], related: ['how-to-verify-a-chinese-car-exporter-before-you-pay', 'chinese-car-dealers-uae-vs-direct-import-2026', 'roro-vs-container-shipping-cars-from-china'],
  },

  'deepal-s05-vs-s07-vs-s09-which-to-import': {
    slug: 'deepal-s05-vs-s07-vs-s09-which-to-import', category: 'product', categoryLabel: 'Model Comparison',
    title: 'Deepal S05 vs S07 vs S09: Which Should You Import?',
    excerpt: 'Compare Deepal S05 vs S07 vs S09 by BEV/EREV powertrain, size, FOB price, range, buyer segment and container-shipping practicality.',
    expertInsight: 'The Deepal range splits at the powertrain: S05 is the lower-priced pure BEV for charging-ready cities; S07 is a mid-size EREV for broader infrastructure; S09 is a six-seat flagship EREV. Dealers should stock by charging reality and customer budget, not treat the three as simple size variants.',
    hero: '/images/vehicles/evautopro-deepal-s07-01.webp', date: '2026-07-16 09:00:00', readMin: 8,
    body: `Deepal S05 vs S07 vs S09 is primarily a powertrain and segment decision. The [S05](/cars/deepal-s05/) is a 4,620 mm pure BEV from $19,200 FOB; the [S07](/cars/deepal-s07/) is a 4,750 mm EREV from $24,800; the [S09](/cars/deepal-s09/) is a 5,205 mm six-seat flagship EREV from $36,500.

| Spec | S05 | S07 | S09 |
| --- | --- | --- | --- |
| Powertrain | BEV | EREV | EREV |
| Dimensions mm | 4620×1880×1605 | 4750×1930×1625 | 5205×1996×1800 |
| Power | 218 PS | 252 PS | 462 PS |
| Battery | 56.1 kWh | 31.7 kWh | 42 kWh |
| Electric range | 510 km CLTC | 200 km CLTC | 215 km CLTC |
| FOB range | $19,200–24,500 | $24,800–32,500 | $36,500–45,800 |

![Deepal S05 exterior](/images/vehicles/evautopro-deepal-s05-appearance-02.webp)

**S05 best for:** charging-ready urban markets and price-sensitive EV buyers. **Not ideal for:** markets banning neither fuel cars nor offering dependable charging, where EREV flexibility may sell more easily.

![Deepal S05 cockpit and dashboard](/images/vehicles/evautopro-deepal-s05-console-01.webp)

![Deepal S07 exterior](/images/vehicles/evautopro-deepal-s07-appearance-02.webp)

**S07 best for:** dealers needing a mid-size electric-driving SUV without dependence on public charging. **Not ideal for:** markets that legally admit only pure BEVs.

![Deepal S07 cockpit and dashboard](/images/vehicles/evautopro-deepal-s07-console-01.webp)

![Deepal S09 exterior](/images/vehicles/evautopro-deepal-s09-appearance-02.webp)

**S09 best for:** premium six-seat/family positioning. **Not ideal for:** entry-price inventory or container plans optimized around compact vehicles.

![Deepal S09 cockpit and dashboard](/images/vehicles/evautopro-deepal-s09-console-01.webp)

## Container Planning

S05 is easiest to combine because it is shortest/narrowest; S09 consumes much more length, width and weight. Do not infer an exact 40HQ count from length: request an engineered loading plan for the model mix.

For markets with uneven charging, see the [powertrain import guide](/news/bev-vs-phev-vs-erev-vs-hybrid-which-to-import/). WhatsApp [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20compare%20Deepal%20S05%20S07%20and%20S09%20for%20my%20market).`,
    faqs: [
      { q: 'Is Deepal S05 BEV or EREV?', a: 'S05 is the pure BEV in this comparison, with a 56.1 kWh battery and 510 km CLTC catalog range.' },
      { q: 'What is the difference between Deepal S07 and S09?', a: 'Both are EREVs, but S09 is a much larger six-seat flagship with 462 PS; S07 is a mid-size five-seat model with 252 PS.' },
      { q: 'Which Deepal is cheapest to import?', a: 'S05 has the lowest catalog FOB range at $19,200–24,500, before freight, tax and certification.' },
      { q: 'Which Deepal suits weak charging infrastructure?', a: 'S07 or S09 EREV provides fuel-backed range. Confirm local import rules because some EV-only incentives or bans distinguish BEV from EREV.' },
    ], related: ['deepal-s07-alternatives', 'bev-vs-phev-vs-erev-vs-hybrid-which-to-import', 'roro-vs-container-shipping-cars-from-china'],
  },

  'geely-coolray-vs-changan-cs55-plus-export': {
    slug: 'geely-coolray-vs-changan-cs55-plus-export', category: 'product', categoryLabel: 'Model Comparison',
    title: 'Geely Coolray vs Changan CS55 Plus for Export',
    excerpt: 'Compare Geely Coolray vs Changan CS55 Plus for export by FOB price, dimensions, power, right-hand-drive batch terms and dealer positioning.',
    expertInsight: 'Coolray is the smaller, lighter and sportier compact option; CS55 Plus provides more cabin/body size and torque at a slightly lower starting FOB price. Both have factory RHD batches at MOQ 20 and 45–60 day lead time, so RHD buyers should choose by segment—not assume one is more available.',
    hero: '/images/vehicles/evautopro-geely-coolray-01.webp', date: '2026-07-16 14:00:00', readMin: 8,
    body: `Geely Coolray vs Changan CS55 Plus is a choice between a smaller sporty compact SUV and a larger value-oriented compact SUV. Both are front-wheel-drive 1.5T/7DCT products in the current catalog and both support factory right-hand-drive batches with MOQ 20 and 45–60 day lead time.

| Spec | [Geely Coolray](/cars/geely-coolray/) | [Changan CS55 Plus](/cars/changan-cs55-plus/) |
| --- | --- | --- |
| Dimensions mm | 4330×1800×1609 | 4515×1865×1680 |
| Wheelbase | 2600 mm | 2656 mm |
| Power/torque | 177 PS / 255 Nm | 188 PS / 300 Nm |
| Transmission | 7-speed DCT | 7-speed DCT |
| FOB | $15,200–18,800 | $14,500–17,900 |
| Factory RHD | MOQ 20, 45–60 days | MOQ 20, 45–60 days |

![Geely Coolray exterior](/images/vehicles/evautopro-geely-coolray-appearance-03.webp)

**Coolray best for:** buyers prioritizing compact dimensions, lighter weight and Geely recognition. **Not ideal for:** customers who equate physical size with value.

![Geely Coolray cockpit and dashboard](/images/vehicles/evautopro-geely-coolray-console-01.webp)

![Changan CS55 Plus exterior](/images/vehicles/evautopro-changan-cs55-plus-appearance-03.webp)

**CS55 Plus best for:** family/value positioning, more torque and a lower catalog entry price. **Not ideal for:** dealers wanting the smallest urban footprint.

![Changan CS55 Plus cockpit and dashboard](/images/vehicles/evautopro-changan-cs55-plus-console-01.webp)

## RHD Ordering

Factory RHD is a batch product, not an immediate one-unit conversion. Confirm destination certification, steering specification, trim/colors and the 20-unit batch before deposit. Never convert steering after production for markets that restrict converted vehicles.

## Margin Logic

Do not invent a retail margin. Start from FOB range, then add freight, duty, VAT, certification, local warranty/parts and finance. CS55 Plus starts lower; Coolray may support a different retail position through brand demand. The destination's real retail and landed costs decide.

For African positioning, read [MG ZS vs Geely Coolray](/news/mg-zs-vs-geely-coolray-africa/) and the [Coolray export deep dive](/news/geely-coolray-export-deep-dive/).

WhatsApp [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20compare%20Coolray%20and%20CS55%20Plus%20RHD%20batch%20pricing).`,
    faqs: [
      { q: 'Which is larger, Coolray or CS55 Plus?', a: 'CS55 Plus is 185 mm longer, 65 mm wider and 71 mm taller, with a 56 mm longer wheelbase.' },
      { q: 'Which has more power?', a: 'CS55 Plus has 188 PS and 300 Nm versus Coolray at 177 PS and 255 Nm in the current catalog.' },
      { q: 'Are both available in right-hand drive?', a: 'Yes, as factory RHD batches with MOQ 20 and stated 45–60 day lead time. Confirm the exact destination specification before deposit.' },
      { q: 'Which is cheaper FOB?', a: 'The catalog ranges overlap; CS55 Plus starts lower at $14,500, while Coolray starts at $15,200. Compare the exact trim and landed cost.' },
    ], related: ['mg-zs-vs-geely-coolray-africa', 'geely-coolray-export-deep-dive', 'roro-vs-container-shipping-cars-from-china'],
  },

  'what-is-nevo-changan-new-energy-brand-explained': {
    expertInsight: 'In our experience the decision that actually costs money here is not NEVO-versus-Qiyuan branding but the A07 powertrain, and buyers routinely get it backwards. The BEV and EREV sit in the same $19,640 to $22,450 FOB band, so defaulting to the BEV to cut cost saves nothing while risking a car that strands customers wherever DC fast-charging is thin; where charging density is low, the EREV 1,570km combined range is the safer bet at the same price. And when you cross-check two supplier listings, the real red flag is a spec that differs between them, not one sheet reading Qiyuan and another reading NEVO.',
    slug: 'what-is-nevo-changan-new-energy-brand-explained', category: 'industry', categoryLabel: 'Industry & Policy',
    title: 'What Is NEVO? Changan\'s New Energy Export Brand Explained',
    excerpt: 'NEVO is Changan Auto\'s export brand name for its new-energy sub-brand, sold in China as Qiyuan (启源). Covers the NEVO Q05 and A07, real launch markets, and specs.',
    hero: '/images/vehicles/evautopro-nevo-a07-01.webp', date: '2026-07-18 09:00:00', readMin: 8,
    body: `NEVO is Changan Auto's dedicated new-energy sub-brand — the export-market name for what's sold inside China as **Changan Qiyuan (长安启源)**. If you've landed on a NEVO product listing and don't recognize the name, that's expected: it's the same manufacturer, the same engineering, and in most cases the same vehicle, just carrying the brand name Changan uses on its global site instead of the Chinese domestic name. EV Auto Pro currently offers two NEVO models for export: the compact electric [NEVO Q05](/cars/nevo-q05/) SUV and the mid-large [NEVO A07](/cars/nevo-a07/) sedan, available as either a full BEV or an extended-range EREV. Both are newly catalogued and made to order rather than held in stock.

## Why Haven't I Heard of NEVO Before?

If NEVO doesn't ring a bell, you're not missing something — it's a genuinely new name in most export markets. Major Chinese automakers spinning up dedicated new-energy sub-brands is a well-established industry pattern: large legacy OEMs increasingly separate their electric and range-extended vehicle lines under a distinct brand identity, distinct from their traditional combustion-engine model range. Changan has done this with Qiyuan domestically, and NEVO is the name that identity carries when the vehicles are sold outside China.

This is worth stating plainly because it changes how you should evaluate a NEVO listing: you are not looking at a small independent startup with an unproven supply chain, and you are not looking at a rebadge of an unrelated car. You are looking at Changan Auto's new-energy product line under an export-specific brand name. That said, EV Auto Pro is not going to assert a founding year, a specific export-country count, or a business-relationship history for NEVO beyond what can actually be confirmed — vague or invented "since 20XX" claims are exactly the kind of thing a buyer should distrust on any Chinese-EV listing, including ours. What we can confirm is the product data below: real specs, real launch markets, real delivery records.

Practically, the brand-name confusion resolves itself once you check the domestic model name. If a spec sheet, VIN plate, or supplier document references "Qiyuan" instead of "NEVO," that is not a red flag — it is the same vehicle under its China-market name.

## Is NEVO the Same Company as Changan?

Yes. NEVO is not a separate manufacturer, a joint venture with different ownership, or a third-party brand licensing Changan technology — it is Changan Auto's own new-energy sub-brand, and NEVO is specifically the name used for **export markets**, while Changan Qiyuan is the name used for the **China domestic market**. The two model names map directly:

- NEVO Q05 (export) = Qiyuan Q05 (China domestic name)
- NEVO A07 (export) = Qiyuan A07 (China domestic name)

This dual-naming approach is common with Chinese automakers building export-focused sub-brands — the export name is often chosen for easier pronunciation or trademark availability in international markets, while the domestic name stays in Chinese. It does not indicate two different products, two different quality standards, or two different supply chains. When you buy a NEVO Q05 or NEVO A07 through an export channel, you are buying the same engineering platform documented for the Chinese market, sold under the brand name Changan uses internationally.

If a supplier or listing uses "Qiyuan" and another uses "NEVO" for what looks like the identical vehicle, that's consistent — not a discrepancy to be suspicious of. If the specs actually differ between two listings claiming to be the same model, that's the thing worth questioning, not the brand name itself.

## What Models Does NEVO Currently Export?

Two NEVO models are in EV Auto Pro's export catalog today — one compact SUV and one mid-large sedan offered in two powertrain configurations:

| Spec | NEVO Q05 (BEV) | NEVO A07 (BEV) | NEVO A07 (EREV) |
| --- | --- | --- | --- |
| China domestic name | Qiyuan Q05 | Qiyuan A07 | Qiyuan A07 |
| Body type | Compact electric SUV | Mid-large sedan | Mid-large sedan |
| Motor | 120kW / 163PS, single front motor | 190kW / 255PS | 200kW / 268PS + 1.5L range-extender |
| Battery | 51.9kWh LFP (CATL) | 79kWh LFP | 35.1kWh |
| Range | 506km CLTC / 462km NEDC | 730km (CLTC) | 310km pure-electric / 1,570km combined |
| FOB price | $18,500–21,800 | $19,640–22,450 | $19,640–22,450 |
| Product page | [NEVO Q05](/cars/nevo-q05/) | [NEVO A07](/cars/nevo-a07/) | [NEVO A07](/cars/nevo-a07/) |

The Q05 is a pure BEV with no range-extender option. The A07 is the more flexible of the two: buyers can choose the full-battery BEV version for maximum range on a single charge (730km CLTC), or the EREV version, which pairs a smaller 35.1kWh battery with a 1.5L engine that generates electricity to extend total range to 1,570km — useful in markets where public DC fast-charging infrastructure is still limited. Which configuration fits a given market depends heavily on local charging density, so confirm the powertrain before placing an order rather than assuming BEV-by-default.

## Where Has NEVO Actually Been Sold?

Where NEVO has actually been sold is the question that separates marketing claims from confirmed facts, and it's worth answering narrowly rather than broadly.

The **NEVO Q05** launched in Thailand in May 2026, assembled there via CKD (complete knock-down kit assembly), and is also sold in Uzbekistan. Those are the two markets currently confirmed for this model.

The **NEVO A07** has confirmed real delivery records to Russia, Kyrgyzstan, and Saudi Arabia, moving through established export channels. That is a narrower, more specific claim than a generic "exported to dozens of countries" line you might see on a trading-platform listing — and it's deliberately narrow, because that's what can actually be confirmed.

![NEVO Q05 compact electric SUV, studio side profile](/images/vehicles/evautopro-nevo-q05-appearance-01.webp)

If a supplier tells you NEVO has an export history broader than these confirmed markets, ask for the specific country and shipment evidence rather than accepting a round-number country count. EV Auto Pro would rather tell you the confirmed, narrower list than repeat an unverifiable bigger one.

## Best For / Not Ideal For

**Best for:**
- Buyers who want current-generation LFP battery chemistry (CATL cells on the Q05) from an established, non-startup manufacturer.
- Fleet or dealer buyers in markets with developing charging infrastructure, where the A07 EREV's 1,570km combined range covers the gap a pure BEV can't.
- Buyers already comfortable with Changan as a manufacturer who want the new-energy product line specifically.

**Not ideal for:**
- Buyers who need a brand with a long, widely recognized export track record in their specific country — NEVO's confirmed export markets are currently limited to Thailand, Uzbekistan (Q05) and Russia, Kyrgyzstan, Saudi Arabia (A07). If your target market isn't on that list, treat it as unconfirmed territory and ask us directly before committing.
- Buyers who need a same-day answer on export-country count or company history beyond what's stated above — we won't manufacture a number we can't back up, and that means some questions get "we don't have a verified answer" instead of a confident-sounding guess.

## Ready to Order a NEVO Q05 or A07?

If you're evaluating the Changan NEVO lineup for your market, we can walk you through current spec sheets, confirm which powertrain configuration fits your charging infrastructure, and quote current FOB pricing for either model.

**Talk to us now:** WhatsApp [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%27d%20like%20current%20FOB%20pricing%20on%20the%20Changan%20NEVO%20Q05%20and%20A07) or email [info@evautopro.com](mailto:info@evautopro.com) — we reply within 24 hours, usually faster.`,
    faqs: [
      { q: 'Is NEVO a different manufacturer from Changan?', a: 'No. NEVO is Changan Auto\'s own export brand name for its new-energy sub-brand, sold in China as Changan Qiyuan (长安启源). The vehicles, engineering, and manufacturer are the same — only the brand name changes between the domestic and export markets.' },
      { q: 'What\'s the difference between NEVO Q05 and NEVO A07?', a: 'The Q05 is a compact electric SUV: 51.9kWh LFP battery, rated 506km CLTC / 462km NEDC, 120kW/163PS single motor. The A07 is a larger mid-large sedan offered as a 79kWh BEV (730km CLTC, 190kW/255PS) or as an EREV with a 1.5L range-extender, 35.1kWh battery, and 310km pure-electric range.' },
      { q: 'Where can I actually buy a NEVO today?', a: 'The NEVO Q05 launched in Thailand in May 2026 (CKD-assembled) and is sold in Uzbekistan. The NEVO A07 has confirmed real delivery records to Russia, Kyrgyzstan, and Saudi Arabia through established export channels. Ask us directly if your market isn\'t on this list.' },
      { q: 'Is the A07 EREV the same as a regular hybrid?', a: 'Not exactly. The NEVO A07 EREV pairs a 200kW/268PS motor with a 1.5L range-extender engine and a 35.1kWh battery. It drives as a pure EV for 310km on battery alone; after that, the engine generates electricity for the motor rather than driving the wheels directly, extending total combined range to 1,570km.' },
      { q: 'How much does a NEVO cost FOB?', a: 'NEVO Q05 is quoted FOB $18,500–21,800. NEVO A07 (either BEV or EREV configuration) is quoted FOB $19,640–22,450. Final pricing depends on trim and battery/powertrain configuration — confirm current numbers with EV Auto Pro before ordering.' },
    ], related: ['nevo-a07-buying-guide-bev-vs-erev', 'import-cars-from-china-to-uzbekistan-2026', 'how-to-choose-changan-suv'],
  },

  'import-cars-from-china-to-armenia-2026': {
    expertInsight: 'In our experience the number that sinks a first Armenian order is not the FOB gap between the X50 and the CS55 Plus but the type-approval line: Armenia registers vehicles on the EAEU EAC/OTTC regime, so a car documented to GCC only can clear customs and still fail to plate in Yerevan. We would not let the lower entry price decide the model on its own, because the CS55 Plus already carries EAC on our records while the EAC status of the X50 has to be confirmed before you order, not after the container is on the water. Two other things dealers routinely get wrong: the 20% VAT is not a flat share of the car, it lands on the customs value plus the duty already paid, and on EVs we would not quote anything duty-free off the 2026 quota until the State Revenue Committee confirms in writing that a resale importer qualifies at all.',
    slug: 'import-cars-from-china-to-armenia-2026', category: 'market', categoryLabel: 'Market & Import',
    title: 'Import Cars from China to Armenia (2026 Guide)',
    excerpt: 'Import cars from China to Armenia in 2026: the EAEU duty tiers (15-20% by vehicle age), 20% VAT, the Poti/Batumi shipping route via Georgia, and whether the new EV quota applies to dealers.',
    hero: '/images/vehicles/evautopro-geely-atlas-01.webp', date: '2026-07-18 09:00:00', readMin: 8,
    body: `To import cars from China to Armenia in 2026, a dealer bringing in a legal-entity shipment budgets three layers of cost: an age-based EAEU customs duty (15% of the customs value for cars up to 3 years old, rising steeply for older units), 20% VAT charged on the customs value plus duty, and freight routed through Georgia's Poti or Batumi port, since Armenia has no coastline of its own. A new EAEU quota also opens 15,000 duty-free electric and hybrid import slots for 2026, though it is not yet clearly confirmed whether a commercial dealer import qualifies for the customs-duty exemption or only the VAT relief. This guide breaks down the numbers, the shipping route, and the paperwork for a first order.

## What Does Vehicle Import Duty Cost in Armenia?

Armenia is a member of the Eurasian Economic Union (EAEU), so passenger vehicles do not clear at the general goods tariff — they follow their own age-and-engine-based schedule under the EAEU Common Customs Tariff. For a legal entity (dealer/importer) bringing in a car:

| Vehicle age | Duty rate | Basis |
| --- | --- | --- |
| Up to 3 years old | 15% | Customs (CIF) value |
| 3–7 years old | 20%, minimum €0.44/cm³ | Customs value or engine displacement — whichever is higher |
| Over 7 years old | Specific duty per cm³ | Fixed EUR/cm³ rate, steep enough to rule out most older used cars as a cost-effective import |

For a dealer sourcing new or current-model-year stock from China — the kind of order this route is built for — the 15% tier is normally the one that applies.

One important flag before you price a shipment: these figures come from [brokers.am's customs clearance guide](https://brokers.am/en/blog/avtomeqenaneri-maqsazercum), a private customs-broker resource, not Armenia's State Revenue Committee directly. We were not able to independently verify them against the official EAEU Common Customs Tariff or the relevant annex of Armenia's Tax Code at the time of writing. Treat the table above as a planning figure, not a quoted rate — have a licensed Armenian customs broker confirm the exact duty for your model year and engine size before signing a purchase contract.

## What Other Taxes Apply Besides Duty?

VAT in Armenia is 20%, and this figure is well confirmed across independent sources: the [US Commerce Department's trade.gov Armenia Import Tariffs guide](https://www.trade.gov/country-commercial-guides/armenia-import-tariffs), [PwC's Worldwide Tax Summaries](https://taxsummaries.pwc.com/armenia/corporate/other-taxes), and [armenian-lawyer.com's import compliance guide](https://armenian-lawyer.com/business-immigration/armenia-import-customs-procedures-compliance-guide/) all agree on the rate. The important detail dealers miss: VAT is applied to the customs value **plus** the duty already paid, not to the customs value alone. Budget it as a tax on a tax, not a flat 20% of the car's price.

There is also a separate environmental tax for vehicles over 5 years old when the importer is a legal entity. Broker sources put the rate around 2% at 6 years old, scaling with age, but we could not confirm an exact official schedule — if your order includes any vehicle past the 5-year mark, get the current environmental-tax figure in writing from your broker before quoting a retail price.

![Passenger vehicles boarding a RoRo vessel at a commercial port](/images/services/shipping.webp)

## Does the 2026 EAEU EV Quota Help a Dealer Importing for Resale?

Effective January 1, 2026, the Eurasian Economic Commission opened a duty-free quota of 15,000 electric and hybrid vehicles (model years 2024–2026) across Armenia, Belarus and Kyrgyzstan combined. This is confirmed through the [EEC's own announcement](https://eec.eaeunion.org/en/news/mezhpravsovet-predostavil-tarifnuyu-lgotu-na-vvoz-elektromobiley-v-armeniyu-belarus-i-kyrgyzstan-v-2/) and reported by [Armenpress](https://armenpress.am/en/article/1237410) and [Arka.am](https://arka.am/en/news/business/armenia-will-be-granted-duty-free-quota-for-import-of-15-000-electric-vehicles-in-2026-/).

Here is the part that matters before you build a business case around it: the sources do not fully agree on who qualifies.

- The EEC's own notice restricts the **customs-duty exemption** to permanent residents of Armenia, Belarus or Kyrgyzstan, and explicitly bars resale to residents of Russia or Kazakhstan — language that reads as a personal-use benefit, not a dealer allocation.
- Armenpress and Arka.am describe the quota more broadly as covering "electric vehicles including hybrids," with the **VAT exemption** extended to both individuals and legal entities.

So the VAT-only relief looks more plausibly available to a legal-entity dealer than the customs-duty exemption does. Whether a China-import dealer bringing EVs in for resale can access the duty-free portion of this quota at all is **not clearly confirmed** by any source we found. Do not promise a customer duty-free EV pricing until you have direct written confirmation from Armenia's State Revenue Committee (petekamutner.am / src.am) or the EEC on how the quota applies to commercial imports.

## What's the Shipping Route from China to Yerevan?

Armenia is landlocked, so every car arriving from China moves through a neighboring country's port. Multiple independent freight forwarders — [Sino-Shipping](https://www.sino-shipping.com/shipping-from-china-to-armenia/), [Basenton](https://www.basenton.com/shipping-from-china-to-armenia/) and [SDI Logistics](https://www.sdilogistics-shippings.com/ocean-freight/four-transportation-routes-from-china-to.html) — converge on the same route: sea freight from China to Georgia's Poti or Batumi port, roughly 35–45 days transit, followed by RoRo or trucking overland along the Tbilisi–Yerevan corridor into Armenia.

There is no Armenian government source confirming this route directly (Armenia has no ports of its own), but the consensus across independent commercial sources is consistent enough to plan around. If you're new to this corridor, it's worth reading our [Georgia import and re-export guide](/news/import-cars-from-china-to-georgia-2026-reexport-hub/) first — Georgia's Poti and Batumi ports are the same gateway Armenia-bound cars pass through, and that guide covers Georgian port handling, the 180-day re-export refund mechanism, and documentation in more depth.

![Export professionals reviewing a vehicle shipment file](/images/services/export-process.webp)

## Jetour X50 or Changan CS55 Plus: Which Fits a First Armenian Order?

Both are current-model-year (2026) compact SUVs, which keeps them in the 15% duty tier rather than the steeper 3–7-year bracket. They differ on availability, though: the CS55 Plus is held in stock (roughly 12-day dispatch), while the X50 is made to order on about a 35-day lead time — a real factor when you're planning a first shipment's timing.

| | [Jetour X50](/cars/jetour-x50/) | [Changan CS55 Plus](/cars/changan-cs55-plus/) |
| --- | --- | --- |
| Body type | Compact SUV | Compact SUV |
| FOB price (China) | $9,000 – $13,500 | $14,500 – $17,900 |
| Availability | Made to order, ~35-day lead time | In stock, ~12-day dispatch |
| Certification on record | GCC | GCC + EAC |
| Market position | Entry-level urban compact SUV | Changan's best-selling compact SUV |
| Fits best | A value-conscious first order, lower entry price | Buyers who want the proven, higher-volume model — and EAC already on record |

![Jetour X50 official UAE marketing campaign shot](/images/vehicles/evautopro-jetour-x50-appearance-01.webp)

The X50's lower FOB gives a first-time Armenian importer more room to absorb the 15% duty and 20% VAT stack while still landing at a competitive retail price. The CS55 Plus costs more per unit but carries best-seller status, which matters if you're trying to move volume quickly in a market where buyers may not yet recognize the brand. Neither figure above includes freight, duty or VAT — those are quoted per shipment once route and quantity are confirmed.

One certification point specific to Armenia: as an EAEU member state, Armenia registers vehicles under the EAEU type-approval (EAC/OTTC) regime, not the GCC standard used in Gulf markets. The CS55 Plus already carries EAC on our records; the X50's export program is documented to GCC only, so its EAC/EAEU-registration status must be confirmed for Armenia before you order. Ask us to verify the exact type-approval position for your chosen model and trim — it's the difference between a car that can be registered in Yerevan and one that clears customs but can't be plated.

![Changan CS55 Plus — Changan's best-selling export SUV, real production unit](/images/vehicles/evautopro-changan-cs55-plus-appearance-01.webp)

## What Documents Does Armenian Customs Require?

Prepare this set before the vehicle loads in China, then have your Armenian broker confirm anything specific to your importer registration:

- Customs declaration filed through Armenia's electronic DTI system
- Commercial invoice / sales contract
- Packing list
- Bill of Lading (or CMR for the overland leg from Georgia)
- Certificate of origin
- For used vehicles: proof of prior registration/ownership

This list is confirmed by [armenian-lawyer.com's import procedures guide](https://armenian-lawyer.com/business-immigration/armenia-import-customs-procedures-compliance-guide/) and the [US Commerce Department's Armenia import requirements guide](https://www.trade.gov/country-commercial-guides/armenia-import-requirements-and-documentation). Keep the VIN, invoice value and model description consistent across every document — a mismatch between the commercial invoice and the DTI declaration is one of the most common reasons a shipment gets held at clearance.

## Who Is This Import Route Best For?

**Best for:** Armenian dealers and importers doing legal-entity shipments of new or current-model-year Chinese SUVs, who can budget the 15% duty + 20% VAT stack, route through Georgia's Poti/Batumi ports, and want to start with a value-priced model like the [Jetour X50](/cars/jetour-x50/) or a proven seller like the [Changan CS55 Plus](/cars/changan-cs55-plus/).

**Not ideal for:** anyone planning to import a car older than 7 years — the specific per-cm³ duty tier at that age is intentionally punitive and rarely worth it economically. It's also not the right route for a buyer counting on the 2026 EV quota as a guaranteed duty-free path for resale stock — the customs-duty exemption appears, on the EEC's own wording, to be restricted to permanent residents importing for personal use, with resale to Russia or Kazakhstan explicitly barred. Confirm your eligibility in writing with Armenia's State Revenue Committee before pricing any EV order around that quota.

## Get a Landed-Cost Quote Before You Order

Armenia's vehicle duty tiers, the environmental tax schedule, and the reach of the 2026 EV quota all have gaps that only a licensed Armenian broker or the State Revenue Committee can close with certainty. What we can do from the China side is quote your FOB price, prepare export documentation, and route the shipment through Poti or Batumi — send us your target model and quantity and we'll return a full quote so your local broker can confirm the final landed numbers.

**Sources & further reading:** [brokers.am — car customs clearance guide](https://brokers.am/en/blog/avtomeqenaneri-maqsazercum) · [trade.gov — Armenia Import Tariffs](https://www.trade.gov/country-commercial-guides/armenia-import-tariffs) · [trade.gov — Armenia Import Requirements and Documentation](https://www.trade.gov/country-commercial-guides/armenia-import-requirements-and-documentation) · [PwC Worldwide Tax Summaries — Armenia](https://taxsummaries.pwc.com/armenia/corporate/other-taxes) · [armenian-lawyer.com — Import Customs Procedures & Compliance Guide](https://armenian-lawyer.com/business-immigration/armenia-import-customs-procedures-compliance-guide/) · [EEC official announcement — 2026 EV quota](https://eec.eaeunion.org/en/news/mezhpravsovet-predostavil-tarifnuyu-lgotu-na-vvoz-elektromobiley-v-armeniyu-belarus-i-kyrgyzstan-v-2/) · [Armenpress](https://armenpress.am/en/article/1237410) · [Arka.am](https://arka.am/en/news/business/armenia-will-be-granted-duty-free-quota-for-import-of-15-000-electric-vehicles-in-2026-/). Always confirm current duty, VAT and quota rules with Armenia's State Revenue Committee or a licensed customs broker before finalizing an order.

**Talk to us:** WhatsApp [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%20need%20an%20Armenia%20vehicle%20import%20quote) or email [info@evautopro.com](mailto:info@evautopro.com) — we reply within 24 hours, usually faster.`,
    faqs: [
      { q: 'What is the customs duty on a car imported from China to Armenia?', a: 'Under the EAEU Common Customs Tariff, a legal-entity import pays 15% of the customs (CIF) value for a vehicle up to 3 years old, 20% of customs value with a minimum of €0.44/cm³ of engine displacement for a 3-7 year old car, and a steep specific per-cm³ duty for anything older. These figures come from a customs-broker source and are not yet confirmed against Armenia\'s State Revenue Committee directly — verify with a licensed broker before pricing.' },
      { q: 'How much VAT do I pay importing a car into Armenia?', a: '20% VAT, applied to the customs value plus the duty already paid, not to the customs value alone. This rate is confirmed by the US Commerce Department\'s trade.gov guide and PwC\'s Worldwide Tax Summaries. A separate environmental tax also applies to legal-entity imports of vehicles over 5 years old.' },
      { q: 'Can a dealer import electric vehicles into Armenia duty-free under the 2026 quota?', a: 'Armenia has a 2026 EAEU quota for 15,000 duty-free EVs/hybrids, but sources disagree on scope: the EEC\'s own notice restricts the customs-duty exemption to permanent residents importing for personal use, while Armenpress and Arka.am describe a broader VAT exemption for both individuals and legal entities. Whether a China-import dealer qualifies for the duty-free portion is not clearly confirmed — get written confirmation from Armenia\'s State Revenue Committee before pricing an order around it.' },
      { q: 'How do cars ship from China to Armenia since it has no ports?', a: 'Cars move by sea freight from China to Georgia\'s Poti or Batumi port (roughly 35-45 days transit), then overland by RoRo or truck along the Tbilisi-Yerevan corridor into Armenia. This route is confirmed by multiple independent freight forwarders, though no Armenian government source verifies it directly since the country is landlocked.' },
      { q: 'What documents does Armenian customs require for an imported car?', a: 'You need a customs declaration filed through Armenia\'s electronic DTI system, commercial invoice or sales contract, packing list, Bill of Lading or CMR, certificate of origin, and for used vehicles, proof of prior registration or ownership. Keep the VIN and invoice value consistent across every document to avoid clearance delays.' },
    ], related: ['import-cars-from-china-to-georgia-2026-reexport-hub', 'import-cars-from-china-to-kazakhstan-2026', 'bev-vs-phev-vs-erev-vs-hybrid-which-to-import'],
  },
  'volkswagen-china-export-program-explained': {
    expertInsight: 'In our sourcing experience the costliest mistake is not the badge but the name: a China quote for a VW Passat can mean two entirely different cars — the FAW-Volkswagen Magotan (rebadged Passat for Kazakhstan only) or the separate SAIC-Volkswagen Passat Pro sold in China and Uzbekistan — and we cannot substitute one for the other. So before comparing a single FOB figure in the 21,420 to 28,736 dollar range, pin down which joint venture built the unit and which of the three markets you are actually shipping into (UAE and Saudi Arabia live since November 2025, Kazakhstan only certified in July 2026 for an H2 2026 launch). And because the program only began shipping in September 2025, every car is made to order on a roughly 30-day lead time with no ready stock — so for a Kazakhstan buyer the real move is locking allocation now, not waiting for units that do not yet sit at port.',
    slug: 'volkswagen-china-export-program-explained', category: 'industry', categoryLabel: 'Industry & Policy',
    title: 'Volkswagen\'s China Export Program Explained: What Buyers Need to Know',
    seoTitle: 'Volkswagen China Export Program Explained (2026)',
    excerpt: 'FAW-Volkswagen shipped 554 Magotan and Sagitar units from Shanghai Port in September 2025 as China\'s first official VW export. Here\'s how the program works.',
    hero: '/images/vehicles/evautopro-volkswagen-magotan-01.webp', date: '2026-07-18 10:30:00', readMin: 8,
    body: `Volkswagen's China export program is real and factory-backed — not a grey-market rebadge job. In September 2025, FAW-Volkswagen (one of Volkswagen's two Chinese joint-venture manufacturers) shipped 554 Magotan and Sagitar units out of Shanghai Port bound for the Middle East, marking China's first official Volkswagen export shipment. Volkswagen Brand Middle East's own General Manager personally received the first unit at the handover ceremony. The flagship model of that program, the [Volkswagen Magotan](/cars/volkswagen-magotan/), has been on sale in the UAE and Saudi Arabia since November 2025, with Kazakhstan completing certification in July 2026.

## Is This Actually an Official Volkswagen Program, or Just a Rebadged Export Car?

Whether the Volkswagen China export program is official is the question every skeptical buyer should ask first, and it's a fair one — plenty of "China export" listings are grey-market vehicles with no factory involvement at all. The Magotan export program is different in one specific, checkable way: it wasn't handed off quietly. When the first 554 units (a mix of Magotan and Sagitar) left Shanghai Port in September 2025, Volkswagen Brand Middle East's own General Manager was present to personally receive the first unit at the handover ceremony. That's a regional brand executive, not a third-party distributor or reseller, putting their name on the shipment.

The Magotan itself is built by FAW-Volkswagen — one of Volkswagen's two long-running joint-venture manufacturers in China (the other being SAIC-Volkswagen, which matters later in this article). In China, the Magotan (迈腾) is FAW-Volkswagen's flagship mid-size sedan. This September 2025 shipment was the model's, and the program's, first-ever official export run — meaning there's no decade of export history to point to yet, but there is a documented factory-to-market handover to anchor the claim of "official" on.

For a buyer, the practical takeaway is: verify the shipment date, the port, and the receiving party independently if you want extra assurance — all three are specific enough to check, which is itself a signal of a real program rather than a marketing claim.

## Which Markets Can Actually Buy the Export Magotan Right Now?

As of July 2026, the program covers three markets at three different stages — worth knowing before you inquire, so you're not asking for something that isn't sellable in your country yet.

| Market | Status | Detail |
|---|---|---|
| UAE | Live | On sale since November 2025 |
| Saudi Arabia | Live | On sale since November 2025 |
| Kazakhstan | Certified, pre-sales | Certification completed July 2026; sales expected H2 2026 via distributor Orbis Auto/Mercur Autos |

UAE and Saudi Arabia are the most mature part of the program — both have had live retail availability for roughly eight months as of this writing. Kazakhstan is the newest addition: certification cleared in July 2026, and the distributor network (Orbis Auto and Mercur Autos) is already named, but actual sales are expected in the second half of 2026 rather than immediately. If you're outside these three markets, the honest answer is that this program hasn't been confirmed to extend there yet — ask directly rather than assuming coverage.

## Is the Kazakhstan "Passat" the Same Car as the Magotan — or a Different Vehicle Entirely?

Whether the Kazakhstan Passat and the Magotan are the same car is the single most important clarification in this article, because it's where buyers researching Volkswagen exports online are most likely to get confused.

For the Kazakhstan market specifically, FAW-Volkswagen's Magotan will be sold under the name **"Passat"** rather than "Magotan." Mechanically and in every spec that matters, it's the same export vehicle described in this article — just rebadged for that one market.

Here's the part that trips people up: Volkswagen's *other* Chinese joint venture, SAIC-Volkswagen, builds and sells its own, completely separate model also called **"Passat Pro"** — sold in China and Uzbekistan. Same brand, same name (Passat), but two different cars from two different joint-venture manufacturers, with no shared platform lineage implied by this naming overlap.

If you're sourcing from China and someone quotes you a "VW Passat," the first question to ask is which joint venture built it — FAW-Volkswagen (the Magotan-based export car, rebadged Passat for Kazakhstan only) or SAIC-Volkswagen (the separate Passat Pro, sold in China and Uzbekistan). Confirm the manufacturer and market before assuming you're getting the model described in this article.

## What Engine and Spec Options Does the Export Magotan Come With?

The export Magotan is offered with two turbocharged four-cylinder options, split across trim levels:

| Spec | 1.4T (Comfort / Luxury) | 2.0T (top Luxury trim) |
|---|---|---|
| Power | 150 hp (110 kW) | 186 hp (137 kW) |
| Torque | 250 N·m | 320 N·m |
| Transmission | Dry 7-speed DCT | Wet 7-speed DCT |

Both engines sit in the same body: 4,866mm long × 1,832mm wide × 1,479mm tall, on a 2,871mm wheelbase. For the 1.4T, curb weight is 1,452kg, top speed is 210 km/h, and 0–100 km/h takes 9.4 seconds; equivalent performance figures for the 2.0T aren't published in our current spec data — expect the more powerful 2.0T to be at least as quick. Note the transmission difference too: the 1.4T uses a dry-clutch 7-speed DCT, while the 2.0T uses a wet-clutch 7-speed DCT — wet clutches are the more common choice for handling higher torque loads over sustained driving, which is consistent with the 2.0T's higher 320 N·m figure versus the 1.4T's 250 N·m. Buyers cross-shopping mid-size sedans for the Middle East or Central Asia should note the 2.0T is reserved for the top Luxury trim only; the 1.4T covers both Comfort and Luxury, so the entry point into the Magotan lineup is a 1.4T Comfort car, not the 2.0T.

## What Does It Cost, and How Do You Actually Order One?

FOB pricing for the export Magotan runs **$21,420–$28,736**, spanning the trim and engine choices described above. Full trim-by-trim pricing and spec detail is on the [Volkswagen Magotan product page](/cars/volkswagen-magotan/).

Because this is a newly catalogued export model — the program itself only started shipping in September 2025 — it is currently made to order rather than held in ready stock. MOQ is 1 unit, with a lead time of roughly 30 days. That's a meaningfully different buying process than sourcing an established export model with units already sitting at port; budget the extra weeks accordingly.

One thing this article deliberately does not do is quote you a landed cost including duty, VAT, or registration fees — those rules are set by each destination country, change on their own schedule, and differ by market. If you're importing into Kazakhstan specifically, see our [Kazakhstan import guide](/news/import-cars-from-china-to-kazakhstan-2026/) for current duty and VAT figures; for UAE buyers weighing this against a local dealer, see our [UAE dealers vs. direct import guide](/news/chinese-car-dealers-uae-vs-direct-import-2026/). Always confirm current rates with your customs broker before finalizing a budget.

## Best For / Not Ideal For

**Best for:**
- Buyers in the UAE or Saudi Arabia who want a globally recognized Volkswagen badge in the mid-size sedan segment, available for order today.
- Kazakhstan buyers or distributors planning around an H2 2026 launch window, who want to lock in early with Orbis Auto/Mercur Autos or a China-side exporter ahead of local retail.
- Buyers who want engine choice — 1.4T for a lower entry price, or 2.0T on the top Luxury trim for more power.
- Buyers comfortable with a made-to-order process (roughly 30 days) rather than needing a unit shipped this week.

**Not ideal for:**
- Buyers needing immediate stock — this model has no ready stock on hand; every order is made to order.
- Buyers in markets outside UAE, Saudi Arabia, and Kazakhstan — the program has not been confirmed to extend further yet, and we won't claim coverage that isn't documented.
- Anyone who was actually looking for SAIC-Volkswagen's Passat Pro (the China/Uzbekistan model) — this is a different car from a different joint venture, and we cannot substitute one for the other.

## How Do You Get a Quote for the Export Magotan?

If you're sourcing the Volkswagen Magotan for the UAE, Saudi Arabia, or Kazakhstan, reach out with your target market and trim and we'll confirm current FOB pricing and allocation against the September 2025 export program.

[WhatsApp: +86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%27m%20interested%20in%20the%20Volkswagen%20Magotan%20export%20program%20%28FOB%20pricing%20%2B%20lead%20time%29.) · [info@evautopro.com](mailto:info@evautopro.com)`,
    faqs: [
      { q: 'Is the Magotan a genuine official Volkswagen export model?', a: 'Yes — it\'s the flagship model of FAW-Volkswagen\'s first-ever official export program. 554 Magotan and Sagitar units departed Shanghai Port in September 2025 for the Middle East, with Volkswagen Brand Middle East\'s own General Manager receiving the first unit at the handover ceremony.' },
      { q: 'Is "Magotan" the same car as the Kazakhstan-market "Passat"?', a: 'Yes, for the Kazakhstan case specifically — FAW-Volkswagen\'s Magotan is rebadged "Passat" for the Kazakhstan market, certified July 2026. This is different from SAIC-Volkswagen\'s own separate "Passat Pro" sold in China and Uzbekistan — same name, two different cars from two different joint ventures.' },
      { q: 'What powertrain options are available?', a: 'Two: a 1.4T (150 hp / 110 kW / 250 N·m, dry 7-speed DCT) on Comfort and Luxury trims, or a 2.0T (186 hp / 137 kW / 320 N·m, wet 7-speed DCT) on the top Luxury trim only. Both share the same body: 4,866×1,832×1,479mm, 2,871mm wheelbase. The 1.4T is rated at 1,452kg, 210 km/h top speed and 0–100 km/h in 9.4 seconds; equivalent figures for the 2.0T are not published in our spec data.' },
      { q: 'Which markets can this ship to today?', a: 'The UAE and Saudi Arabia have been live since November 2025 — retail-ready today. Kazakhstan completed certification in July 2026, with sales expected in the second half of 2026 through distributor Orbis Auto/Mercur Autos, where the car will be sold as the "Passat." No other markets are confirmed for this program yet.' },
      { q: 'What\'s the MOQ and lead time?', a: 'This is a newly catalogued model within the export program, so it\'s made to order rather than shipped from ready stock — MOQ is 1 unit, with a lead time of roughly 30 days from confirmed order to production slot. Contact us for current factory allocation before you finalize a purchase timeline.' },
    ], related: ['import-cars-from-china-to-kazakhstan-2026', 'chinese-car-dealers-uae-vs-direct-import-2026', 'how-to-verify-a-chinese-car-exporter-before-you-pay'],
  },
  'jetour-x90-plus-import-guide-2026': {
    expertInsight: 'In our experience the number that actually decides a Jetour X90 Plus deal is registered engine displacement, not the FOB price. The 1.6TGDI and 2.0TGDI badges are marketing names rather than the exact cubic-centimeter figure Egyptian customs uses to band duty, and a variant that registers above 1,600cc flips customs duty from 30% to 100% of value, dwarfing any few-hundred-dollar swing in the FOB quote. We confirm the exact cc on the certificate before letting a buyer commit to Egypt, and we flag the reverse trap for Russia, where both engines sit above the 160PS line and never qualify for the low personal-use recycling-fee rate that general import guides tend to quote.',
    slug: 'jetour-x90-plus-import-guide-2026', category: 'guide', categoryLabel: 'Buyer Guide',
    title: 'Jetour X90 Plus Import Guide: Specs, Pricing, Markets (2026)',
    excerpt: 'A decision-stage import guide to the Jetour X90 Plus flagship 7-seater: full engine and dimension specs, the real FOB price range ($12,990-$26,500), current official export markets, and sourced 2026 duty/VAT rates for UAE, Saudi Arabia, Qatar, Nigeria, Egypt, Kazakhstan, and Russia.',
    hero: '/images/vehicles/evautopro-jetour-x90-plus-01.webp', date: '2026-07-18 12:00:00', readMin: 11,
    body: `The Jetour X90 Plus is a full-size, factory 5/6/7-seat flagship SUV built on a front-wheel-drive ICE platform, positioned as Jetour's premium three-row option for buyers who need genuine cabin space rather than a compact crossover with an extra row squeezed in. It's offered with two turbocharged engines — a 1.6TGDI (145kW/197PS) or a flagship 2.0TGDI (187kW/254PS) — both paired to a 7-speed wet dual-clutch transmission. Trade-platform FOB listings currently range from $12,990 to $26,500 depending on engine, trim, and seat configuration, though Jetour has not published an official factory list price. This guide covers the full spec sheet, real current import markets, and the duty/tax structure you'll actually face before you commit to an order.

## What Is the Jetour X90 Plus?

The Jetour X90 Plus sits at the top of Jetour's SUV lineup as the brand's premium flagship 7-seater — a full-size, internal-combustion SUV built on a front-wheel-drive layout with factory 5, 6, or 7-seat configurations depending on which trim you order. It's positioned above the smaller [Jetour X70 Plus](/cars/jetour-x70-plus/) for buyers who need genuine third-row space rather than an occasional-use rear bench bolted onto a compact-class platform.

At 4858mm long, 1925mm wide, and 1780mm tall on a 2850mm wheelbase, the X90 Plus is built for markets where family size, ride-hailing fleets, or multi-generational travel make a true 3-row SUV a practical requirement rather than a luxury. It's currently certified and sold through official or regional-dealer channels across seven markets spanning the Gulf, North Africa, West Africa, Russia, and Central Asia — see the [full X90 Plus product page](/cars/jetour-x90-plus/) for the complete spec sheet and current photos.

The rest of this guide breaks down engine choices, cargo capacity, real FOB pricing, and the duty/tax structure you'll face in each import market.

## What Engine and Performance Specs Does the Jetour X90 Plus Offer?

The X90 Plus is offered with two turbocharged gasoline engines, both paired to the same 7-speed wet dual-clutch transmission (DCT) driving the front wheels:

| Spec | 1.6TGDI (Entry) | 2.0TGDI (Flagship) |
|---|---|---|
| Power | 145 kW / 197 PS | 187 kW / 254 PS |
| Torque | 290 N·m | 390 N·m |
| Transmission | 7-speed wet DCT | 7-speed wet DCT |
| Drive layout | FWD | FWD |

Jetour rates the flagship 2.0TGDI at a 190 km/h top speed; a top-speed figure for the entry 1.6TGDI isn't published in our spec data.

The choice between the two comes down to how the vehicle will actually be used. The 1.6TGDI's 290N·m is adequate for city and highway driving with a typical passenger load, and a smaller-displacement engine generally means lower running costs and — depending on the destination market's tax bands — a lighter duty bill (Egypt, for example, tiers customs duty by engine displacement; see the tax section below). The 2.0TGDI's extra 100N·m of torque and 57PS matters more when the vehicle is regularly loaded with 6-7 occupants plus cargo, or used in hillier terrain. Neither engine is offered with a hybrid or EV powertrain in the specs provided — this is a pure ICE lineup.

## What Are the Dimensions, Weight, and Cargo Capacity?

| Spec | Value |
|---|---|
| Length x Width x Height | 4858 x 1925 x 1780 mm |
| Wheelbase | 2850 mm |
| Weight | 1742 kg |
| Seating configuration | 5, 6, or 7 seats (factory options) |
| Cargo (5-seat, seats up) | 486 L |
| Cargo (all seats folded) | 1052 L |

At 4858mm long and riding on a 2850mm wheelbase, the X90 Plus falls into the full-size SUV class — long enough to give the second and third rows genuine legroom rather than the compressed +2 seating common in smaller 7-seat crossovers. The 1742kg factory weight is worth flagging for two practical reasons: it feeds into recycling/utilization fee calculations in markets like Russia and Kazakhstan where fees are partly displacement- or weight-linked, and it's a data point your freight forwarder will need for accurate shipping cost quotes.

Cargo capacity swings from 486L in the 5-seat configuration with seats up to 1052L with the rear seats folded flat — enough for the vehicle to double as family hauler and cargo runner without needing a roof box for most loads. If your use case is fleet or commercial (ride-hailing, tour operators), confirm which seat configuration (5/6/7) your specific export unit ships in, since cargo volume changes meaningfully between configurations.

## How Much Does the Jetour X90 Plus Cost to Import (FOB Pricing)?

Current FOB (Free On Board) prices on trade platforms for the Jetour X90 Plus range from $12,990 to $26,500, depending on engine (1.6TGDI vs 2.0TGDI), seat configuration (5/6/7), and trim level. Jetour has not published an official factory list price for the X90 Plus, so this range reflects real listings on trade platforms rather than a manufacturer MSRP — treat it as a market indicator, not a locked-in quote.

That's an important distinction for budgeting: FOB price alone tells you what you'd pay to get the vehicle loaded onto a vessel at the export port. It does not include freight, insurance, the destination country's customs duty and VAT (see the next section), registration, or any dealer/agent margin layered on by a local distributor. On a vehicle in this price bracket, duty and tax alone can add anywhere from roughly 10% of value (Qatar, at the low end) to well over 100% (Egypt, at the high end for larger-displacement engines) — so the FOB figure is the starting point of a landed-cost calculation, not the answer to it.

Before placing an order, request a current, written FOB quote tied to your exact spec (engine, seat count, trim) and target port — trade-platform listing ranges move with demand and shouldn't be treated as a fixed price.

## Which Markets Can You Currently Import the Jetour X90 Plus Into?

Per official and regional-dealer sources, the Jetour X90 Plus is currently sold through official or regional-dealer channels in seven markets: Saudi Arabia, UAE, Qatar, Russia, Kazakhstan, Egypt, and Nigeria.

The vehicle carries GCC conformity certification, covering the Gulf Cooperation Council markets (Saudi Arabia, UAE, Qatar), and EAC (Eurasian Conformity) certification, covering Russia and Kazakhstan. Egypt and Nigeria are covered through regional-dealer presence per the source data, separate from the GCC/EAC certification schemes.

If your target market isn't on this list, that doesn't automatically rule out import — it means there's no confirmed official or dealer channel yet, and you'd need to independently verify homologation, type-approval, and certification requirements with your destination country's transport/customs authority before committing to an order. Grey-market or parallel import into a country without an established X90 Plus presence carries meaningfully more compliance risk (and often a longer, costlier homologation process) than ordering into one of the seven markets above.

For any of these seven markets, confirm current certification validity with your supplier before finalizing an order — vehicle certification schemes are periodically updated, and a certificate valid today may need renewal or revalidation by the time your order ships.

## What Import Duties and Taxes Should You Budget For?

Duty and tax structures vary significantly by market and change periodically, so treat the figures below as a starting point for budgeting, not a final landed-cost number. All figures were checked against official/authoritative sources in July 2026 — verify current rates with a licensed customs broker in your destination country before ordering.

| Market | Customs Duty | VAT / Other Taxes |
|---|---|---|
| UAE | 5% of CIF value (GCC common external tariff) | 5% VAT |
| Saudi Arabia | ~5% of CIF value (GCC common external tariff) | 15% VAT (ZATCA) |
| Qatar | 5% of CIF value (ad valorem) | No VAT currently in effect |
| Nigeria | 5% (used vehicles) / 10% (new vehicles) — effective July 1, 2026 | VIN-based customs valuation system + Green Tax Surcharge (from July 1, 2026) |
| Egypt | 30% (engines ≤1,600cc) / 100% (engines >1,600cc) | 14% VAT + 3–8.5% development/service fee |
| Kazakhstan | EAEU Unified Customs Tariff — 15% ad valorem (company imports); personal imports use a per-cm³ combined payment scaled by vehicle age | 16% VAT (from January 1, 2026) |
| Russia | Utilization/recycling fee restructured December 1, 2025, calculated by engine displacement and power | Both X90 Plus engines (197PS/254PS) exceed the 160PS threshold for Russia's preferential personal-use recycling-fee rate — standard/commercial fee schedule applies, confirm exact figure with a broker |

Two notes specific to the X90 Plus. In Egypt, the exact duty band depends on precise engine displacement in cubic centimeters, which isn't specified in the source spec sheet beyond the "1.6TGDI"/"2.0TGDI" naming — confirm the registered cc figure before assuming which band applies, since it's the difference between 30% and 100% duty. In Russia, both the 145kW (197PS) and 187kW (254PS) engines sit above the 160PS cutoff used for Russia's lowest personal-use recycling-fee tier, so expect the standard/commercial fee schedule rather than the low preferential rate often quoted in general Russia car-import guides.

Sources: [UAE customs duties guide](https://inlex-partners.com/blog/uae-customs-duties/), [Saudi Arabia VAT — ZATCA](https://zatca.gov.sa/en/RulesRegulations/VAT/Pages/default.aspx), [Qatar import duties](https://traddal.com/resources/calculate-duties-taxes-imports-qatar), [Nigeria 2026 vehicle tariff cut](https://www.premiumtimesng.com/news/893489-customs-announces-lower-tariffs-on-imported-vehicles-sets-%E2%82%A611tn-revenue-goal.html), [Egypt car import customs duties](https://www.yallamotor.com/news/2025-car-import-customs-duties-in-egypt:-full-guide,-tax-rates,-and-cost-calculations-54641), [Kazakhstan customs calculator](https://stsx.co/customs-calculator), [Russia recycling fee rules](https://eng.autostat.ru/news/27063/).

## Jetour X90 Plus vs Jetour X70 Plus: Which Flagship Fits Your Market?

If the X90 Plus's full-size footprint and $12,990-$26,500 FOB range are more vehicle and more budget than your target buyers need, Jetour also sells the [Jetour X70 Plus](/cars/jetour-x70-plus/) as a smaller, lower-priced sibling in the same family. Here's how the two compare on the numbers in our catalog:

| Spec | X90 Plus | X70 Plus |
|---|---|---|
| Length / wheelbase | 4858mm / 2850mm | 4749mm / 2720mm |
| Top engine | 2.0TGDI, 254PS | 1.6TGDI, 197PS |
| Top speed | 190 km/h (flagship 2.0TGDI) | 185 km/h |
| Seats | 5 / 6 / 7 | 7 |
| FOB range | $12,990-$26,500 | $11,000-$18,300 |
| Export markets in catalog | Russia, Saudi Arabia, UAE, Egypt, Nigeria, Qatar, Kazakhstan | Russia, Egypt, UAE, Kazakhstan |

Let seating and budget decide: if your market needs the larger body and up to 254PS, the X90 Plus is the starting point; if buyers want a lower entry price and the X70 Plus's four confirmed markets cover you, it's the more economical order.

## Best For / Not Ideal For

**Best for:**
- Importers in markets that already have GCC or EAC certification coverage (Saudi Arabia, UAE, Qatar, Russia, Kazakhstan), where homologation friction is lower
- Buyers who need genuine factory 6- or 7-seat capacity — large families, tour operators, ride-hailing fleets — not just an occasional-use third row
- Buyers who want an engine choice: the 1.6TGDI for lower running costs and, in tiered markets like Egypt, potentially lower duty exposure, or the 2.0TGDI for extra torque when routinely loaded with 6-7 occupants

**Not ideal for:**
- Buyers who need a fixed, published factory price to budget against — none exists for the X90 Plus yet, so every order needs a live quote tied to current trade-platform listings
- Buyers wanting a hybrid or EV powertrain — the X90 Plus lineup covered here is ICE-only (1.6TGDI/2.0TGDI), with no electrified option in the current spec sheet
- Cost-sensitive buyers targeting Egypt with the larger 2.0TGDI engine — if it lands in the >1,600cc duty band, customs duty alone hits 100% of value before VAT and fees are even added
- Markets outside the seven listed above — importing there means starting homologation and certification verification from scratch rather than relying on an established dealer channel

## Get a Current Quote for the Jetour X90 Plus

FOB pricing, seat configuration availability, and duty/tax rules shift by market and by month — the fastest way to get numbers you can actually budget against is to ask directly. [Message us on WhatsApp](https://wa.me/8615964467914?text=Hi%2C%20I%27m%20interested%20in%20importing%20the%20Jetour%20X90%20Plus.%20Please%20send%20current%20FOB%20pricing%20and%20available%20configurations.) at +86 159 6446 7914 with your target country, preferred engine, and seat configuration, or email [info@evautopro.com](mailto:info@evautopro.com) with the same details. See the full [Jetour X90 Plus product page](/cars/jetour-x90-plus/) for additional photos and specs.`,
    faqs: [
      { q: 'What\'s the difference between the Jetour X90 Plus\'s two engine options?', a: 'The entry 1.6TGDI makes 145kW (197PS) and 290N·m of torque, while the flagship 2.0TGDI makes 187kW (254PS) and 390N·m. Both route power through a 7-speed wet dual-clutch transmission to the front wheels. Jetour rates the flagship 2.0TGDI at 190km/h; a top-speed figure for the 1.6TGDI isn\'t published in our spec data. The practical difference is torque and mid-range pull — the 2.0TGDI\'s extra 100N·m matters most when the vehicle is loaded with 6-7 occupants and cargo.' },
      { q: 'Is the Jetour X90 Plus available with 7 seats?', a: 'Yes. It\'s a factory-built SUV offered in 5, 6, or 7-seat configurations, with cargo space ranging from 486L in the 5-seat layout (seats up) to 1052L with all seats folded flat. Confirm your target market\'s specific seat-count and cargo requirement with your supplier before ordering, since not every configuration is necessarily stocked at every export point.' },
      { q: 'What certifications does the Jetour X90 Plus carry for import?', a: 'It holds GCC conformity certification, covering Gulf Cooperation Council markets like Saudi Arabia, UAE, and Qatar, and EAC (Eurasian Conformity) certification, covering Russia and Kazakhstan. Confirm with your supplier that the specific unit and engine variant you\'re ordering matches the certification required for your destination market, since certification can be configuration-specific.' },
      { q: 'How much does the Jetour X90 Plus cost FOB, and why isn\'t there a fixed price?', a: 'Trade-platform listings currently show FOB prices ranging from $12,990 to $26,500 depending on engine, seat configuration, and trim. Jetour has not published an official factory list price, so this range reflects real market listings rather than a manufacturer MSRP — get a current quote tied to your exact spec before budgeting, since prices move with trim and demand.' },
      { q: 'Which countries can I import the Jetour X90 Plus into right now?', a: 'Based on official and regional-dealer sources, the X90 Plus is currently sold through official or regional-dealer channels in Saudi Arabia, UAE, Russia, Egypt, Nigeria, Qatar, and Kazakhstan. If your target market isn\'t on this list, it doesn\'t necessarily mean import is impossible — it means there\'s no confirmed dealer presence yet, so homologation and certification feasibility need separate verification.' },
    ], related: ['how-to-choose-jetour-lineup', 'top-7-chinese-suv-for-russia-2026', 'import-cars-from-china-to-saudi-arabia-2026'],
  },
  'nevo-a07-buying-guide-bev-vs-erev': {
    expertInsight: 'In our experience the BEV-versus-EREV call gets made on range anxiety alone, but the factor that actually decides landed cost is the destination duty math, not the spec sheet. Shipping into Russia, both variants sit above the 160hp preferential line, so the powertrain choice buys you nothing on the utilization fee — you pay the higher power-tier rate either way. The one place the EREV genuinely earned a tax edge was the Kyrgyzstan series-hybrid quota, and with that quota reported exhausted for 2026 you should budget the 15 percent EAEU tariff regardless and let real charging conditions on the ground, not paperwork, settle the choice.',
    slug: 'nevo-a07-buying-guide-bev-vs-erev', category: 'guide', categoryLabel: 'Buyer Guide',
    title: 'NEVO A07 Buying Guide: BEV vs EREV, Specs, Pricing',
    excerpt: 'The NEVO A07 comes as a 730km-range BEV or a 1,570km-combined EREV — the real decision most buyers face. Here\'s the spec breakdown, honest FOB pricing range, confirmed export markets, and sourced import-duty numbers for Russia, Kyrgyzstan, and Saudi Arabia.',
    hero: '/images/vehicles/evautopro-nevo-a07-01.webp', date: '2026-07-18 13:30:00', readMin: 9,
    body: `The NEVO A07 — sold in China as the Qiyuan A07 — is a mid-large RWD sedan built on two distinct powertrains: a pure-electric BEV with a 79kWh LFP battery rated at 730km CLTC range, and an EREV with a 1.5L range-extender engine plus a 35.1kWh battery good for 1,570km combined range. Confirmed FOB export pricing for the [NEVO A07](/cars/nevo-a07/) runs $19,640–22,450 per unit, though quotes vary by trim and trading platform. The decision that actually matters for most buyers isn't trim color or options — it's BEV or EREV, and the right answer depends heavily on where the car is going.

## What Is the NEVO A07, Exactly?

The NEVO A07 is the export badge for a vehicle sold domestically in China as the Qiyuan A07. It's a mid-large, 5-seat sedan with a rear-wheel-drive layout — a configuration more common on premium/executive sedans than budget front-drive cars, and a useful signal of which segment this model is aiming at.

Exterior tech includes hidden (flush) door handles, a styling choice shared with several recent Chinese EV launches. Inside, the cabin is built around an AR-HUD (augmented-reality head-up display) and a 15.4-inch central touchscreen running on a Qualcomm Snapdragon 8155 chip — the same chipset widely used across current-generation Chinese EV infotainment systems for fast UI response and split-screen multitasking.

The single biggest thing to understand before requesting a quote is that "NEVO A07" isn't one car — it's two, sharing a body but differing completely in how they store and deliver energy. One is a full battery-electric vehicle; the other is an extended-range electric vehicle with a small gasoline engine on board purely to recharge the battery, not to drive the wheels directly. That distinction is covered in full below, because it's the real decision facing most buyers, not a footnote.

## BEV or EREV — Which NEVO A07 Should You Buy?

BEV or EREV is the core choice for the Changan NEVO A07. Both versions use electric motors to drive the wheels, but they solve the range problem in opposite ways.

The **BEV** uses a single 190kW/255PS motor drawing from a 79kWh LFP (lithium iron phosphate) battery, rated at 730km on China's CLTC test cycle. LFP chemistry is generally valued for thermal stability and longer cycle life versus higher-density NMC packs, though we don't have model-specific cycle-life figures to quote here. There's no engine, no fuel tank, and no combustion maintenance — just a charger.

The **EREV** uses a more powerful 200kW/268PS motor, but a much smaller 35.1kWh battery, backed by a 1.5L range-extender engine that generates electricity to keep driving once the battery is low. That gives it only 310km of pure-electric range for daily commuting, but a combined range of 1,570km once you count the engine's contribution — more than double the BEV's total range, with the tradeoff of carrying an engine and needing occasional fuel stops.

| | BEV | EREV |
|---|---|---|
| Motor power | 190kW / 255PS | 200kW / 268PS |
| Range-extender engine | None | 1.5L |
| Battery | 79kWh LFP | 35.1kWh |
| Pure-electric range | 730km (CLTC) | 310km (CLTC) |
| Combined range | 730km | 1,570km |
| Refuels via | Charging only | Charging + gasoline |
| Best fit | Markets with dense, reliable charging | Markets with sparse or unreliable charging |

If you're deploying into a city with mature DC fast-charging infrastructure and mostly do daily-range driving, the BEV's simpler drivetrain and longer pure-electric range make sense. If you're serving a market where public charging is thin, unreliable, or nonexistent outside major cities — which describes a lot of the export corridors this model actually ships into — the EREV's 1,570km combined range removes range anxiety from the equation entirely.

## How Big Is the NEVO A07, and How Does It Drive?

Confirmed dimensions and drivetrain figures for the EREV version: length/width/height of 4905×1910×1480mm, a 2900mm wheelbase, curb weight of 1805kg, and a top speed of 172km/h. That places it in the mid-large sedan class — longer and wider than a compact sedan, with a wheelbase (2900mm) generous enough to suggest strong rear legroom, though we don't have official cabin measurements to confirm that directly.

One thing to flag honestly: the dimensions, weight, and top speed above are the figures we have confirmed for the EREV. We were not given separately verified figures for the BEV version, and while it's common for a manufacturer to share a body shell across powertrain variants (the battery-only BEV would plausibly weigh differently given the pack-size difference — 79kWh versus 35.1kWh), we're not going to assume that or invent BEV-specific numbers. If BEV-specific weight, dimensions, or top speed matter for your shipping calculations or homologation paperwork, ask us to confirm them before you order.

The RWD layout itself is worth noting for buyers used to front-drive Chinese EV exports — it's a mechanical layout more associated with larger, higher-positioned sedans, and it changes weight distribution versus a front-drive equivalent, though we don't have a published front/rear weight split to quote.

## What Does It Cost to Import a NEVO A07?

Our confirmed FOB export price range for the NEVO A07 is **$19,640–22,450 per unit**. That's the figure we can stand behind from our own channel.

Be aware that pricing quoted across different B2B trading platforms for this model varies more widely — we've seen figures anywhere from $14,000 to $23,000 depending on the source and trim referenced. That spread is large enough that treating any single number you see online as a fixed, final price would be a mistake. Trim level (BEV vs. EREV, equipment package), order volume, and which platform is quoting all move the number. Request a current, trim-specific quote before committing to an order rather than budgeting off a headline figure from a listing site.

The A07 is made to order with an MOQ of 1 unit and a lead time of roughly 30 days — confirm current factory allocation when you request your quote so you can build an accurate delivery timeline.

## Where Can the NEVO A07 Actually Be Delivered?

We have confirmed real delivery records for the NEVO A07 to three markets: **Russia, Kyrgyzstan, and Saudi Arabia**, moved through established export channels.

We want to be direct about what we're not claiming: some trading platforms advertise this model as available to "50+ export countries." We looked into that claim and could not independently confirm it, so we're not repeating it as fact here. If your destination market isn't Russia, Kyrgyzstan, or Saudi Arabia, that doesn't necessarily mean it's unavailable — it means we don't have a confirmed delivery record for it yet, and you should ask us directly about logistics, homologation, and lead time for your specific country before assuming availability.

## What Import Duties and Taxes Should You Budget For?

Duty and tax rules change often and vary sharply by destination, so treat the figures below as a planning baseline sourced at the time of writing (July 2026), not a guarantee — confirm current numbers with local customs before you order.

**Russia**: The decisive cost is the per-unit "utilization" (recycling) fee, and its structure changed in December 2025. The fee now scales with **engine/motor power on a progressive scale**, and the preferential (low) rate is kept only for vehicles up to **160 hp** — above that line the fee rises sharply, on top of Russia's 15% import tariff and VAT. Both A07 variants sit well above 160 hp (the BEV's 190kW/255PS and the EREV's 200kW/268PS), so neither qualifies for the preferential rate — budget the higher power-tier fee. See our dedicated [Russia recycling-fee guide](/news/import-cars-from-china-to-russia-2026-recycling-fee/) for the current schedule and worked examples before you price an order.

**Kyrgyzstan**: The Eurasian Economic Union (EAEU), which sets Kyrgyzstan's common external tariff, granted a 2026 duty-free import quota specifically for "series hybrids" (EAEU tariff code 8703 80 000 5) — a category that covers EREV-type vehicles like the A07 EREV — capped at 15,000 units, restricted to permanent residents of Kyrgyzstan, with resale to Russian, Kazakh, or Belarusian citizens prohibited ([Eurasian Economic Commission](https://eec.eaeunion.org/en/news/mezhpravsovet-predostavil-tarifnuyu-lgotu-na-vvoz-elektromobiley-v-armeniyu-belarus-i-kyrgyzstan-v-2/)). AKIpress reported in 2026 that this quota has been **fully exhausted** ([AKIpress](https://akipress.com/news:905600:Kyrgyzstan_s_duty-free_import_quota_for_15,000_electric_vehicles_exhausted/)); with the quota used up, imports revert to the EAEU's 15% common external tariff, so plan Kyrgyzstan landed cost around the 15% tariff rather than the duty-free rate. Confirm live status before ordering in case the quota is reopened or expanded.

**Saudi Arabia**: VAT is confirmed at 15%, in effect since July 2020, and the GCC common external tariff applies a baseline of at least 5% on most goods imported from outside the GCC bloc ([U.S. Commercial Service Saudi Arabia guide](https://www.trade.gov/country-commercial-guides/saudi-arabia-import-tariffs)). We could not independently verify the exact HS-code-specific duty line for this vehicle through ZATCA's public portal at time of writing, so treat combined landed tax/duty in the region of 20% of assessed value as a planning estimate and confirm the precise figure with ZATCA before committing.

## Who Should Buy the NEVO A07 — and Who Shouldn't?

**Best for:**
- Buyers in markets with sparse or unreliable public charging who want the EREV's 1,570km combined range as an anxiety-free buffer
- Buyers in EAEU markets like Kyrgyzstan — but budget the 15% common external tariff, since the 2026 duty-free "series hybrid" quota has been reported fully exhausted
- Buyers who want maximum pure-EV range on an LFP pack for daily driving with zero engine involvement — the BEV's 730km CLTC / 79kWh combination
- Buyers who want a modern tech package (AR-HUD, 15.4" Snapdragon 8155 screen, hidden door handles) in a mid-large RWD sedan body

**Not ideal for:**
- Buyers who need one locked FOB number before requesting a quote — actual pricing depends on trim and moves within a documented $14,000–23,000 spread across trading platforms
- Buyers outside Russia, Kyrgyzstan, and Saudi Arabia who need pre-confirmed delivery logistics — other markets aren't verified yet, so ask before assuming availability
- Buyers who need BEV-specific curb weight, dimensions, or top speed confirmed upfront for homologation — our verified data currently covers the EREV's figures only
- Buyers who treat CLTC range numbers as guaranteed real-world range — CLTC is a lab test cycle, and actual range shifts with driving conditions, temperature, and load

## Ready to Get a Current Quote?

FOB pricing, delivery timelines, and duty specifics move by trim and by destination country — everything above is a planning baseline, not a final quote. Message us on WhatsApp at [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%27m%20interested%20in%20the%20NEVO%20A07%20-%20please%20send%20current%20FOB%20pricing%20and%20export%20details%20for%20my%20country.) with your destination country and whether you want the BEV or EREV, or email [info@evautopro.com](mailto:info@evautopro.com?subject=NEVO%20A07%20Inquiry). Full specs and photos are on the [NEVO A07](/cars/nevo-a07/) product page.`,
    faqs: [
      { q: 'What\'s the real difference between the NEVO A07 BEV and EREV?', a: 'The BEV runs a single 190kW/255PS motor off a 79kWh LFP battery for 730km CLTC range with no engine at all. The EREV pairs a 200kW/268PS motor with a 1.5L range-extender engine and a smaller 35.1kWh battery, giving 310km of pure-electric range for daily driving plus 1,570km combined range once the engine contributes. Pick the BEV where charging is reliable; pick the EREV where it isn\'t.' },
      { q: 'Is the NEVO A07 the same car as the Qiyuan A07?', a: 'Yes. NEVO A07 is the export name for the same vehicle sold domestically in China as the Qiyuan A07. Both badges cover the same mid-large, 5-seat, RWD sedan with hidden door handles, an AR-HUD, and a 15.4-inch Snapdragon 8155-powered touchscreen — there\'s no difference in the underlying product.' },
      { q: 'How much does a NEVO A07 cost FOB?', a: 'Our confirmed FOB range is $19,640–22,450 per unit. Other trading platforms quote anywhere from $14,000 to $23,000 depending on trim and source, so treat any single number you see online as a starting point rather than a fixed price. Request a current, trim-specific quote before ordering.' },
      { q: 'Can I import a NEVO A07 to my country?', a: 'We have confirmed delivery records to Russia, Kyrgyzstan, and Saudi Arabia through established export channels. We could not verify broader "50+ countries" claims made by some trading platforms, so if your market isn\'t one of these three, ask us directly about logistics and homologation before assuming it\'s available.' },
      { q: 'What import duties apply in Russia, Kyrgyzstan, or Saudi Arabia?', a: 'Each market differs and the rules change often. Russia charges a per-vehicle utilization (recycling) fee that, since December 2025, scales with motor power — the preferential rate applies only up to 160 hp, and both A07 variants (255-268 PS) sit above that, so budget the higher power-tier fee plus the 15% tariff and VAT. Kyrgyzstan\'s 2026 EAEU duty-free series-hybrid quota has been reported fully exhausted, so plan around the 15% common external tariff. Saudi Arabia applies 15% VAT plus a roughly 5% GCC baseline customs duty. Confirm exact current figures with local customs before ordering.' },
    ], related: ['what-is-nevo-changan-new-energy-brand-explained', 'bev-vs-phev-vs-erev-vs-hybrid-which-to-import', 'deepal-s07-alternatives'],
  },
  'jetour-dashing-vs-x50-entry-level-comparison': {
    expertInsight: 'In our experience the trap sits in the $13,000-13,500 overlap, where a base Dashing and a top-spec X50 land at nearly the same FOB and buyers fixate on the sticker instead of the paperwork. Once the prices converge like that, price stops deciding anything — the real gate is certification, because only the Dashing carries EAC and SASO while the X50 is GCC-only, so any market that mandates EAC or SASO ends the conversation no matter how close the numbers get. And because the X50 is a distributor-managed export model that never shows up on jetourglobal.com, we always confirm its spec and homologation against local dealer inventory before quoting rather than trusting a global catalog, especially for the Kazakhstan, Panama, Chile, Philippines and Malaysia markets where its groundwork already exists but the Dashing has no confirmed sales.',
    slug: 'jetour-dashing-vs-x50-entry-level-comparison', category: 'product', categoryLabel: 'Model Comparison',
    title: 'Jetour Dashing vs Jetour X50: Which Entry-Level SUV Fits Your Market?',
    seoTitle: 'Jetour Dashing vs X50: Which Entry SUV to Import?',
    excerpt: 'The Jetour Dashing (FOB $13,000-16,800) and Jetour X50 (FOB $9,000-13,500) are both compact SUVs from Jetour, but they differ sharply in size, tech, and price. Here\'s the full spec-by-spec breakdown to help you pick the right entry-level model for your market.',
    hero: '/images/vehicles/evautopro-jetour-dashing-01.webp', date: '2026-07-18 15:00:00', readMin: 8,
    body: `Both the Jetour Dashing and the Jetour X50 are compact, front-wheel-drive, five-seat SUVs sold under the same brand, but they sit at different points on the price-and-size spectrum. The Dashing is the larger, better-equipped model, with FOB pricing of $13,000-16,800 and a flagship 197PS turbo option, while the X50 is the smaller, export-only model priced at FOB $9,000-13,500 with a single 156PS engine. For a distributor sourcing an **entry-level SUV** from Jetour, the real decision is whether your market wants more size, screen, and driver-assist tech at a higher landed cost, or the lowest possible entry price on a smaller footprint. Both models are currently confirmed for sale in the Gulf region.

## What Are the Core Differences Between the Jetour Dashing and Jetour X50?

The [Jetour Dashing](/cars/jetour-dashing/) is part of Jetour's "Vanguard Technology" line, positioned as a youth-focused compact SUV with two engine tiers and a tech-forward cabin. The [Jetour X50](/cars/jetour-x50/) is a smaller, simpler compact SUV built for export markets only — it's a rebadged Soueast DX5. Soueast and Jetour are sibling brands under Chery Holding, and a platform-sharing arrangement between them began around 2022, which is why the X50 carries Jetour badging on a Soueast-engineered base. One practical consequence: the X50 does not appear on Jetour's main global site (jetourglobal.com) because it's maintained by regional distributors rather than the central Jetour team, so buyers typically confirm it through local dealer inventory rather than the global product catalog.

Both models share the same basic layout — FWD, 5-seat, compact SUV body style — and even overlap on their entry-level engine output (115kW/156PS on both). Where they diverge is in overall size, cabin technology, and how far up the price ladder each one goes. The Dashing offers a second, more powerful engine tier that the X50 does not; the X50 keeps things to one drivetrain configuration across its lineup, which is part of why it can be priced lower.

## How Do Their Engines and Performance Compare?

The Dashing gives buyers a choice of two powertrains. The entry engine is a 1.5T producing 115kW/156PS, available with either a 6-speed manual or a DCT gearbox. The flagship engine is a 1.6TGDI making 145kW/197PS and 290N·m of torque, paired exclusively with a 7-speed DCT. Jetour rates the Dashing's top speed at 200km/h.

The X50 offers a single powertrain: a 1.5T turbo producing 115kW/156PS and 230N·m of torque, mated to a 6-speed wet DCT. Jetour has not published a top-speed figure for the X50 — confirm it with the regional distributor if it matters for your market. Notably, this 1.5T unit is from the same core powertrain family used in the larger Jetour X70, so the engine itself is a known quantity in Jetour's lineup — it's simply carried into a smaller, lighter body in the X50.

In practical terms: if a market's buyers care about having a manual-transmission option or a higher-output flagship trim, the Dashing covers both; the X50's single-spec approach trades that flexibility for a simpler, lower-cost lineup. Torque output between the two entry-level 156PS engines differs slightly (230N·m on the X50 versus figures not separately broken out for the Dashing's base 1.5T beyond its shared power rating), which is a detail distributors should confirm directly with Jetour for their specific market allocation.

## Which Model Is Bigger — Does Size Matter for Your Market?

Size is one of the clearest differentiators between these two models, and it's a major driver of the price gap.

| Dimension | Jetour Dashing | Jetour X50 |
|---|---|---|
| Length | 4600mm | 4397mm |
| Width | 1900mm | 1841mm |
| Height | 1685mm | 1654mm |
| Wheelbase | 2720mm | 2601mm |
| Curb weight | 1530kg | Not provided |

The Dashing is longer by 203mm, wider by 59mm, and has a wheelbase 119mm longer than the X50's. In a compact SUV segment, that wheelbase difference typically translates into noticeably more rear legroom and cargo space in the Dashing. For markets where family-sized interior room is a selling point, the Dashing's larger footprint is a real advantage. For markets where tight urban parking, narrower streets, or lower per-unit landed weight and shipping cost matter more, the X50's smaller dimensions work in its favor — a lighter, smaller vehicle generally means lower shipping and, in many markets, lower registration or fuel-consumption-linked costs, though registration and fuel-tax costs vary by market — ask us for a landed-cost estimate for your destination.

Neither size is objectively "better" — it depends entirely on what your buyers in that specific market are used to and what they're cross-shopping against.

## How Do the Tech and Safety Features Differ?

Tech and safety features are where the price gap between the Jetour Dashing and the X50 becomes most visible, and it's worth being direct about it: the X50's lower price is not just about a smaller body — it also reflects a simpler feature set.

The Dashing comes with a 15.6-inch touchscreen, an 8-inch head-up display (HUD), and L2.5 assisted driving. The X50 comes with a 10.25-inch touchscreen, 6 airbags, and an L1 assist package — blind-spot detection, lane-change assist, rear cross-traffic alert, and door-open warning — but no HUD, and its assist tier stops at L1 rather than the Dashing's L2.5. On the transmission side, the Dashing's flagship engine pairs with a 7-speed DCT while the X50 uses a 6-speed wet DCT across its lineup.

None of this makes the X50 a bad vehicle — 10.25 inches is still a full modern touchscreen, 6 airbags is a legitimate safety baseline, and an L1 assist package covers the most common safety aids. But buyers who cross-shop the two side by side, especially in markets where the Dashing is also available, will notice the gap immediately: bigger screen, HUD, and a higher L2.5 assist tier on the Dashing versus a more basic (and less expensive) equipment list on the X50. Distributors should set buyer expectations accordingly rather than presenting the X50 as a stripped-price version of the exact same experience.

## What's the Full Spec-by-Spec Comparison?

| Spec | Jetour Dashing | Jetour X50 |
|---|---|---|
| Body style | Compact SUV | Compact SUV |
| Drivetrain | FWD | FWD |
| Seats | 5 | 5 |
| Entry engine | 1.5T, 115kW/156PS | 1.5T, 115kW/156PS/230N·m |
| Entry transmission | 6-speed manual or DCT | 6-speed wet DCT |
| Flagship engine | 1.6TGDI, 145kW/197PS/290N·m | Not offered |
| Flagship transmission | 7-speed DCT | — |
| Top speed | 200km/h | Not provided |
| Length x Width x Height | 4600 x 1900 x 1685mm | 4397 x 1841 x 1654mm |
| Wheelbase | 2720mm | 2601mm |
| Curb weight | 1530kg | Not provided |
| Touchscreen | 15.6" | 10.25" |
| Head-up display | 8" HUD | Not offered |
| Driver assist | L2.5 assisted driving | L1 assist package (BSD, lane-change assist, RCTA, door-open warning) |
| Airbags | Not specified | 6 |
| FOB price range | $13,000-16,800 | $9,000-13,500 |
| Certifications | GCC, EAC, SASO | GCC |
| Confirmed markets | Saudi Arabia, UAE, Russia | UAE, Saudi Arabia, Kazakhstan, Panama, Chile, Philippines, Malaysia |

## Which Markets Are Each Model Actually Sold In?

The Dashing is confirmed for sale in Saudi Arabia, UAE, and Russia, and it carries three certifications: GCC, EAC (Eurasian Economic Union), and SASO (Saudi Arabia). That EAC certification lines up directly with its Russia market presence, and SASO with its Saudi presence — the certification list matches the confirmed sales markets closely.

The X50 has a broader confirmed footprint: it's been spotted on-lot in UAE, Saudi Arabia, Kazakhstan, Panama, Chile, Philippines, and Malaysia, based on regional dealer sites and photos. Its only listed certification is GCC, which covers the Gulf markets (UAE, Saudi Arabia) directly but doesn't explain its presence in Kazakhstan, Latin America, or Southeast Asia — those markets likely operate under separate regional homologation handled by local distributors, consistent with the X50 being a distributor-managed export model rather than one centrally coordinated by Jetour's global team.

For a distributor evaluating either model, this matters practically: if your market requires GCC certification, both models qualify. If it requires EAC or SASO specifically, only the Dashing currently has that certification on record. And if you're in a market like Kazakhstan, Panama, Chile, Philippines, or Malaysia where the X50 has on-the-ground presence but the Dashing doesn't have confirmed sales, that's a meaningful data point — it suggests regional distributors have already done groundwork for the X50 in those territories that hasn't been replicated for the Dashing yet.

## Best For / Not Ideal For

**Jetour Dashing — best for:**
- Markets where buyers cross-shop on cabin tech (15.6" screen, HUD) and want an assisted-driving feature (L2.5)
- Buyers who want a manual-transmission option or a higher-output 197PS flagship trim
- Markets needing EAC or SASO certification specifically
- Family-oriented buyers who value the extra 119mm of wheelbase and larger overall footprint

**Jetour Dashing — not ideal for:**
- Markets where FOB budget is capped well under $13,000
- Buyers who don't value the extra tech and would rather pay less for a smaller, simpler vehicle

**Jetour X50 — best for:**
- Markets prioritizing the lowest possible entry price point (FOB from $9,000)
- Markets already showing on-the-ground distributor presence — Kazakhstan, Panama, Chile, Philippines, Malaysia — where local homologation groundwork may already exist
- Buyers who want a smaller, easier-to-park compact SUV with a straightforward single-spec lineup

**Jetour X50 — not ideal for:**
- Buyers expecting HUD, a large 15.6" screen, or L2-level assisted driving — the X50 tops out at an L1 assist package and a 10.25" screen, with no HUD
- Markets requiring EAC or SASO certification, since only GCC certification is confirmed
- Buyers who want a manual-transmission or higher-power engine option, since the X50 offers only one drivetrain configuration

## Ready to Compare Sourcing Options?

If you're weighing the Jetour Dashing against the Jetour X50 for your specific market's certification requirements and price point, reach out and we'll walk through the fit together.

**WhatsApp:** [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%27m%20interested%20in%20comparing%20the%20Jetour%20Dashing%20and%20Jetour%20X50%20for%20my%20market.%20Can%20you%20share%20more%20details%3F)

**Email:** [info@evautopro.com](mailto:info@evautopro.com)`,
    faqs: [
      { q: 'What\'s the actual price difference between the Jetour Dashing and Jetour X50?', a: 'FOB pricing for the Dashing runs $13,000-16,800; the X50 runs $9,000-13,500. There\'s a $13,000-13,500 overlap zone where a base-spec Dashing and a top-spec X50 could land close together, but on average the Dashing costs more, which tracks with its larger body, second engine tier, and added tech (bigger screen, HUD, L2.5 assist).' },
      { q: 'Is the Jetour X50 the same vehicle as the Jetour X70?', a: 'No. The X50 is a distinct, smaller model, a rebadged Soueast DX5, but it shares its core 1.5T powertrain family (115kW/156PS) with the Jetour X70. So the engine lineage is related, but the body, dimensions, and overall vehicle are not the same.' },
      { q: 'Why isn\'t the Jetour X50 listed on Jetour\'s main global website?', a: 'Because it\'s an export-only model maintained by regional distributors rather than the central jetourglobal.com team. Soueast and Jetour are sibling brands under Chery Holding, and a platform-sharing arrangement between them began around 2022, which is the basis for the X50 carrying Jetour badging.' },
      { q: 'Which markets currently sell the Jetour Dashing vs the Jetour X50?', a: 'The Dashing is confirmed in Saudi Arabia, UAE, and Russia (GCC, EAC, SASO certified). The X50 has been confirmed on-lot in UAE, Saudi Arabia, Kazakhstan, Panama, Chile, Philippines, and Malaysia; its only certification on record is GCC, so confirm the standard required for your market before ordering.' },
      { q: 'Does the Jetour X50 offer the same safety and driver-assist tech as the Dashing?', a: 'Both carry driver-assist, at different levels. The X50 has an L1 assist package (blind-spot detection, lane-change assist, rear cross-traffic alert, door-open warning) plus 6 airbags; the Dashing steps up to L2.5 assisted driving. So the X50 isn\'t bare-bones — but buyers who specifically want L2-level assistance should choose the Dashing.' },
    ], related: ['how-to-choose-jetour-lineup', 'jetour-t1-vs-t1-idm-ice-or-phev', 'chinese-car-dealers-uae-vs-direct-import-2026'],
  },
  'jetour-t1-vs-t1-idm-ice-or-phev': {
    expertInsight: 'In our experience the roughly $3,000 FOB gap between the T1 and T1 i-DM is the least important number in this comparison — the deciding factor is landed cost plus what you can honestly promise the customer. Dealers reflexively assume the plug-in hybrid lands cheaper on duty, but Russia assesses its utilization fee off the i-DM\'s electric-motor power rather than engine displacement, and crossing a power threshold can push it into a higher bracket than the gasoline car — so we run the math per trim and destination before quoting, never assuming the PHEV is automatically cheaper to land. The mistake we see most is selling the i-DM on electric range: Jetour has published no combined WLTC or CLTC figure, so any kilometer number you quote today is invented. And if the customer needs 4WD or ships to South Africa, the choice is already made — only the gasoline T1 offers either.',
    slug: 'jetour-t1-vs-t1-idm-ice-or-phev', category: 'product', categoryLabel: 'Model Comparison',
    title: 'Jetour T1 vs T1 i-DM: Gasoline or Plug-In Hybrid — Which Should You Import?',
    seoTitle: 'Jetour T1 vs T1 i-DM: Petrol or PHEV to Import?',
    excerpt: 'Same 4705mm body, same 2800mm wheelbase, same cabin tech — the Jetour T1 and T1 i-DM differ almost entirely in powertrain. Here\'s how the gasoline and plug-in hybrid versions compare on power, price, 4WD availability, and import duties across Russia, Saudi Arabia, and the UAE.',
    hero: '/images/vehicles/evautopro-jetour-t1-01.webp', date: '2026-07-18 16:30:00', readMin: 7,
    body: `The Jetour T1 and Jetour T1 i-DM share the exact same 4705×1967×1843mm body, 2800mm wheelbase, and cabin tech — the only real decision is what's under the hood. The T1 runs a conventional 1.5T or flagship 2.0T petrol engine (up to 187kW/254PS/390N·m) with available real-time 4WD, while the T1 i-DM pairs a 1.5T dedicated hybrid engine (99kW/200N·m) with a 150kW/310N·m electric motor and a 26.7kWh LFP battery, FWD only. For most buyers weighing Jetour T1 vs T1 i-DM, the choice isn't styling — it's whether your market's duty structure, terrain needs, and customer expectations favor a gasoline drivetrain or a plug-in hybrid one.

## What's actually different between the T1 and the T1 i-DM?

The Jetour T1 and the T1 i-DM are the same vehicle sold under two names in two markets. In China, the gasoline version is badged Jetour Freedom (捷途自由者); the plug-in hybrid version is badged Shanhai T1 (山海T1). On the export site they're listed as two trims of one platform: [Jetour T1](/cars/jetour-t1/) and [Jetour T1 i-DM](/cars/jetour-t1-idm/).

Both share identical exterior dimensions (4705×1967×1843mm), the same 2800mm wheelbase, and the same cabin tech stack — a 15.6"/12.8" touchscreen depending on trim, a Snapdragon 8155 chipset, and multi-language voice control including Russian. So if you're choosing based on how the car looks or how the cabin feels, you won't find a meaningful difference — both are the same crossover SUV body.

Where they diverge is entirely mechanical: engine type, transmission, drivetrain layout, and battery. The T1 is a straightforward internal-combustion crossover with a choice of two engine states of tune. The T1 i-DM replaces that with a dedicated hybrid engine, an electric motor, a single-speed DHT (dedicated hybrid transmission), and an LFP battery pack — plug-in capable, meaning it can run on grid-charged electric power for part of its usage before the engine engages.

## How do the two powertrains stack up on paper?

| Spec | Jetour T1 (Gasoline) | Jetour T1 i-DM (PHEV) |
|---|---|---|
| China domestic name | Jetour Freedom (捷途自由者) | Shanhai T1 (山海T1) |
| Body / platform | 4705×1967×1843mm, 2800mm wheelbase | Same — 4705×1967×1843mm, 2800mm wheelbase |
| Engine | 1.5T (135kW) or 2.0T (187kW/254PS/390N·m) | 1.5T dedicated hybrid engine (99kW/200N·m) |
| Electric motor | — | 150kW/310N·m |
| Battery | — | 26.7kWh LFP |
| Transmission | 7DCT (1.5T) or 8AT (2.0T) | Single-speed DHT |
| Drivetrain | FWD (1.5T) or real-time 4WD w/ electronic limited-slip diff (2.0T Lux) | FWD only (export lineup) |
| Top speed | 180km/h | Not provided by Jetour |
| Curb weight | 1811kg | Not provided by Jetour |
| Electric-only / combined range | — | Not officially published — confirm before ordering |
| Infotainment | 15.6" (Lux) / 12.8" (Comfort), Snapdragon 8155, multi-language voice incl. Russian | 15.6" touchscreen + 10.25" digital instrument, Snapdragon 8155 |
| L2 driver assist | 2.0T Lux trim only | Both trims |
| FOB price | $18,700–$21,200 | $21,700–$24,500 |
| Export markets | Russia, Saudi Arabia, UAE, South Africa | Russia, Saudi Arabia, UAE |
| Certifications | GCC, EAC | GCC, EAC |

Two things stand out that aren't obvious from spec sheets alone. First, L2 driver assist is standard across both T1 i-DM trims but limited to the top 2.0T Lux trim on the gasoline T1 — so a base-trim T1 buyer gets less driver assistance than any T1 i-DM buyer. Second, 4WD only exists on the gasoline side; the PHEV export lineup is FWD-only for now.

## Does the T1 i-DM cost more to land, and by how much?

Yes. FOB pricing for the T1 i-DM runs $21,700–$24,500 versus $18,700–$21,200 for the gasoline T1 — roughly a $3,000 premium at comparable trim, before freight, insurance, and destination-market duties are added. That premium buys the hybrid engine, electric motor, DHT, and 26.7kWh LFP battery pack.

What it does not yet buy you is a published electric range figure to quote a customer. Jetour has not released an official combined WLTC or CLTC range number for the T1 i-DM, so if a client asks "how many kilometers on electric power," you cannot answer that with a hard number today — get it in writing from Jetour or your EV Auto Pro contact before committing to an order where range is part of the sales pitch.

Whether that $3,000 gap is worth it depends entirely on your destination market: fuel-cost differentials, any duty treatment that favors hybrids, and whether your customer base actually values plug-in capability over straightforward gasoline simplicity.

## Which markets can you actually import each version into?

Import markets are where the Jetour T1 and the T1 i-DM genuinely part ways in availability. The gasoline T1 is currently listed for Russia, Saudi Arabia, UAE, and South Africa. The T1 i-DM is listed for Russia, Saudi Arabia, and UAE only — South Africa does not currently have the plug-in hybrid version on the export site.

If South Africa is your target market, the decision is already made for you: order the T1. For Russia, Saudi Arabia, and UAE, both versions are available and both carry the same certifications — GCC (Gulf Cooperation Council conformity) and EAC (Eurasian Economic Union conformity for Russia and neighboring EAEU markets). Neither model has a certification advantage over the other in the three markets where both are sold.

## Does the T1 i-DM offer 4WD like the T1's 2.0T Lux trim?

No — not on the export lineup as it stands. The gasoline T1's 2.0T Lux trim has a real-time 4WD system with an electronic limited-slip differential, engineered for traction on loose or slick surfaces. The T1 i-DM sold through the export site is FWD only.

It's worth noting that China's domestic Shanhai T1 lineup does include a rear-motor AWD trim — the platform is capable of it — but that configuration is not currently listed for export markets. If you have a customer who specifically needs 4WD traction (mountain routes in Saudi Arabia, winter conditions in Russia, unpaved terrain in South Africa), the gasoline T1's 2.0T Lux trim is your only confirmed 4WD option right now between these two models.

## What will import duties and fees look like in Russia, Saudi Arabia, and the UAE?

Duty treatment for these two powertrains is not a simple story, and the numbers below should be confirmed with a customs broker at time of shipment rather than treated as final:

- **UAE**: Standard passenger vehicle imports carry a 5% customs duty on CIF value plus 5% VAT, per UAE customs guidance. Fully electric vehicles have benefited from duty incentives in some periods, but that BEV-specific treatment is not confirmed to extend to plug-in hybrids — the T1 i-DM should be assumed subject to the standard 5% rate unless your broker confirms an exemption applies to your specific import channel.
- **Saudi Arabia**: ZATCA applies a 5% customs duty on motor cars plus 15% VAT on the duty-inclusive value. No hybrid-specific carve-out for that standard "motor cars" tariff line appeared in official ZATCA guidance, so plan for both the T1 and T1 i-DM to face the same 5%+15% structure unless you find written confirmation otherwise.
- **Russia**: the utilization (recycling) fee is structured differently by powertrain rather than being a flat rate. Gasoline models are assessed largely by engine displacement and horsepower; hybrids and EVs are assessed off the electric motor's peak (or 30-minute) power output, and crossing certain power thresholds moves a vehicle into a materially higher fee bracket. Rates were re-indexed again from January 1, 2026 under a phased schedule Russia adopted in 2024, so pull a current quote for the exact trim and kW figures rather than reusing last year's number.

Because Russia's fee logic genuinely diverges by powertrain, don't assume the T1 i-DM is automatically cheaper or pricier to land than the T1 — run the landed-cost math for your specific destination and trim before locking in an order.

## Which buyer should choose which version?

**Best for the Jetour T1 (gasoline):**
- Markets or customers who need 4WD now — the electronic-LSD real-time 4WD system is only confirmed on the 2.0T Lux trim.
- South Africa import programs, where the T1 is currently the only version listed.
- Buyers prioritizing the lower $18,700–$21,200 FOB entry point and a fueling model with no charging-infrastructure dependency.

**Best for the Jetour T1 i-DM (PHEV):**
- Russia, Saudi Arabia, or UAE buyers targeting customers who want lower running costs from the 26.7kWh LFP battery and standard L2 driver assist across the whole trim range, not just the top gasoline trim.
- Importers comfortable confirming exact electric range, duty classification, and delivery timing with Jetour and local customs before finalizing orders.

**Not ideal for:**
- Anyone needing 4WD in a PHEV — it isn't offered on the export T1 i-DM lineup today.
- South Africa orders — the i-DM isn't listed for that market; use the T1.
- Sales pitches that require a hard electric-range number today — it isn't published yet, so don't promise a figure to a customer until Jetour confirms one in writing.

## Ready to compare landed costs for your market?

Both the [Jetour T1](/cars/jetour-t1/) and [Jetour T1 i-DM](/cars/jetour-t1-idm/) are in EV Auto Pro's export lineup for Russia, Saudi Arabia, and the UAE (T1 only for South Africa). If you need current FOB quotes, trim availability, or help running the landed-cost comparison for your specific destination, reach out directly:

- WhatsApp: [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%27m%20comparing%20the%20Jetour%20T1%20and%20T1%20i-DM%20for%20import%20%E2%80%94%20can%20you%20send%20current%20FOB%20pricing%20and%20trim%20availability%20for%20my%20market%3F)
- Email: [info@evautopro.com](mailto:info@evautopro.com)`,
    faqs: [
      { q: 'Is the Jetour T1 i-DM available with 4WD?', a: 'Not on the export lineup. The T1 i-DM sold through the export site is FWD only. Real-time 4WD with an electronic limited-slip differential is available only on the gasoline T1\'s 2.0T Lux trim. China\'s domestic Shanhai T1 range does include a rear-motor AWD trim, but it has not been listed for export markets, so it isn\'t currently orderable through evautopro.com.' },
      { q: 'What\'s the FOB price difference between the T1 and T1 i-DM?', a: 'The gasoline T1 is priced $18,700-$21,200 FOB. The T1 i-DM is priced $21,700-$24,500 FOB — roughly a $3,000 premium at comparable trim for the hybrid engine, 150kW/310N·m electric motor, DHT, and 26.7kWh LFP battery pack, before freight and destination-market duties.' },
      { q: 'What\'s the electric range of the T1 i-DM?', a: 'Jetour has not published an official combined WLTC or CLTC range figure for the T1 i-DM as of this writing. The battery is a 26.7kWh LFP pack paired with a 150kW/310N·m motor and a 99kW/200N·m 1.5T hybrid engine, but no combined range or fuel-economy number is available yet — confirm this directly with Jetour or your EV Auto Pro contact before quoting a customer.' },
      { q: 'Which markets can I currently import the T1 i-DM into?', a: 'Russia, Saudi Arabia, and the UAE. Unlike the gasoline T1, which is also listed for South Africa, the T1 i-DM is not currently available for South African import through the export lineup.' },
      { q: 'Do import duties differ between the gasoline T1 and the plug-in hybrid T1 i-DM?', a: 'In Russia, yes structurally — the utilization fee for gasoline vehicles is calculated off engine displacement and horsepower, while hybrids and EVs are calculated off electric motor power output, with different thresholds triggering higher fee brackets. In the UAE and Saudi Arabia, both currently fall under the same standard vehicle duty structure (5% customs duty in both markets) based on available official guidance, though PHEV-specific exemptions are not confirmed — verify with your customs broker before ordering.' },
    ], related: ['how-to-choose-jetour-lineup', 'bev-vs-phev-vs-erev-vs-hybrid-which-to-import', 'can-you-drive-phev-without-charging'],
  },
  'jetour-g700-luxury-off-road-phev-deep-dive': {
    expertInsight: 'In our experience the 800V charging spec sells the G700 on paper but rarely closes the deal, because most of its confirmed markets — the GCC and the 2026 Latin American rollout — still lack the DC fast-charging network that makes 800V usable; here the vehicle earns its keep as a 1000km-combined touring off-roader on geometry like the 35°/28°/21° angles and 900mm wading, not on the plug. The mistake we see buyers make is ordering on the FOB number ($46,300 to $58,200) and only then learning that the six-seat layout and L2 assist are trim-locked to Luxury and Flagship rather than options, so fleet and family orders should be specced by seating first. And with Latin America still on early-market allocation, outside launched UAE and Qatar plus quotable Saudi Arabia, we confirm allocation timing before we ever quote a customer a delivery date.',
    slug: 'jetour-g700-luxury-off-road-phev-deep-dive', category: 'product', categoryLabel: 'Model Comparison',
    title: 'Jetour G700: Luxury Off-Road PHEV Flagship for Export',
    excerpt: 'Jetour\'s new flagship pairs a 665kW PHEV powertrain with genuine off-road hardware (35°/28°/21° angles, 900mm wading) and up to 1000km combined range — full specs, trim comparison, and current export markets for buyers.',
    hero: '/images/vehicles/evautopro-jetour-g700-01.webp', date: '2026-07-18 18:00:00', readMin: 9,
    body: `The Jetour G700 is Jetour's new flagship luxury off-road plug-in hybrid, launched in October 2025 under the brand's Zongheng (GAIA) series. It pairs a 2.0T engine with dual electric motors and a 2-speed DHT to deliver a combined 665kW / 904PS / 1135N·m through a 4WD system, backed by a 34.13kWh LFP battery for 100km of pure-electric WLTC range and up to 1000km combined range with the engine running. FOB pricing for export runs $46,300–$58,200, and the model is currently confirmed for sale in the UAE and Qatar with GCC certification, expanding into Latin America in 2026.

## What Is the Jetour G700, and Why Is It Jetour's New Flagship?

The G700 sits at the top of Jetour's lineup as its first dedicated luxury off-road PHEV, built under the Zongheng (GAIA) series that Jetour launched to compete in the premium off-road SUV segment. Where earlier Jetour models targeted value-focused SUV buyers, the G700 is positioned as a halo product: a full-size off-roader with genuine trail hardware (35°/28°/21° approach/departure/breakover angles, 230mm ground clearance) combined with plug-in hybrid efficiency and a tech-heavy cabin.

Dimensionally, the G700 is a large vehicle — 5198mm long, 2050mm wide, 1956mm tall, on a 2870mm wheelbase, with a curb weight of 3180kg. That places it in the same size class as full-size luxury off-road SUVs, and the weight reflects the combination of a traditional body-on-frame-capable off-road structure with a sizeable battery pack and dual-motor hybrid hardware.

For export buyers, the "flagship" positioning matters commercially as much as technically: it's the model Jetour is using to enter premium GCC and Latin American markets rather than volume segments, launching first in the UAE (September 2025) and Qatar (November 2025) before expanding further. Buyers considering the G700 should evaluate it as a top-of-lineup halo model — priced and equipped accordingly — rather than a mainstream SUV replacement. Full specifications and current configuration options are listed on the [Jetour G700 product page](/cars/jetour-g700/).

## What Powers the 665kW System, and How Fast Is It?

The G700's powertrain combines a 2.0T turbocharged engine with dual electric motors through a 2-speed DHT (dedicated hybrid transmission), driving all four wheels. Combined system output is 665kW (904PS) and 1135N·m of torque — figures that place it well above typical mainstream PHEV SUVs and into performance-flagship territory.

That output translates directly into acceleration: Jetour rates the G700 at 0-100km/h in 4.6 seconds, with a top speed of 180km/h. For a 3180kg off-road-capable SUV, that acceleration figure comes from the instant torque delivery of the dual-motor electric side layering onto the combustion engine's output — a common PHEV advantage, but unusually strong here given the vehicle's size and off-road-oriented mass.

The 2-speed DHT is notable because most PHEV systems use a single-speed reduction gear; a 2-speed unit is typically chosen to better manage both low-speed off-road torque multiplication and high-speed cruising efficiency, which fits the G700's dual identity as an off-roader and a long-distance touring flagship. Combined with full-time 4WD, the driveline is built to put that torque down across varied terrain and surface conditions rather than just on-road.

For export buyers coming from diesel or naturally aspirated V6 body-on-frame off-roaders, the G700's powertrain represents a significant power and torque step up, delivered through a smaller-displacement engine supplemented by electrification rather than sheer displacement.

## How Far Can the G700 Go on Electric Power Alone?

The G700 uses a 34.13kWh LFP (lithium iron phosphate) battery pack, which delivers 100km of pure-electric range on the WLTC test cycle. LFP chemistry is generally favored for its thermal stability and cycle life, which matters for a vehicle marketed on off-road durability and long ownership cycles rather than maximum energy density.

With the 2.0T engine engaged, combined range extends up to 1000km — putting the G700 in the long-range PHEV category where a full tank-and-charge cycle can cover cross-country distances without refueling or recharging stops, a relevant selling point in export markets with sparser charging infrastructure, such as parts of the GCC and Latin America.

Charging is handled through an 800V platform, which allows DC fast-charging from 30% to 80% state of charge in approximately 30 minutes. The 800V architecture is a meaningful spec for export buyers evaluating future-proofing: it's the same voltage class used by current-generation flagship EVs, and it means the G700 isn't limited by 400V-era charging speeds even though it's a plug-in hybrid rather than a pure EV.

For buyers in markets where public DC fast-charging is still being built out, the practical takeaway is that the G700 functions as a capable hybrid on combustion power alone (up to 1000km combined) with the 100km electric range available for daily local driving on a home or destination charger, rather than requiring frequent fast-charging stops.

## Can the G700 Actually Handle Off-Road Terrain?

Yes — the G700's off-road geometry is genuine, not cosmetic. Approach, departure, and breakover angles of 35°/28°/21° are consistent with dedicated off-road SUVs, not soft-roaders, and 230mm of ground clearance gives meaningful room to clear rocks, ruts, and uneven trail surfaces. Wading depth is rated at 900mm, which covers most river-crossing and flood-transit scenarios encountered on serious off-road routes.

These figures matter in context: the G700's 3180kg weight and 4WD system need to be paired with real geometry to justify the "off-road flagship" label, and the specs given here (rather than marketing language) are what buyers should compare against competing off-road PHEVs in the same class.

The G700 also includes a 360° transparent chassis camera system, which displays a real-time view beneath the vehicle — showing wheel position and terrain directly under the chassis, normally hidden from the driver. This is specifically an off-road tool: it helps drivers place wheels precisely on rock crawls, avoid obstacles the undercarriage can't see, and navigate tight trail sections where visual judgment alone is unreliable.

Combined, the approach/departure/breakover angles, ground clearance, wading depth, and transparent chassis camera give the G700 a genuine off-road capability profile that goes beyond typical crossover-SUV specs — relevant for export buyers in markets like the GCC, where desert and off-highway driving is a real use case rather than a marketing angle.

## What's Inside the Cabin, and How Do the Trims Differ?

The G700 is offered in two trim tiers with a meaningful seating and technology difference: Comfort trim seats 5, while Luxury and Flagship trims seat 6. Buyers should confirm which configuration they're ordering, since the seating layout — not just equipment level — changes between trims.

| Feature | Comfort Trim | Luxury / Flagship Trim |
|---|---|---|
| Seating | 5 seats | 6 seats |
| L2 autonomous driving assist | Not specified as included | Included |
| 15.6" touchscreen (Snapdragon 8255) | Listed for the model line* | Listed for the model line* |
| 35.4" LCD digital instrument cluster | Listed for the model line* | Listed for the model line* |
| 360° transparent chassis camera | Listed for the model line* | Listed for the model line* |

*Listed in the G700's overall spec sheet; per-trim fitment isn't itemized in our current data — some equipment (audio, sunroof, L2 assist) is known to vary by trim, so confirm the exact configuration at order.

The infotainment core — a 15.6" touchscreen running on a Snapdragon 8255 chipset — is a current-generation automotive SoC choice, paired with a 35.4" LCD instrument display that spans a significant portion of the dashboard width. L2 autonomous driving assist (lane-centering and adaptive driving-assist features typical of L2 systems) is confirmed as available on Luxury and Flagship trim, giving upper-trim buyers a highway-assist feature set on top of the off-road hardware shared across the range.

For export buyers, the practical decision point is seating capacity plus driver-assist features: fleet or family-use buyers wanting 6-seat capacity and L2 assist should specify Luxury or Flagship trim, while 5-seat Comfort trim covers buyers prioritizing base configuration and cost within the FOB range.

## What Does the G700 Cost, and Where Can Export Buyers Get It?

FOB pricing for the Jetour G700 ranges from $46,300 to $58,200, varying by trim and configuration. That range should be treated as the ex-works starting point for export orders — it does not include destination-market duties, VAT, freight, or local registration costs, which vary by country and should be confirmed directly with local customs and tax authorities before landed-cost budgeting.

The G700 launched in the UAE in September 2025 and Qatar in November 2025 — both covered under GCC certification. Saudi Arabia is also a GCC-certified, quotable market for the model (we carry a CIF Jeddah quote of roughly $50,900–$64,000), though without a separately dated launch like the UAE and Qatar. Jetour is expanding the model into Latin America in 2026, with Ecuador, Panama, and Mexico named as target markets; this is described as early-market allocation, meaning availability and timing in these markets is still in rollout rather than fully established.

For distributors and fleet buyers evaluating the G700 for a new market, the current confirmed footprint (UAE and Qatar launched, Saudi Arabia GCC-certified and quotable) plus the named 2026 Latin American expansion gives a clear picture of where Jetour is prioritizing supply. Buyers in markets outside this list should ask directly about allocation timing rather than assume availability. Full current configuration and ordering details are maintained on the [Jetour G700 product page](/cars/jetour-g700/).

## Best For / Not Ideal For

**Best for:**
- Distributors and buyers in markets with real off-road use cases (desert, unpaved terrain, river crossings) who also want PHEV efficiency and long combined range
- Fleet or family buyers who need 6-seat capacity and are willing to specify Luxury/Flagship trim for L2 driving assist
- Markets with 800V-capable DC fast-charging infrastructure, where the 30-minute 30% to 80% charge time is actually usable
- Buyers positioning a genuine flagship/halo model in a premium GCC- or Latin America-facing lineup, rather than a volume mainstream SUV

**Not ideal for:**
- Budget-focused fleet orders — at $46,300–$58,200 FOB, the G700 is priced as a flagship, not an entry-level SUV
- Markets with little to no DC fast-charging access, where the 100km electric range and 800V charging advantage go largely unused and the vehicle functions mainly as a heavy combustion-hybrid
- Buyers needing confirmed availability outside the UAE and Qatar (launched), Saudi Arabia (GCC-certified and quotable), and the named 2026 Latin American markets (Ecuador, Panama, Mexico) — other regions are not yet scheduled
- Applications requiring the 6-seat Luxury/Flagship configuration on a Comfort-trim budget, since the seating and L2 assist differences are trim-locked, not optional add-ons

Interested in FOB pricing, trim availability, or export documentation for the Jetour G700? Contact EV Auto Pro directly:

- **WhatsApp:** [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%27m%20interested%20in%20the%20Jetour%20G700%20PHEV%20for%20export%20-%20can%20you%20share%20current%20FOB%20pricing%20and%20trim%20availability%3F)
- **Email:** [info@evautopro.com](mailto:info@evautopro.com)`,
    faqs: [
      { q: 'What is the actual difference between Comfort and Luxury/Flagship trim on the G700?', a: 'Comfort trim seats 5; Luxury and Flagship trim seats 6. Luxury/Flagship also includes L2 autonomous driving assist, which is not confirmed as available on Comfort. Core tech — the 15.6" touchscreen, Snapdragon 8255 chipset, 35.4" instrument display, and 360° transparent chassis camera — is standard across trims.' },
      { q: 'How long does it take to charge the G700\'s battery?', a: 'On the 800V platform, DC fast-charging takes the 34.13kWh LFP battery from 30% to 80% state of charge in approximately 30 minutes. Full electric range on a full charge is 100km (WLTC).' },
      { q: 'What\'s the total driving range with a full tank and full charge?', a: 'Combined range with the 2.0T engine and battery working together is up to 1000km. Pure-electric-only range on the WLTC cycle is 100km.' },
      { q: 'Where can I currently buy the Jetour G700 for export?', a: 'It launched in the UAE (September 2025) and Qatar (November 2025) under GCC certification. Saudi Arabia is also a GCC-certified, quotable market for the G700 (we carry a CIF Jeddah quote), though without a separately dated launch like the UAE and Qatar. Jetour is expanding into Latin America in 2026, naming Ecuador, Panama, and Mexico as target markets under early-market allocation.' },
      { q: 'Is the G700 good off-road, or is it mostly a luxury cruiser with off-road styling?', a: 'The specs indicate genuine off-road capability: 35°/28°/21° approach/departure/breakover angles, 230mm ground clearance, 900mm wading depth, and a 360° transparent chassis camera for terrain visibility. These are dedicated off-road figures, not soft-roader numbers.' },
    ], related: ['jetour-x90-plus-import-guide-2026', 'jetour-t1-vs-t1-idm-ice-or-phev'],
  },

  'is-a-flex-fuel-vehicle-energy-efficient-for-taxes': {
    expertInsight: 'In our experience flex-fuel only becomes a real sourcing decision once you stop treating it as a US tax angle: there is no federal purchase credit, and the 15-27% MPG penalty on E85 usually eats any lower pump price. Where it actually decides a deal is market access — Brazil mandates E25-compatible engines nationwide, so for that market flex-fuel is a certification gate rather than an option, and a unit still needs INMETRO approval to clear. What most buyers miss is that new US flex-fuel production has narrowed to just Ford and GM, which is precisely why importers sourcing E25-ready cars for Brazil increasingly look to export-spec models like the Geely Coolray built to that requirement.',
    slug: 'is-a-flex-fuel-vehicle-energy-efficient-for-taxes', category: 'guide', categoryLabel: 'Buyer Guide',
    title: 'Is a Flex-Fuel Vehicle Tax Efficient? 2026 Answer',
    excerpt: 'No federal tax credit exists for flex-fuel vehicle purchases in the US, and E85 delivers 15-27% fewer miles per gallon than gasoline. Here is the full breakdown, with sources.',
    hero: '/images/vehicles/evautopro-geely-coolray-01.webp', date: '2026-07-19 09:00:00', readMin: 6,
    body: `No — a flex-fuel vehicle is not tax efficient in the US, and it is not particularly energy efficient either. There is no federal tax credit for buying or owning a flex-fuel vehicle: the IRS's only flex-fuel-adjacent credit, the Alternative Fuel Vehicle Refueling Property Credit (Form 8911), covers fueling *infrastructure* — EV chargers, hydrogen and propane dispensing equipment — not vehicle purchases, and it does not list E85/ethanol pumps among the eligible property types. On the efficiency side, a flex-fuel vehicle running on E85 gets **15% to 27% fewer miles per gallon** than the same vehicle on regular gasoline, because ethanol carries roughly two-thirds the energy density of gasoline per gallon. Even when E85 is priced lower at the pump, the actual cost per mile is often higher.

## Is There Any Federal Tax Credit for Flex-Fuel Vehicles?

No. A TurboTax community answer and a direct read of current IRS guidance both confirm this plainly: unlike plug-in electric vehicles (Form 8936) or fuel cell vehicles (Form 8910), flex-fuel/E85-capable vehicles have never had a dedicated federal purchase credit, and none exists for 2026.

The credit people sometimes confuse this with — the Alternative Fuel Vehicle Refueling Property Credit — is real, but it does not apply to the vehicle at all. For property placed in service between January 1, 2023 and June 30, 2026, it covers:

| Claimant | Credit rate | Cap | What it actually covers |
| --- | --- | --- | --- |
| Individuals | 30% of installation cost | $1,000 per item | EV chargers, hydrogen refueling, propane dispensing — installed at a primary residence |
| Businesses | 6% base rate (30% if prevailing-wage/apprenticeship requirements are met) | $100,000 per item | Same categories, commercial installation |

Both individual and business claims additionally require the installation to sit inside a qualifying low-income or non-urban census tract. E85/ethanol fueling equipment is not named among the eligible property categories in current IRS guidance.

![Comparison chart: federal tax credit eligibility by vehicle/property type — EV (Form 8936), fuel cell (Form 8910) and charging infrastructure (Form 8911) all have a credit; flex-fuel vehicle purchases have none](/images/news/flex-fuel-tax-credit-eligibility.webp)

**State-level treatment varies and changes over time** — some states have offered flex-fuel-specific incentives in the past (South Carolina is a documented example), but these programs have expiration dates and eligibility rules that shift year to year. Check your state Department of Revenue's current guidance before assuming any state credit applies — do not rely on this article, or any other general article, for your specific state's current rules.

## How Much Less Efficient Is E85 Really?

Ethanol contains about two-thirds the energy per gallon that gasoline does (methanol, used in some other flex-fuel contexts, carries roughly half). That translates directly into fewer miles per gallon: independent testing puts the real-world gap at **15% to 27% fewer MPG** on E85 compared to the same vehicle running on gasoline, depending on the vehicle and the exact ethanol blend (flex-fuel blends typically run 51%-83% ethanol).

![Bar chart comparing miles per gallon: gasoline at 100% baseline, E85 low estimate at 73%, E85 high estimate at 85%](/images/news/flex-fuel-mpg-comparison.webp)

The upside is on emissions, not fuel economy: E85 combustion produces roughly **23% less nitrogen oxide and 30% less carbon monoxide** than regular gasoline. That is a genuine environmental benefit — it just is not a tax benefit, and it does not offset the fuel-economy penalty at the pump.

## Is Flex-Fuel Worth It at All?

**Best for**: drivers in regions where E85 is reliably available and priced enough below gasoline (usually 15%+ cheaper per gallon) to offset the MPG penalty, and drivers who specifically want the lower NOx/CO emissions profile regardless of running cost.

**Not ideal for**: anyone buying a flex-fuel vehicle expecting a tax break — there isn't one at the federal level in 2026 — or anyone assuming E85's lower sticker price per gallon automatically means lower cost per mile. It usually does not.

The existing US fleet has held roughly flat, not collapsed: **21 million flex-fuel vehicles in 2017**, versus **20.9 million in 2022**, per the Department of Energy's Alternative Fuels Data Center. What's actually shrinking is new production, not the installed base — currently only Ford and General Motors produce new flex-fuel models, down from a wider field of automakers a decade ago. Vehicles built before 2008 generally cannot safely run high-ethanol blends at all — check your owner's manual before fueling with anything above E15.

![Line chart of US flex-fuel vehicle fleet size 2017-2022, showing two reported data points (21.0 million in 2017, 20.9 million in 2022) connected by a dashed estimated trend line for the unreported years in between](/images/news/flex-fuel-fleet-trend.webp)

![Geely Coolray exterior, front three-quarter studio shot](/images/vehicles/evautopro-geely-coolray-appearance-02.webp)

## Where Flex-Fuel Actually Matters: Export Markets, Not US Tax Returns

Flex-fuel technology matters more as a **market-entry requirement** than a US tax strategy. Brazil is the clearest example: it mandates ethanol-compatible (E25) engines for passenger vehicles sold there, independent of any tax-credit question — it's a fuel-market reality (Brazil blends ethanol into its gasoline supply nationwide), not an optional feature. The [Geely Coolray](/cars/geely-coolray/) in EV Auto Pro's export catalog is built with an E25 flex-fuel-compatible engine specifically to meet this requirement, alongside INMETRO certification for the Brazilian market.

![Geely Coolray interior console and dashboard, the same export-spec model referenced above](/images/vehicles/evautopro-geely-coolray-console-01.webp)

If you're a dealer or importer sourcing flex-fuel-compatible vehicles for Brazil or another ethanol-blend market — rather than a US individual weighing a purchase against your own tax return — that's a question EV Auto Pro can actually help with.

**Talk to us:** WhatsApp [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%27m%20looking%20for%20flex-fuel%2FE25-compatible%20vehicles%20for%20export) or email [info@evautopro.com](mailto:info@evautopro.com).

**Sources:** [IRS: Alternative Fuel Vehicle Refueling Property Credit](https://www.irs.gov/credits-deductions/alternative-fuel-vehicle-refueling-property-credit) · [TurboTax Community: Is there a tax break for flex fuel vehicles?](https://ttlc.intuit.com/community/tax-credits-deductions/discussion/is-there-a-tax-break-for-flex-fuel-vehicles/00/72980) · [U.S. DOE Alternative Fuels Data Center: Flexible Fuel Vehicles](https://afdc.energy.gov/vehicles/flexible-fuel)`,
    faqs: [
      { q: 'Is there a federal tax credit for buying a flex-fuel vehicle in 2026?', a: 'No. Flex-fuel/E85-capable vehicles have never had a dedicated federal purchase tax credit, unlike plug-in EVs (Form 8936) or fuel cell vehicles (Form 8910). The Alternative Fuel Vehicle Refueling Property Credit (Form 8911) is sometimes confused with a vehicle credit, but it only covers fueling infrastructure like EV chargers and hydrogen/propane equipment — not the vehicle itself, and not E85 pumps specifically.' },
      { q: 'Are flex-fuel vehicles more fuel efficient than gasoline vehicles?', a: 'No — the opposite. Running on E85, a flex-fuel vehicle gets 15% to 27% fewer miles per gallon than the same vehicle on regular gasoline, because ethanol has about two-thirds the energy density of gasoline. Lower price per gallon at the pump does not reliably translate into a lower cost per mile.' },
      { q: 'What is the actual benefit of a flex-fuel vehicle, if not tax savings or fuel economy?', a: 'Lower emissions: E85 produces roughly 23% less nitrogen oxide and 30% less carbon monoxide than regular gasoline. In markets like Brazil, flex-fuel capability is also a market-entry requirement (E25-blended fuel is standard nationwide), not an optional efficiency feature.' },
      { q: 'Can I put regular gasoline in a flex-fuel vehicle?', a: 'Yes — flex-fuel vehicles are designed to run on gasoline, E85, or any blend in between, with the engine automatically adjusting. The reverse is not always true: vehicles manufactured before 2008 generally cannot safely run high-ethanol blends above E15, so check the owner\'s manual before fueling a pre-2008 vehicle with E85.' },
      { q: 'Do any states offer a flex-fuel vehicle tax credit even though the federal government does not?', a: 'Some states have offered flex-fuel-specific incentives in the past — South Carolina is one documented example — but state programs carry expiration dates and eligibility rules that change over time. Confirm current rules directly with your state Department of Revenue rather than relying on a general article.' },
    ], related: ['bev-vs-phev-vs-erev-vs-hybrid-which-to-import', 'geely-coolray-export-deep-dive'],
  },

  'best-chinese-cars-uae-2026': {
    slug: 'best-chinese-cars-uae-2026', category: 'market', categoryLabel: 'Market & Import',
    title: 'Best Chinese Cars in the UAE (2026): Models, Prices & Import Guide',
    excerpt: 'The best Chinese cars to import into the UAE in 2026 — from FOB $9,000 SUVs to electric models that pay 0% customs duty until December 2026. Real specs, real prices, real import rules.',
    expertInsight: 'The single most under-used lever in the UAE right now is the EV tax window: a battery-electric model like the NEVO Q05 or Deepal S05 lands with 0% customs duty and no VAT through December 2026, while a petrol equivalent carries ~10.25%. On a $19,000 FOB car that gap is roughly $1,900 of pure landed-cost advantage per unit — enough to either undercut the local dealer or protect your margin. If you are launching a UAE line this year, lead with the electric models while the window is open, and lock the order before the December cutoff rather than after it.',
    hero: '/images/vehicles/evautopro-geely-coolray-01.webp', date: '2026-07-23 09:00:00', readMin: 9,
    body: `The best Chinese cars for the UAE in 2026 span from budget compact SUVs at FOB $9,000 to premium electric and extended-range models — and one rule shapes the whole decision: **battery-electric vehicles (BEVs) pay 0% customs duty and are VAT-exempt in the UAE until December 2026**, while petrol and hybrid cars pay 5% duty plus 5% VAT. For dealers and fleet buyers importing from China, that gap makes the electric options unusually competitive on landed cost right now. This guide covers which models fit the UAE, what they cost FOB, and exactly how the import works.

## What Are the Best Chinese Cars to Import into the UAE?

The "best" choice depends on your buyer — budget SUV, family 7-seater, or an electric model that dodges duty and VAT. Every vehicle below is in EV Auto Pro's active export catalogue with UAE (Jebel Ali) as a supported market, and all are factory left-hand drive (the UAE strictly prohibits right-hand drive).

| Model | Type | Fuel | FOB from | Best for |
| --- | --- | --- | --- | --- |
| [Jetour X50](/cars/jetour-x50/) | Compact SUV | Petrol | $9,000 | Lowest entry price, urban buyers |
| [Jetour X90 Plus](/cars/jetour-x90-plus/) | Full-size SUV | Petrol | $12,990 | 5/6/7-seat family fleet |
| [Changan CS55 Plus](/cars/changan-cs55-plus/) | Compact SUV | Petrol | $14,500 | Best-seller, deep stock |
| [Geely Coolray](/cars/geely-coolray/) | Compact SUV | Petrol | $15,200 | Volvo-platform, premium feel |
| [NEVO Q05](/cars/nevo-q05/) | Compact SUV | **BEV** | $18,500 | Electric — 0% duty + VAT-exempt |
| [Deepal S05](/cars/deepal-s05/) | Compact SUV | **BEV** | $19,200 | Electric — 0% duty + VAT-exempt |
| [NEVO A07](/cars/nevo-a07/) | Sedan | EREV | $19,640 | Long range, no charging worry |
| [Deepal S07](/cars/deepal-s07/) | Mid SUV | EREV | $24,800 | Premium EREV, 1,000km+ range |
| [Jetour G700](/cars/jetour-g700/) | Off-road SUV | PHEV | $46,300 | Luxury off-road flagship |

FOB is the China-port price; your UAE landed cost adds shipping, the 5%+5% duty/VAT (or 0% for BEVs), GCC certification and registration — typically landing 13–18% above the purchase price once everything is added.

![Geely Coolray, a top Chinese compact SUV for the UAE market](/images/vehicles/evautopro-geely-coolray-appearance-01.webp)

## Which Chinese Car Brands Sell Best in the UAE?

The UAE is one of the strongest Gulf markets for Chinese cars, and the brands that do best there are the ones with real GCC certification and regional presence. EV Auto Pro supplies these for export:

- **[Jetour](/brands/jetour/)** — adventure and family SUVs (X50, X90 Plus, T2, G700), strong in the Gulf's desert-SUV segment.
- **[Changan](/brands/changan/)** and **[Changan NEVO](/brands/qiyuan/)** — the CS55 Plus best-seller plus NEVO's electric Q05 and A07.
- **[Geely](/brands/geely/)** — the Volvo-platform Coolray and Atlas.
- **[Deepal](/brands/deepal/)** — premium electric (S05 BEV) and extended-range (S07, S09 EREV).
- **[BYD](/brands/byd/)** and **[Zeekr](/brands/zeekr/)** — the UAE is an established market for both, with local distributor networks; we can source them for export on request.

## How Much Does It Cost to Import a Car from China to the UAE?

Two tax tracks decide your landed cost, and the difference is large:

| Vehicle type | Customs duty | VAT | Effective tax |
| --- | --- | --- | --- |
| Petrol / hybrid | 5% | 5% (on duty-inclusive value) | ~10.25% |
| **Battery-electric (BEV)** | **0%** | **Exempt** | **0% (until Dec 2026)** |

On top of tax, budget for ocean freight, GCC Certificate of Conformity, inspection, insurance and registration — the total typically lands **13–18% above the FOB purchase price**. Testing fees are AED 120 for a GCC-certified car versus AED 450 for a non-GCC one, so sourcing GCC-certified stock from the start saves both money and clearance time. (Sources: [Dubicars UAE import guide](https://www.dubicars.com/news/how-to-import-a-car-uae.html) · [UAE Expert Hub import costs](https://www.uaeexperthub.com/importing-a-car-to-uae/).)

## What Are the Import Rules and Documents for the UAE?

- **Left-hand drive only.** Right-hand-drive vehicles are strictly prohibited in the UAE — confirm every unit is factory LHD before shipping.
- **GCC Certificate of Conformity (GCC CoC)** is required for approval, alongside ESMA CoC to GSO 42/2015. For electric vehicles, UN38.3 battery certification is required, updated as a 2026 ESMA ECAS requirement.
- **Mirsal 2 e-declaration** with an accurate CIF value is the standard customs filing.
- Typical clearance runs about five days: declaration on day 1, duty/VAT paid by day 3, collection under blue temporary plates around day 5.

We handle the GCC certification and documentation set in-house for every export order — ask us to confirm the certification status of any specific model before you commit.

## Best For / Not Ideal For

**Best for:**
- Dealers who want to lead with **electric models** while the 0% duty + VAT exemption lasts (through December 2026) — the NEVO Q05 and Deepal S05 land unusually cheaply.
- Fleet and family buyers wanting proven petrol SUVs (X90 Plus 7-seat, CS55 Plus, Coolray) with GCC certification handled.
- Buyers who need long range without charging infrastructure — the EREV models (Deepal S07, NEVO A07) run 1,000km+ combined.

**Not ideal for:**
- Right-hand-drive markets — the UAE is LHD-only, so RHD stock cannot be registered there.
- Anyone assuming the EV tax break is permanent — it is currently legislated **only through December 2026**; confirm the current status before planning a late-2026 or 2027 shipment.

## Talk to Us for a UAE Landed-Cost Quote

Tell us the model and quantity and your destination emirate, and we'll send a full CIF Jebel Ali quote with the duty, VAT and GCC certification picture for your order.

**WhatsApp:** [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%27d%20like%20a%20UAE%20landed-cost%20quote%20for%20Chinese%20cars%20from%20China.) · **Email:** [info@evautopro.com](mailto:info@evautopro.com)`,
    faqs: [
      { q: 'What is the best Chinese car to import into the UAE in 2026?', a: 'It depends on the buyer. For lowest entry price, the Jetour X50 starts at FOB $9,000. For families, the Jetour X90 Plus (5/6/7-seat) starts at $12,990. For the best landed cost right now, a battery-electric model like the NEVO Q05 ($18,500 FOB) or Deepal S05 ($19,200) pays 0% customs duty and is VAT-exempt in the UAE until December 2026 — a real advantage over petrol cars, which pay 5% duty plus 5% VAT.' },
      { q: 'How much does it cost to import a car from China to the UAE?', a: 'Petrol and hybrid cars pay 5% customs duty plus 5% VAT (an effective ~10.25% on the duty-inclusive value). Battery-electric vehicles pay 0% duty and are VAT-exempt until December 2026. On top of tax, add ocean freight, GCC certification, inspection, insurance and registration — the total typically lands 13–18% above the FOB purchase price.' },
      { q: 'Do Chinese cars need GCC certification for the UAE?', a: 'Yes. A GCC Certificate of Conformity (GCC CoC) is required for import approval, along with ESMA CoC to GSO 42/2015, and UN38.3 battery certification for EVs (a 2026 ESMA ECAS requirement). Sourcing GCC-certified stock also lowers the testing fee to AED 120 versus AED 450 for non-GCC cars. EV Auto Pro handles the certification and documentation set for every export order.' },
      { q: 'Can I import a right-hand-drive car into the UAE?', a: 'No. The UAE strictly prohibits right-hand-drive vehicles. Every car imported for UAE registration must be factory left-hand drive — confirm the steering configuration before shipping.' },
      { q: 'Which Chinese car brands are best for the UAE?', a: 'Jetour (adventure/family SUVs), Changan and Changan NEVO (best-seller CS55 Plus plus electric Q05/A07), Geely (Volvo-platform Coolray/Atlas) and Deepal (electric and EREV) all have GCC-certified export models. BYD and Zeekr are also established in the UAE with local distributors and can be sourced for export on request.' },
    ], related: ['chinese-car-dealers-uae-vs-direct-import-2026', 'bev-vs-phev-vs-erev-vs-hybrid-which-to-import', 'geely-coolray-export-deep-dive'],
  },

  'import-cars-from-china-to-nigeria-2026': {
    slug: 'import-cars-from-china-to-nigeria-2026', category: 'market', categoryLabel: 'Market & Import',
    title: 'How to Import Cars from China to Nigeria (2026): Duty Cut, Green Tax and Landed Cost',
    seoTitle: 'Import Cars from China to Nigeria (2026): Duty & Levies',
    excerpt: 'Nigeria cut vehicle import duty in 2026 and added a Green Tax on large engines in the same year. Here is the current landed-cost stack, the two rules that disqualify a shipment before the maths matters, and the documents Customs will ask for.',
    expertInsight: 'Importing a car from China to Nigeria in 2026 costs less in duty than it did in 2025 — the rate on new vehicles was cut from 20% to 10% and on used vehicles from 15% to 5%, with implementation from May 2026 — but duty is only one line in a stack that also carries the NAC levy, a 7% surcharge on the duty itself, the ECOWAS levy, the Green Tax on engines from 2,000cc, and 7.5% VAT computed on top of all of it. Two rules kill a shipment before the arithmetic matters: Nigeria admits left-hand-drive vehicles only, and prohibits used vehicles more than 12 years old from their year of manufacture. A battery-electric unit sidesteps the Green Tax entirely, because it has no engine capacity to rate.',
    hero: '/images/vehicles/evautopro-changan-cs55-plus-01.webp',
    date: '2026-09-06 09:00:00', readMin: 11,
    body: `Nigeria became cheaper to import into during 2026, and more complicated at the same time. The duty rate fell, a new engine-capacity surcharge appeared, and the two structural rules that decide whether a container is even legal did not move at all.

This guide sets out the current stack, in the order Customs applies it, with the source for each number.

## What Changed in 2026

Two changes matter to anyone pricing a unit.

**Import duty was cut.** Under the 2026 Fiscal Policy Measures, duty on new vehicles fell from 20% to 10%, and on used vehicles from 15% to 5%. The Comptroller-General of the Nigeria Customs Service confirmed the reduction while defending the 2026 budget before the House of Representatives Committee on Customs and Excise, with implementation from May 2026.

**A Green Tax was added.** From 1 July 2026, vehicles with engine capacity from 2,000cc to 3,999cc attract a 2% surcharge, and vehicles from 4,000cc attract 4%. Below 2,000cc there is nothing to pay. A battery-electric vehicle has no engine capacity, so the surcharge has no basis to apply — which quietly widens the gap between an electric SUV and a large-displacement combustion one.

## The Full Duty Stack

Duty is the headline, not the total. On a CIF value, Nigeria applies:

1. **Import duty** — 10% new, 5% used.
2. **NAC levy** — 10% new, 5% used, funding the National Automotive Council programme.
3. **Surcharge** — 7%, calculated on the duty amount rather than on CIF.
4. **ECOWAS levy** — 0.5%.
5. **Green Tax** — 0%, 2% or 4% by engine capacity, from 1 July 2026.
6. **VAT** — 7.5%, computed on CIF plus duty plus the levies above, not on CIF alone.

That last line is the one importers underestimate. VAT compounds on a base that already contains every other charge, so a levy you dismissed as small pulls the VAT up with it.

## A Worked Example

Take a 20,000 USD FOB electric SUV, 1,500 USD freight, 200 USD insurance, imported new.

CIF is 21,700 USD. Duty at 10% is 2,170. The NAC levy at 10% is another 2,170. The 7% surcharge on duty is 152. The ECOWAS levy is 109. Green Tax is nil on a battery-electric unit. VAT at 7.5% then applies to 26,300 USD, which is 1,973.

Landed cost before port charges, clearing and inland transport: **28,273 USD**, of which 6,573 USD is tax. Run your own numbers in our [import cost calculator](/tools/import-cost-calculator/), which carries these rates with their sources.

## Two Rules That Disqualify a Shipment

Neither of these is negotiable, and both are cheaper to check before you pay a deposit than after a container is on the water.

**Left-hand drive only.** Nigeria prohibits the importation of right-hand-drive vehicles. This is one of the few markets where Chinese export inventory has a structural advantage, because most Chinese models are built left-hand drive as standard.

**Twelve-year age limit.** Used vehicles more than 12 years old from their year of manufacture sit on the import prohibition list. For 2026 that means model year 2014 or newer. Some ports apply a stricter reading to units in the 10-to-12-year band, so leave margin rather than buying at the edge of the rule.

## Documents Customs Will Ask For

Form M, opened before shipment. The Pre-Arrival Assessment Report (PAAR). Commercial invoice, bill of lading and packing list. The Combined Certificate of Value and Origin. Duty payment through NICIS II. A SONCAP certificate is required for new vehicles under the Standards Organisation of Nigeria conformity programme; used units may need a SON waiver instead.

Open Form M before the vehicle leaves China. Trying to regularise it after arrival is where demurrage starts.

## Why Electric Units Price Better Than They Look

Three separate effects stack in favour of a BEV or EREV in Nigeria right now. The Green Tax has no engine capacity to rate. The duty cut applies to the same CIF base regardless of powertrain, so the absolute saving is larger on a higher-value electric unit. And Nigeria has periodically run VAT and levy reliefs aimed at electric vehicles.

That third one carries a warning. Do not assume an exemption applies to your HS code and your shipment date without written confirmation from your clearing agent. An incentive you cannot evidence at the port is not an incentive.

## Ports and Practicalities

Most vehicle volume moves through Lagos, at Apapa and Tin Can Island, with Onne and Warri as alternatives when Lagos congestion bites. Ask for a berthing and clearing estimate alongside the freight quote, because storage and demurrage at a congested terminal can exceed the ECOWAS levy several times over.

Naira volatility is a separate risk from duty. We invoice in USD and back first orders with a letter of credit, so an exchange-rate move between deposit and arrival does not erase the margin you priced.

## What We Would Ship to Nigeria

Left-hand drive is not a constraint here, which opens the whole Chinese catalogue. For fleet and ride-hailing buyers the compact electric sedans and small SUVs price well against the duty stack. For retail, the [Changan](/brands/changan/), [Geely](/brands/geely/) and [Jetour](/brands/jetour/) SUV lines are the volume sellers across West Africa, and [BYD](/brands/byd/) and [Deepal](/brands/deepal/) cover the electric and range-extender end. Browse the full [export catalogue](/cars/) or compare against our [Ghana guide](/news/import-chinese-cars-to-ghana/) if you are weighing two West African markets.

## Confirm Before You Order

The duty cut was announced in July 2026 for implementation from May 2026, and the announcement did not restate the NAC levy, surcharge or VAT lines. The Green Tax took effect on 1 July 2026. Both changes are recent enough that published guides still carry the old numbers.

Have your clearing agent confirm the full stack against your HS code and shipment date before you price a unit for a customer. Then send us the model, quantity and destination port and we will return an itemised landed-cost quote calculated against those confirmed rates.

**Sources:** [Premium Times — Customs announces lower tariffs on imported vehicles](https://www.premiumtimesng.com/business/business-news/893489-customs-announces-lower-tariffs-on-imported-vehicles-sets-%E2%82%A611tn-revenue-goal.html) · [Economy Post — Nigeria cuts import tariff on used vehicles to 5%, new vehicles to 10%](https://economypost.ng/business/maritime/customs-nigeria-cuts-import-tariff-on-used-vehicles-to-5-new-vehicles-to-10/2026/07/06/) · [Legit.ng — 2026 import rules, age limit, LHD rule and new levies](https://www.legit.ng/business-economy/industry/1725778-nigeria-car-import-rules-2026-cars-import-age-limit-lhd-rule-levies/) · [Nigeria Customs Service](https://customs.gov.ng/).`,
    faqs: [
      { q: 'What is the import duty on cars in Nigeria in 2026?', a: 'Under the 2026 Fiscal Policy Measures, 10% on new vehicles and 5% on used vehicles, down from 20% and 15%, with implementation from May 2026. Duty is not the total charge: the NAC levy, a 7% surcharge on the duty, the ECOWAS levy, the Green Tax on engines from 2,000cc and 7.5% VAT all apply on top, and VAT is computed on a base that already includes the others.' },
      { q: 'Can I import a right-hand-drive car into Nigeria?', a: 'No. Nigeria prohibits the importation of right-hand-drive vehicles. This is one of the markets where Chinese inventory fits naturally, because most Chinese export models are built left-hand drive as standard.' },
      { q: 'How old can a used car be to import into Nigeria?', a: 'Used vehicles more than 12 years old from their year of manufacture are on the import prohibition list, so in 2026 that means model year 2014 or newer. Some ports apply a stricter reading to units in the 10-to-12-year band, so do not buy at the edge of the limit.' },
      { q: 'What is the Nigeria Green Tax on imported vehicles?', a: 'An engine-capacity surcharge in force from 1 July 2026: 2% for vehicles from 2,000cc to 3,999cc and 4% from 4,000cc, with nothing payable below 2,000cc. A battery-electric vehicle has no engine capacity, so the surcharge has no basis to apply to it.' },
      { q: 'Are electric vehicles cheaper to import into Nigeria?', a: 'Usually, and by more than the FOB difference suggests, because the Green Tax does not reach them and Nigeria has periodically run reliefs aimed at electric vehicles. Do not rely on a relief you cannot evidence: confirm in writing with your clearing agent that it applies to your HS code and shipment date before you quote a customer.' },
      { q: 'Which documents does Nigeria Customs require for a vehicle import?', a: 'Form M opened before shipment, the Pre-Arrival Assessment Report, commercial invoice, bill of lading, packing list, the Combined Certificate of Value and Origin, and duty payment through NICIS II. New vehicles need a SONCAP certificate under the Standards Organisation of Nigeria programme; used units may need a SON waiver.' },
    ],
    related: ['import-chinese-cars-to-ghana', '2026-china-nev-export-rules-guide', 'roro-vs-container-shipping-cars-from-china'],
  },

  'import-cars-from-china-to-kenya-2026': {
    slug: 'import-cars-from-china-to-kenya-2026', category: 'market', categoryLabel: 'Market & Import',
    title: 'How to Import Cars from China to Kenya (2026): The Right-Hand-Drive Gate, CRSP Valuation and EV Excise',
    seoTitle: 'Import Cars from China to Kenya (2026): Duty & CRSP',
    excerpt: 'Kenya admits right-hand-drive vehicles only, values them on its own retail schedule rather than your invoice, and tightened the age rule in January 2026. Here is what actually decides whether a Chinese car works in this market.',
    expertInsight: 'Kenya is not a volume market for Chinese cars, and the reason is structural rather than commercial: it admits right-hand-drive vehicles only, while most Chinese export inventory is built left-hand drive. Clear that gate and two further rules decide the deal — from 1 January 2026 only vehicles first registered on or after 1 January 2019 may be imported under the eight-year rule, and Kenya Revenue Authority assesses duty on its own CRSP retail schedule rather than on your commercial invoice. Electric and hybrid units pay 10% excise against a petrol band that reaches 35%, which is the largest single cost lever available in this market.',
    hero: '/images/vehicles/evautopro-geely-coolray-01.webp',
    date: '2026-09-06 10:00:00', readMin: 10,
    body: `Most guides to importing Chinese cars into Kenya skip the first question, which is whether the car can legally be sold there at all. We will start with it, because it disqualifies more shipments than duty ever does.

## The Right-Hand-Drive Gate

Kenya admits right-hand-drive vehicles only, and enforces an absolute ban on left-hand-drive vehicles for general road use. Most Chinese manufacturers build their export volume left-hand drive, and right-hand-drive variants exist for a narrower set of models aimed at the UK, Japan, Australia, South Africa and the ASEAN right-hand-drive markets.

This is the honest position: we will not tell you a model is available in right-hand drive because it would be convenient. Send us the model you want and we confirm whether a factory right-hand-drive variant exists before you commit to anything. Where it does not, converting steering is not a route we recommend for a market with type-approval and inspection requirements.

## The 2026 Age Rule

Kenya operates an eight-year age limit under KS 1515, the Kenya Standard Code of Practice for Inspection of Road Vehicles, administered by the Kenya Bureau of Standards.

From 1 January 2026, only right-hand-drive vehicles whose year of first registration is 1 January 2019 or later may be imported. The rule moves forward each January, so a unit that qualifies in December will not qualify in January. If you are buying used, check the date of first registration rather than the model year, because those are not always the same.

For a new, zero-kilometre Chinese vehicle the age rule is not a constraint at all — which is one reason new units, rather than used, are the sensible way into this market.

## Kenya Values Your Car, You Do Not

Kenya's own customs valuation of your car is the trap that makes most landed-cost estimates for Kenya wrong.

Kenya Revenue Authority does not assess duty on your commercial invoice. It values the vehicle from its CRSP schedule, a published current retail selling price list, depreciated for the age of the unit. Every duty and tax line is then computed from that figure.

If the CRSP value for your model is higher than your CIF, the entire stack scales up with it, and the cheap FOB you negotiated does not protect you. Before you commit, get the CRSP entry for the exact model, trim and year, and run the arithmetic on that.

## The Tax Stack

On the assessed value, Kenya applies:

1. **Import duty** — 25%.
2. **Excise duty** — 10% for electric and hybrid vehicles; 20% to 35% for petrol and diesel, banded by engine size.
3. **VAT** — 16%, computed on the value plus duty plus excise.
4. **Import Declaration Fee** — 3.5%.
5. **Railway Development Levy** — 2%.

The excise line is where powertrain choice pays. A battery-electric or hybrid unit sits at 10% while a large-engined petrol equivalent can carry 35%, and because VAT is computed on a base that includes excise, the saving compounds rather than simply subtracting.

Our [import cost calculator](/tools/import-cost-calculator/) models this stack with the rates and their sources. Treat its output as a shape check, then re-run it on the CRSP value for your exact model.

## Conformity Happens Before Loading, Not After

Kenya operates a Pre-Export Verification of Conformity programme. Regulated goods, vehicles included, must be inspected in the country of export by a KEBS-appointed conformity assessment body, and the shipment must travel with a Certificate of Conformity or a Certificate of Roadworthiness.

This is a pre-shipment obligation. A container that arrives in Mombasa without the certificate is not a paperwork problem to solve on the quay, it is a shipment that should not have sailed. Build the inspection into the timeline before you book freight, and confirm which body will issue the certificate for a China-origin unit.

## A Worked Example

Take a 20,000 USD FOB battery-electric SUV, 1,500 USD freight, 200 USD insurance, and assume for illustration that the assessed value matches the 21,700 USD CIF.

Import duty at 25% is 5,425. Excise at the 10% electric rate, on value plus duty, is 2,713. The Import Declaration Fee is 760 and the Railway Development Levy is 434. VAT at 16%, on value plus duty plus excise and levies, is 4,965.

Landed cost before port charges and clearing: **35,996 USD**, of which 14,296 USD is tax. The same unit as a large petrol SUV at the top excise band would land materially higher.

Remember the caveat: if the CRSP figure for that model exceeds 21,700 USD, every line above rises with it.

## Is Kenya Worth It?

For a dealer who can source right-hand-drive Chinese stock, yes — the electric excise band is genuinely favourable and the market is under-served. For a dealer who cannot, the honest answer is that neighbouring left-hand-drive markets will be easier and faster, and we would rather tell you that than sell you a shipment that cannot register.

If you want to test the market, start with one confirmed right-hand-drive unit rather than a container, prove the conformity and clearance path end to end, and scale after that. See the [export catalogue](/cars/) for current models, or the [brand pages](/brands/) if you are narrowing by manufacturer.

## Confirm Before You Order

Three things to have in writing before any deposit: that a factory right-hand-drive variant of your chosen model exists, the CRSP entry for that exact model and year, and which KEBS-appointed body will issue the Certificate of Conformity in China.

Send us the model, quantity and destination and we will confirm feasibility honestly, including telling you when the answer is no.

**Sources:** [Kenya Bureau of Standards — Pre-Export Verification of Conformity](https://www.kebs.org/pre-export-verification-of-conformity/) · [KEBS PVoC manual](https://kebs.org/wp-content/uploads/2026/03/PVoC-Manual-Version-15.pdf) · [Kenya Revenue Authority — motor vehicle importation procedure](https://www.kra.go.ke/individual/importing/learn-about-importation/procedures-for-motor-vehicle).`,
    faqs: [
      { q: 'Can I import a left-hand-drive Chinese car into Kenya?', a: 'No. Kenya admits right-hand-drive vehicles only and bans left-hand-drive vehicles for general road use. Since most Chinese export models are built left-hand drive, the first question on any Kenya enquiry is whether a factory right-hand-drive variant of that model exists. We confirm that before quoting rather than after.' },
      { q: 'What is the Kenya eight-year rule in 2026?', a: 'Under KS 1515, administered by the Kenya Bureau of Standards, imported vehicles must be within eight years of first registration. From 1 January 2026 that means only vehicles first registered on or after 1 January 2019 qualify. The window moves forward every January, and it is the date of first registration that counts, not the model year.' },
      { q: 'Why is my Kenya duty higher than my invoice suggests?', a: 'Because Kenya Revenue Authority does not assess on your invoice. It values the vehicle from its CRSP schedule, a published retail price list depreciated for age, and computes every duty and tax line from that figure. If the CRSP value for your model exceeds your CIF, the whole stack scales up with it.' },
      { q: 'What excise duty do electric cars pay in Kenya?', a: 'Electric and hybrid vehicles fall in a 10% excise band, against 20% to 35% for petrol and diesel depending on engine size. Because VAT is calculated on a base that already includes excise, the saving compounds rather than simply subtracting, which makes powertrain the largest single cost lever in this market.' },
      { q: 'Do I need a certificate before shipping a car to Kenya?', a: 'Yes. Kenya runs a Pre-Export Verification of Conformity programme, and vehicles must be inspected in the country of export by a KEBS-appointed body and travel with a Certificate of Conformity or Certificate of Roadworthiness. It is a pre-shipment requirement, not something that can be resolved after arrival at Mombasa.' },
    ],
    related: ['import-chinese-cars-to-ghana', 'import-cars-from-china-to-ethiopia-2026-ev-only', 'bev-vs-phev-vs-erev-vs-hybrid-which-to-import'],
  },

  'china-car-export-rules-2026-2027-importers-guide': {
    slug: 'china-car-export-rules-2026-2027-importers-guide',
    category: 'industry',
    categoryLabel: 'Industry & Policy',
    title: "China's Car Export Rules for 2026–2027: What Changed and What It Means for Importers",
    seoTitle: "China Car Export Rules 2026–2027: Importer's Guide",
    excerpt: "China has not banned new-car exports from 2027. Three real rules changed the trade: an annual export-licence review that now demands overseas service networks, export licences for pure-electric cars, and a 180-day rule that shuts the zero-mileage used-car channel.",
    hero: '/images/faq-logistics.webp',
    date: '2026-12-13 10:00:00',
    readMin: 8,
    expertInsight: "There is no 2027 ban on exporting new Chinese cars. What changed is who may export and what they must prove: since 1 January 2026 pure-electric passenger cars need an export licence, cars registered 180 days or less need the manufacturer's after-sales confirmation before they can leave China as used cars, and for 2027 MOFCOM requires licensed exporters to document real overseas service outlets. For an importer, the practical test is simple: buy through a channel that can show the export licence and the after-sales network for your country.",
    body: `**Short answer:** China has not banned the export of new cars from 2027. You may have heard that rumour. It mixes up three real measures. Each one makes it harder to export cars without the manufacturer behind the deal, and each one changes what you should ask your supplier.

## 1. The 2027 export-licence review: service networks now have to be proven

Every year China's Ministry of Commerce (MOFCOM) reviews which companies may apply for car and motorcycle export licences. The review for 2027 was announced on 29 September 2026 (MOFCOM General Office notice Shang Ban Mao Han [2026] No. 404). The online filing opened on 30 September, and local commerce departments had to finish their first review by 28 October. MOFCOM published the list of qualifying companies for public comment on 17 November 2026.

This is a routine annual cycle, not a ban. The requirements are stricter than before, though:

- **Overseas after-sales outlets must be documented.** Applicants upload the cooperation agreement with each overseas service outlet, the outlet's local business or repair licence, and a statement of its repair capability. That statement needs photos, an equipment register, technician qualifications or training records, and spare-parts logistics records.
- **There is a minimum number of outlets.** The number depends on the manufacturer's classification. A Class 1 vehicle manufacturer must document at least 50 outlets.
- **Modified-vehicle producers must prove real production.** This covers ambulances, refrigerated trucks and other special vehicles. Producers must show last year's export record, chassis purchase contracts and invoices, MIIT product-catalogue listing and CCC certification for each model. If a lightly modified passenger car is filed for passenger-car export, the original car manufacturer must sign a shared after-sales service confirmation.
- **Exporters must sign an overseas compliance commitment.** It covers fair pricing and accurate price declarations on export licences.
- **Companies that miss the filing lose eligibility.** If a company does not file, or does not fix its materials during the comment period, its 2027 export-licence applications will not be accepted.

The legal basis remains the 2012 notice on regulating car and motorcycle export order (Shang Chan Fa [2012] No. 318). It covers cars in general, including buses and trucks, not only passenger cars.

## 2. Pure-electric passenger cars need an export licence (since 1 January 2026)

On 26 September 2025, MOFCOM, the Ministry of Industry and Information Technology (MIIT), the General Administration of Customs and the State Administration for Market Regulation announced the change. From **1 January 2026**, passenger vehicles fitted **only with electric drive motors** and carrying a VIN go under export-licence management (reference customs code 8703801090). MOFCOM's later notices refer to it as Announcement No. 54 of 2025.

Who may apply, and how, follows the same 2012 rules as other vehicles. The stated aim is to promote the healthy development of new-energy vehicle trade.

The announcement does not mention plug-in hybrids (PHEV) or range-extended models (EREV). If you are buying one of those, ask your supplier to confirm the licence position for your exact model rather than assuming.

## 3. The 180-day rule that ends "zero-mileage used cars" (since 1 January 2026)

On 11 November 2025, MOFCOM, MIIT, the Ministry of Public Security and Customs issued a joint notice on used-car exports. From 1 January 2026, a car registered 180 days or less before the export application needs one document: an **after-sales service confirmation from the vehicle's manufacturer**. It must name the export country, the vehicle and the service outlet, and carry the manufacturer's seal. Without it, no export licence is issued. The notice also requires the brand, model and registration dates on the licence to match the vehicle registration certificate. Exporters are rated against a negative list of dishonest conduct.

This is the rule behind the rumour that "new cars can no longer be exported". New cars can still be exported. What closed is the route that registered brand-new cars in China and shipped them as used cars without the manufacturer's involvement. We explain that channel in our guide to [zero-mileage used cars from China](/news/zero-mileage-used-cars-china-export-rules-2026/).

## What changed for buyers

| Situation | Before 2026 | From 2026–2027 |
|---|---|---|
| New pure-electric passenger car | No export licence needed | Export licence required |
| Car registered 180 days or less, sold as used | Shipped freely as a used car | Needs the manufacturer's after-sales confirmation, or no licence |
| Exporter's overseas service network | Light documentation | Outlets must be documented with contracts, licences, photos and parts records |
| Price declaration on the licence | Basic checks | Signed compliance commitment on pricing |

## What to ask your supplier now

1. **Who holds the export licence for this car?** Ask for the company name. Check that it matches the company that invoices you and the bank account you pay.
2. **Is this a new car or a used car on paper?** If it was registered in China, ask for the registration date. If it is under 180 days, ask for the manufacturer's after-sales confirmation for your country.
3. **Where is the nearest authorised service outlet in my country?** Under the 2027 rules, a licensed exporter should be able to name it.
4. **Is this exact model a pure-electric car under licence management?** If it is a PHEV or EREV, ask how it is classified.
5. **Which documents ship with the car?** Ask for the commercial invoice, packing list, bill of lading, certificate of origin, export licence details and the warranty terms.

Our [seven-point exporter check](/news/how-to-verify-a-chinese-car-exporter-before-you-pay/) explains how to verify the answers before you pay a deposit.

## Why this is good news for importers

These rules raise the cost of grey-market shipping. They make the manufacturer responsible for after-sales support abroad. A car bought through a licensed, authorised channel is more likely to come with warranty support, spare parts and a service outlet you can actually reach. That matters more than a small price gap on the invoice.

EV Auto Pro holds dealer authorisation for Jetour. For any order, ask us for the export-licence and after-sales documents that apply to your model and destination, and we will show them before you pay.

**Official sources:** [MOFCOM notice on 2027 car and motorcycle export-licence filing (Chinese)](https://www.mofcom.gov.cn/zwgk/zcfb/art/2026/art_4a7a0cc4efc84ec493d7cc7bcc26a05d.html) · [2027 qualifying-company list, public comment notice (Chinese)](https://wms.mofcom.gov.cn/zcfb/wmgl/art/2026/art_9823a241bff442cea855b026dafbe04d.html) · [Pure-electric passenger car export licence announcement, reported by Yicai (Chinese)](https://www.yicai.com/news/102845989.html) · [Used-car export notice full text, reported by Yicai (Chinese)](https://www.yicai.com/news/102912721.html)

## Want to import Chinese new-energy vehicles? Contact us

Tell us the model, quantity and destination country. We will reply with a quote, the export documents for your route and the after-sales arrangement for your market.

**Talk to us:** WhatsApp [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%20want%20to%20import%20Chinese%20new-energy%20vehicles.%20Please%20send%20a%20quote.) or email [info@evautopro.com](mailto:info@evautopro.com), or [send an inquiry](/contact/).`,
    faqs: [
      { q: 'Will China ban new car exports from 2027?', a: 'No. MOFCOM has not announced any ban on exporting new cars from 2027. The 2027 measure is the annual export-licence review (notice Shang Ban Mao Han [2026] No. 404). It now requires licensed exporters to document overseas after-sales outlets and sign a pricing compliance commitment.' },
      { q: 'Do Chinese electric cars need an export licence?', a: 'Yes. Since 1 January 2026, passenger vehicles fitted only with electric drive motors (reference customs code 8703801090) are under export-licence management, under an announcement by MOFCOM, MIIT, Customs and SAMR dated 26 September 2025.' },
      { q: 'Can I still buy a nearly new used car from China?', a: 'Only with the right paperwork. A car registered 180 days or less before export needs an after-sales service confirmation sealed by its manufacturer, naming your country and a service outlet. Without it, no export licence is issued. Cars registered longer than 180 days can still be exported as used cars through licensed exporters.' },
      { q: 'Do these rules apply to trucks and buses?', a: 'The 2012 export-order notice and the annual licence review cover cars in general, including buses and trucks. Special vehicles such as ambulances and refrigerated trucks have extra requirements for modified-vehicle producers. The pure-electric licence rule applies to passenger cars.' },
      { q: 'How do I check that my supplier is allowed to export?', a: 'Ask which company holds the export licence for your car. Check that the same company invoices you and owns the bank account you pay. For a car under 180 days from registration, ask for the manufacturer after-sales confirmation for your country.' },
    ],
    related: ['zero-mileage-used-cars-china-export-rules-2026', 'how-to-verify-a-chinese-car-exporter-before-you-pay'],
  },

  'zero-mileage-used-cars-china-export-rules-2026': {
    slug: 'zero-mileage-used-cars-china-export-rules-2026',
    category: 'industry',
    categoryLabel: 'Industry & Policy',
    title: "Zero-Mileage 'Used' Cars from China: Why the Channel Is Closing and What to Buy Instead",
    seoTitle: 'Zero-Mileage Used Cars from China: 2026 Export Rules',
    excerpt: "Since 1 January 2026, a car registered in China for 180 days or less cannot be exported as a used car without its manufacturer's after-sales confirmation. Here is what the rule says, why China introduced it, and how importers should buy now.",
    hero: '/images/faq-quality.webp',
    date: '2026-12-13 10:30:00',
    readMin: 7,
    expertInsight: "Zero-mileage used cars were brand-new cars registered in China and exported as used. They were cheaper and quicker to get, but they usually had no factory warranty or service network in the buyer's country. Since 1 January 2026, any car registered 180 days or less needs a manufacturer-sealed after-sales confirmation naming the destination country, or it gets no export licence. For most importers, the better route now is a new car through an authorised, licensed channel, or a genuinely used car past 180 days with full papers.",
    body: `**Short answer:** Since 1 January 2026, a car registered in China for **180 days or less** gets no export licence as a used car unless its **manufacturer** provides a sealed after-sales service confirmation for the destination country. That rule largely ends the "zero-mileage used car" trade, in which brand-new cars were registered in China and shipped abroad as used. New cars can still be exported through licensed channels.

## What is a "zero-mileage used car"?

It is a car that has been registered in China but has barely been driven. In condition it is a new car; on paper it is a used one. China's Economic Daily describes these cars as registered vehicles with extremely low mileage whose condition is no different from new.

Exporters liked this route because it skipped the manufacturer's export channel. It could put popular models into markets the brand did not yet serve, often at a lower price and with a shorter wait. Chinese coverage of the policy names the motives behind it: clearing dealer stock and older model years, using the price advantages of the used-car export channel, and dealers registering cars early to hit sales targets.

The used-car export trade grew fast. According to the China Automobile Dealers Association (CADA), it started as a pilot in 2019. It shipped about 4,300 cars in 2020 and more than 436,000 in 2024, to over 160 countries and regions.

## What the 2026 rule says

On 11 November 2025, four ministries issued a joint notice to strengthen the management of used-car exports. They were the Ministry of Commerce (MOFCOM), the Ministry of Industry and Information Technology (MIIT), the Ministry of Public Security and the General Administration of Customs. The key points:

- **180-day rule.** From 1 January 2026, for any car whose registration date is 180 days or less before the export application, the exporter must submit an **after-sales service confirmation** issued by the vehicle's manufacturer. It must state the export country, the vehicle details and the service outlet, and carry the manufacturer's official seal. **No confirmation, no export licence.**
- **Only the manufacturer can issue it.** CADA's reading of the notice is that the confirmation must come from the company listed in MIIT's vehicle-manufacturer catalogue. Other group brands, sales companies, related companies or modification shops cannot issue it.
- **Paperwork must match.** The brand, model, registration date and transfer-for-export date on the licence must match the vehicle registration certificate. Otherwise, no licence.
- **Exporters are rated.** Local commerce departments assess exporters against a negative list of dishonest conduct. It includes forged registration certificates or after-sales confirmations, failing warranty and after-sales duties, and repeated licence errors.
- **Transition.** Cars that had already completed transfer registration for export before the rule took effect may be shipped under the old contracts.

Its stated purpose is to stop new cars being exported in the name of used cars, keep competition orderly, and let used-car exports grow on a sound basis.

## Why the channel was a risk for importers

The low price of a zero-mileage car hid costs that usually showed up after delivery:

- **No local warranty.** The manufacturer had not sold the car into your market, so its overseas dealers had no obligation to honour the warranty.
- **No service network or parts plan.** Software updates, battery diagnostics and spare parts all depend on the brand supporting your country. For electric cars this matters even more.
- **Price pressure on your own business.** Cheap grey-market units compete with the authorised dealers who are building the brand in your market. The Economic Daily report notes that this damaged trust in Chinese brands abroad.
- **Registration surprises.** Your own country may treat the car as used, not new. That affects import eligibility and duty. Check with your customs broker before buying.

## What to buy instead

**Option 1: New cars through an authorised, licensed channel.** This is the default for most dealers and fleets. You get a new-car title, the manufacturer's warranty terms and, under the 2027 export-licence rules, a documented after-sales outlet. Ask your supplier to name that outlet for your country.

**Option 2: Genuinely used cars past 180 days, with full papers.** Used-car exports continue. A car registered more than 180 days before export does not need the manufacturer's confirmation. It still needs a licensed exporter and matching registration documents.

**Option 3: A recently registered car with the manufacturer's confirmation.** This is possible, but only if the manufacturer agrees to support the car in your country. In practice, that is close to buying through the authorised channel anyway.

## Five questions to ask before you pay

1. What is the car's registration date in China, if any? Can I see the registration certificate?
2. If it is 180 days or less: where is the manufacturer's sealed after-sales confirmation naming my country?
3. Which company holds the export licence? Is it the same company that invoices me?
4. Which service outlet in my country will handle warranty and parts?
5. Will my country register this car as new or as used?

Our [seven-point exporter check](/news/how-to-verify-a-chinese-car-exporter-before-you-pay/) covers how to verify the answers. For the wider rule changes, including export licences for pure-electric cars and the 2027 export-licence review, read [China's car export rules for 2026–2027](/news/china-car-export-rules-2026-2027-importers-guide/).

## How EV Auto Pro supplies

We supply new Chinese vehicles for export. We hold dealer authorisation for Jetour. For every order we share the export and after-sales documents for your model and destination before payment, so you can check them yourself.

**Sources:** [Used-car export notice full text, reported by Yicai (Chinese)](https://www.yicai.com/news/102912721.html) · [CADA policy interpretation (Chinese)](https://www.cada.cn/Trends/info_92_10384.html) · [Economic Daily via People's Daily Online (Chinese)](http://finance.people.com.cn/n1/2025/1204/c1004-40617170.html)

## Want to import Chinese new-energy vehicles? Contact us

Send us the model, quantity and destination. We will quote new vehicles through the proper export channel and confirm the after-sales arrangement for your market.

**Talk to us:** WhatsApp [+86 159 6446 7914](https://wa.me/8615964467914?text=Hi%2C%20I%20want%20to%20import%20new%20Chinese%20new-energy%20vehicles.%20Please%20send%20a%20quote.) or email [info@evautopro.com](mailto:info@evautopro.com), or [send an inquiry](/contact/).`,
    faqs: [
      { q: 'What is a zero-mileage used car from China?', a: 'A car that was registered in China but barely driven, so it is new in condition but used on paper. Exporters shipped these as used cars, often without the manufacturer supporting the car in the destination market.' },
      { q: 'Are zero-mileage used car exports from China banned?', a: 'Not banned outright, but tightly restricted. Since 1 January 2026, a car registered 180 days or less before export needs an after-sales service confirmation sealed by its manufacturer, naming the export country and a service outlet. Without it, no export licence is issued.' },
      { q: 'Who issues the after-sales service confirmation?', a: 'The vehicle manufacturer listed in MIIT\'s vehicle-manufacturer catalogue. According to CADA\'s interpretation, other group brands, sales companies, related companies or modification shops cannot issue it.' },
      { q: 'Can I still import used cars from China?', a: 'Yes. Cars registered more than 180 days before export can still be exported as used cars by licensed exporters, with registration details that match the export licence. Check your own country\'s rules on used-vehicle imports first.' },
      { q: 'What should I buy instead of zero-mileage cars?', a: 'For most dealers and fleets: new cars through an authorised, licensed export channel. You get warranty terms and a documented service outlet in your country, which matter more than a small price difference.' },
    ],
    related: ['china-car-export-rules-2026-2027-importers-guide', 'how-to-verify-a-chinese-car-exporter-before-you-pay'],
  },

};

export const newsSlugs = Object.keys(news);
