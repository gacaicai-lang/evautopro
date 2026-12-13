import json, re
import sys
BR = json.load(open(sys.argv[1] if len(sys.argv) > 1 else 'ev-research-data/new-brand-facts-round3.json'))
def E(s): return str(s).replace("\\","\\\\").replace("'","\\'")

def clip(s, n):
    """Trim to <= n chars WITHOUT cutting mid-sentence.

    The original version used a bare slice, which shipped dangling fragments
    like 'both do' and 'sold down its stake by 20' onto the live brand pages.
    Cut back to the last sentence end instead; if there is none, cut at the
    last word boundary and mark the elision.
    """
    s = str(s).strip()
    if len(s) <= n:
        return s
    head = s[:n]
    cut = max(head.rfind('. '), head.rfind('? '), head.rfind('! '))
    if cut > n * 0.5:
        return head[:cut + 1].strip()
    cut = head.rfind(' ')
    return (head[:cut].rstrip(' ,;:-') if cut > 0 else head).strip() + '...'


import json as _json, os as _os
sys.path.insert(0, _os.path.dirname(_os.path.abspath(__file__)))
import render_brand_pages

PAGES = 'ev-research-data/brand-pages-data.json'
pages = _json.load(open(PAGES)) if _os.path.exists(PAGES) else {}

def U(s): return str(s)  # page data is stored raw; the renderer JSON-encodes it

for b in BR:
    slug=b['slug']; name=b['brand_en'].split(' (')[0]
    parallel = b.get('official_export_status') == 'parallel-only'
    ym = re.search(r"(19|20)\d{2}", b['founded'])
    founded_yr = ym.group(0) if ym else 'Est.'
    stats=[{'num': founded_yr, 'label': 'Brand Founded', 'sub': b['hq'].split(',')[0]},
           {'num': b.get('focus_tag', 'NEV'), 'label': 'Core Focus', 'sub': b['badges'][1]}]
    if parallel:
        stats.append({'num': 'Parallel', 'label': 'Export Channel', 'sub': 'Not factory-official'})
    else:
        stats.append({'num': 'Export', 'label': 'Real Footprint', 'sub': b['markets'][0]['name'] + ' +'})
    stats.append({'num': f"{len(b['models'])}+", 'label': 'Models Sourceable', 'sub': 'On request'})
    story_bits = [b['positioning'], clip(b['export_markets'], 700)]
    if parallel: story_bits.append(b['official_export_note'])
    story_bits.append("EV Auto Pro sources " + name + " from China for export. For dealers and fleet buyers we handle procurement with factory-traceable invoicing, export and destination-market documentation (EAC / GCC / INMETRO), and shipping. Ask us for current availability and a landed-cost quote for your market.")
    models=[{'name': m['name'], 'body': m['body'], 'fuel': m['fuel'], 'note': m['note'], 'image': m.get('image',''), 'imageType': m.get('imageType','')} for m in b['models']]
    adv=[{'icon': a['icon'], 'title': a['title'], 'desc': a['desc']} for a in b['adv']]
    markets=[{'code': m['code'], 'name': m['name'], 'stat': m['stat']} for m in b['markets']]
    if parallel:
        faq1 = (f"Yes — with an honest caveat. {name} currently sells through official channels in China only, so export units move through China's parallel-export channel. "
                f"We source the units, handle export and destination-market documentation and shipping, and are upfront about warranty and after-sales implications before you commit. "
                f"Tell us the model, destination country and quantity and we'll confirm feasibility and send a real quote.")
    else:
        faq1 = (f"Yes. We source {name} from China for export to dealers and fleet buyers. Tell us the model, destination country and quantity, "
                f"and we'll confirm current availability and send a real FOB/CIF quote with the duty and certification picture for your market.")
    faqs=[
      {'q': f"Can EV Auto Pro supply {name} for export?", 'a': faq1},
      {'q': f"How much does {name} cost in USD for export?", 'a': f"We quote {name} per confirmed model and configuration rather than publishing a fixed price we cannot hold. Send us the model, country and quantity and we'll come back with a real FOB/CIF number plus the duty and certification picture for your market."},
      {'q': f"Who owns {name}?", 'a': clip(b['ownership'], 420)},
      {'q': f"Which markets is {name} available in?", 'a': (clip(b['export_markets'], 260) + ' ' + clip(b['official_export_note'], 320)) if b.get('official_export_status') != 'official' else clip(b['export_markets'], 380)},
    ]
    pages[slug] = {
        'brand': {'name': name, 'cn': b['brand_cn'], 'slug': slug, 'tagline': b['tagline'], 'hero_image': '/images/faq-sourcing.webp'},
        'heroBadges': list(b['badges']),
        'stats': stats,
        'brandStory': "\n\n".join(story_bits),
        'models': models, 'advantages': adv, 'markets': markets, 'brandFaqs': faqs,
        'official_export_status': b.get('official_export_status', 'official'),
    }
    print(f"page data {slug} ({b.get('official_export_status','?')}, {len(models)} models, {len(markets)} markets)")

_json.dump(pages, open(PAGES, 'w'), ensure_ascii=False, indent=2)
render_brand_pages.render_all({b['slug'] for b in BR})
