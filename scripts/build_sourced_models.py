#!/usr/bin/env python3
"""Merge the sourced-model list with researched specs into one site data file.

Inputs
  ev-research-data/model-list.json          — every sourced model (brand, name, slug, body, fuel, note)
  ev-research-data/model-specs/{brand}.json — researched specs, optional per brand (see SCHEMA.md)

Output
  src/data/sourced-models.json — array consumed by src/pages/brands/[brand]/[model].astro

A model with no researched specs still gets a page: it falls back to the one-line
note from the brand page. Nothing is invented here — missing values stay null.
"""
import json, os, collections

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIST = os.path.join(ROOT, 'ev-research-data/model-list.json')
SPECS = os.path.join(ROOT, 'ev-research-data/model-specs')
OUT = os.path.join(ROOT, 'src/data/sourced-models.json')

SPEC_KEYS = ('model_cn', 'years', 'generation_note', 'seats', 'doors', 'powertrains',
             'dimensions_mm', 'curb_weight_kg', 'cargo_l', 'trims', 'highlights',
             'equipment', 'positioning', 'best_markets', 'export_notes', 'rivals',
             'faqs', 'confidence', 'sources')

def load_specs():
    specs = {}
    if not os.path.isdir(SPECS):
        return specs
    for fn in sorted(os.listdir(SPECS)):
        if not fn.endswith('.json') or fn.startswith('_'):
            continue
        try:
            rows = json.load(open(os.path.join(SPECS, fn)))
        except Exception as e:
            print(f'  ! skipped {fn}: {e}')
            continue
        if not isinstance(rows, list):
            print(f'  ! skipped {fn}: not a list')
            continue
        for r in rows:
            if isinstance(r, dict) and r.get('brand_slug') and r.get('slug'):
                specs[(r['brand_slug'], r['slug'])] = r
    return specs

def main():
    base = json.load(open(LIST))
    specs = load_specs()

    # Authorized brands (Changan, Deepal, Geely, VW, Qiyuan, Li Auto...) are not in
    # model-list.json because that file is derived from the sourced-brand pages.
    # Any researched spec without a matching list entry is folded in here so those
    # brands get detail pages too. The spec file must carry brand/brand_cn/body/fuel.
    listed = {(m['brand_slug'], m['slug']) for m in base}
    for key, spec in specs.items():
        if key in listed:
            continue
        base.append({
            'brand_slug': spec['brand_slug'],
            'brand': spec.get('brand') or spec['brand_slug'].replace('-', ' ').title(),
            'brand_cn': spec.get('brand_cn', ''),
            'slug': spec['slug'],
            'model': spec.get('model') or spec['slug'],
            'body': spec.get('body', ''),
            'fuel': spec.get('fuel') or (spec.get('powertrains') or [{}])[0].get('type') or '',
            'note': spec.get('positioning', '').split('\n\n')[0][:200],
            'export_status': spec.get('official_export_status', 'official'),
        })

    out, with_specs = [], 0
    for m in base:
        key = (m['brand_slug'], m['slug'])
        s = specs.get(key, {})
        if s:
            with_specs += 1
        rec = {
            'brand_slug': m['brand_slug'], 'brand': m['brand'], 'brand_cn': m['brand_cn'],
            'slug': m['slug'], 'model': s.get('model') or m['model'],
            # the name as printed on the brand page — the join key between the two data sets
            'list_name': m['model'],
            'body': m['body'], 'fuel': m['fuel'], 'note': m['note'],
            'export_status': m['export_status'],
            'has_specs': bool(s),
        }
        for k in SPEC_KEYS:
            rec[k] = s.get(k)
        out.append(rec)
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    json.dump(out, open(OUT, 'w'), ensure_ascii=False, indent=1)
    by_brand = collections.Counter(r['brand_slug'] for r in out if r['has_specs'])
    print(f'wrote {len(out)} models -> src/data/sourced-models.json ({with_specs} with researched specs)')
    missing = sorted({r['brand_slug'] for r in out} - set(by_brand))
    if missing:
        print('brands still awaiting specs:', ', '.join(missing))

if __name__ == '__main__':
    main()
