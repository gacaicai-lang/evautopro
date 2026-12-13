# Sourced-model spec schema (2026-09-03)

One JSON file per brand: `ev-research-data/model-specs/{brand_slug}.json` = array of model objects,
same order as the batch file. `brand_slug` and `slug` copied verbatim from `_batchN.json`.
Never invent numbers — unknown = null. Figures are China-market manufacturer specs unless noted.

{
  "brand_slug": "aion", "slug": "y", "model": "Aion Y / Y Plus", "model_cn": "埃安Y",
  "years": "2021–present", "generation_note": null,
  "body": "Compact SUV", "seats": 5, "doors": 5,
  "powertrains": [
    { "type": "BEV|PHEV|EREV|HEV|ICE", "label": "e.g. 60 kWh LFP / 1.5T petrol",
      "power_kw": 100, "power_ps": 136, "torque_nm": 225, "battery_kwh": 60.0,
      "range_km": 510, "range_standard": "CLTC|WLTP|NEDC|EPA", "electric_range_km": null,
      "accel_0_100_s": null, "top_speed_kmh": 150, "drive": "FWD|RWD|AWD|4WD", "transmission": "single-speed" }
  ],
  "dimensions_mm": { "length": 4535, "width": 1870, "height": 1650, "wheelbase": 2750 },
  "curb_weight_kg": null, "cargo_l": null,
  "trims": [ "trim name — key spec" ],
  "highlights": [ { "title": "…", "desc": "…" } ],           // 3-4, factual, importer-relevant
  "equipment": { "exterior": [], "interior": [], "safety": [] },  // only documented items
  "positioning": "2 paragraphs, 120-180 words, plain and factual",
  "best_markets": [ { "market": "…", "reason": "…" } ],     // 2-4, documented exports or climate/road fit
  "export_notes": "LHD/RHD, official export status of this model, GB/T charging, anything an importer must know",
  "rivals": [ "…" ],
  "faqs": [ { "q": "…", "a": "…" } ],                        // 3, model-specific, 40-120 words, no pricing
  "confidence": "high|medium|low",
  "sources": [ "url", "url" ]
}
