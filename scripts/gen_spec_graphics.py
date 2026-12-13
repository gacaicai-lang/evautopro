#!/usr/bin/env python3
"""Generate one spec graphic per model from our own researched data.

Photography is blocked on licensing grounds (see ev-research-data/image-tasks/BRIEF.md), so the
visual asset on a specification page is a rendering of the specification itself. Every value comes
from src/data/sourced-models.json; a null renders as an em-dash rather than a guess.

Theme-aware: the SVG paints its own background and uses a media query for dark mode, because it is
embedded with <img> and cannot inherit the page's tokens.
"""
import json, os, sys, html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'public/images/vehicles')
DATA = os.path.join(ROOT, 'src/data/sourced-models.json')
DASH = '—'

def esc(v):
    return html.escape(str(v), quote=True)

def val(v, unit=''):
    return f'{v}{unit}' if v not in (None, '', 0) else DASH

def build(m):
    name = m.get('model') or m['slug']
    brand = m.get('brand') or m['brand_slug']
    full = name if name.lower().startswith(brand.lower()) else f'{brand} {name}'
    dim = m.get('dimensions_mm') or {}
    pts = [p for p in (m.get('powertrains') or [])][:4]

    rows = []
    for p in pts:
        rng = DASH
        if p.get('range_km'):
            rng = f"{p['range_km']} km"
            if p.get('range_standard'):
                rng += f" {p['range_standard']}"
        elif p.get('electric_range_km'):
            rng = f"{p['electric_range_km']} km elec"
            if p.get('range_standard'):
                rng += f" {p['range_standard']}"
        rows.append((
            (p.get('label') or p.get('type') or DASH)[:42],
            val(p.get('power_kw'), ' kW'),
            val(p.get('torque_nm'), ' Nm'),
            val(p.get('battery_kwh'), ' kWh'),
            rng,
        ))

    H = 190 + max(len(rows), 1) * 34
    y0 = 150
    hdr = ['Powertrain', 'Power', 'Torque', 'Battery', 'Range']
    cols = [40, 330, 430, 540, 650]

    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 {H}" role="img" '
        f'aria-label="{esc(full)} specifications">',
        '<style>'
        ':root{color-scheme:light dark}'
        '.bg{fill:#ffffff}.ttl{fill:#0f172a}.sub{fill:#64748b}.hd{fill:#94a3b8}'
        '.tx{fill:#1e293b}.ln{stroke:#e2e8f0}.ac{fill:#e11d48}'
        '@media (prefers-color-scheme:dark){'
        '.bg{fill:#0f172a}.ttl{fill:#f1f5f9}.sub{fill:#94a3b8}.hd{fill:#64748b}'
        '.tx{fill:#e2e8f0}.ln{stroke:#1e293b}}'
        'text{font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}'
        '</style>',
        f'<rect class="bg" width="800" height="{H}" rx="14"/>',
        f'<rect class="ac" x="40" y="36" width="46" height="4" rx="2"/>',
        f'<text class="ttl" x="40" y="78" font-size="30" font-weight="700">{esc(full)}</text>',
        f'<text class="sub" x="40" y="104" font-size="15">'
        f'{esc(m.get("body") or DASH)}'
        f'{" &#183; " + str(m["seats"]) + " seats" if m.get("seats") else ""}'
        f'{" &#183; " + esc(m["years"]) if m.get("years") else ""}</text>',
    ]

    d = dim
    dims_txt = (f'{val(d.get("length"))} &#215; {val(d.get("width"))} &#215; {val(d.get("height"))} mm'
                f'  &#183;  wheelbase {val(d.get("wheelbase"))} mm')
    parts.append(f'<text class="sub" x="40" y="126" font-size="13">{dims_txt}</text>')

    for x, h in zip(cols, hdr):
        parts.append(f'<text class="hd" x="{x}" y="{y0}" font-size="11" '
                     f'font-weight="600" letter-spacing="0.6">{h.upper()}</text>')
    parts.append(f'<line class="ln" x1="40" y1="{y0+10}" x2="760" y2="{y0+10}" stroke-width="1"/>')

    y = y0 + 34
    for r in (rows or [(DASH,)*5]):
        for x, cell in zip(cols, r):
            weight = '600' if x == 40 else '400'
            parts.append(f'<text class="tx" x="{x}" y="{y}" font-size="13" '
                         f'font-weight="{weight}">{esc(cell)}</text>')
        parts.append(f'<line class="ln" x1="40" y1="{y+11}" x2="760" y2="{y+11}" stroke-width="1"/>')
        y += 34

    parts.append(f'<text class="sub" x="40" y="{H-18}" font-size="11">'
                 f'evautopro.com &#183; figures as researched; blanks are unconfirmed, not zero</text>')
    parts.append('</svg>')
    return '\n'.join(parts)

def main():
    models = [m for m in json.load(open(DATA)) if m.get('has_specs')]
    only = set(sys.argv[1:]) or None
    n = 0
    for m in models:
        if only and m['brand_slug'] not in only:
            continue
        path = os.path.join(OUT, f"evautopro-{m['slug']}-spec.svg")
        with open(path, 'w', encoding='utf-8') as f:
            f.write(build(m))
        n += 1
    print(f'wrote {n} spec graphics -> public/images/vehicles/')

if __name__ == '__main__':
    main()
