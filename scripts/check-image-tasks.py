#!/usr/bin/env python3
"""Verify the vehicle-image task board against the files on disk.

The point is that it does NOT trust the manifest's status field. A partner agent can mark a task
done; only the file proves it. Reports progress, discrepancies (claimed done but absent/invalid),
and unclaimed work by priority.
"""
import json, os, struct, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MANIFEST = os.path.join(ROOT, 'ev-research-data/image-tasks/manifest.json')
IMG_DIR = os.path.join(ROOT, 'public/images/vehicles')

def webp_size(path):
    """Return (w, h) for a WebP file, or None if it is not a readable WebP."""
    try:
        with open(path, 'rb') as f:
            head = f.read(30)
        if head[:4] != b'RIFF' or head[8:12] != b'WEBP':
            return None
        fmt = head[12:16]
        if fmt == b'VP8X':
            w = struct.unpack('<I', head[24:27] + b'\0')[0] + 1
            h = struct.unpack('<I', head[27:30] + b'\0')[0] + 1
            return w, h
        if fmt == b'VP8L':
            b = struct.unpack('<I', head[21:25])[0]
            return (b & 0x3FFF) + 1, ((b >> 14) & 0x3FFF) + 1
        if fmt == b'VP8 ':
            return struct.unpack('<HH', head[26:30])[0] & 0x3FFF, struct.unpack('<HH', head[26:30])[1] & 0x3FFF
    except Exception:
        return None
    return None

def main():
    m = json.load(open(MANIFEST))
    tasks = m['tasks']
    counts = {'done': 0, 'in_progress': 0, 'todo': 0, 'blocked': 0}
    discrepancies, verified, by_owner = [], 0, {}

    for t in tasks:
        for f in t['needed']:
            counts[f['status']] = counts.get(f['status'], 0) + 1
            path = os.path.join(IMG_DIR, f['filename'])
            if f['filename'].endswith('.svg'):
                # Original graphics: validate it parses and carries no raster payload, rather
                # than checking WebP dimensions that do not apply.
                if f['status'] == 'done':
                    if not os.path.exists(path):
                        discrepancies.append(f"{t['id']} {f['kind']}: marked done, file missing")
                    else:
                        s = open(path, encoding='utf-8', errors='ignore').read()
                        if '<svg' not in s or '</svg>' not in s:
                            discrepancies.append(f"{t['id']} {f['kind']}: not a well-formed SVG")
                        elif 'data:image' in s or '<image' in s:
                            discrepancies.append(f"{t['id']} {f['kind']}: embeds raster imagery")
                        elif os.path.getsize(path) > 40 * 1024:
                            discrepancies.append(f"{t['id']} {f['kind']}: SVG over 40 KB")
                        else:
                            verified += 1
                            by_owner[t.get('owner') or 'unclaimed'] = by_owner.get(t.get('owner') or 'unclaimed', 0) + 1
                continue
            exists = os.path.exists(path)
            if f['status'] == 'done':
                if not exists:
                    discrepancies.append(f"{t['id']} {f['kind']}: marked done, file missing ({f['filename']})")
                    continue
                dims = webp_size(path)
                kb = os.path.getsize(path) / 1024
                if dims is None:
                    discrepancies.append(f"{t['id']} {f['kind']}: not a readable WebP")
                elif max(dims) < 800:
                    discrepancies.append(f"{t['id']} {f['kind']}: too small {dims[0]}x{dims[1]}")
                elif kb > 400:
                    discrepancies.append(f"{t['id']} {f['kind']}: {kb:.0f} KB exceeds budget")
                else:
                    verified += 1
                    by_owner[t.get('owner') or 'unclaimed'] = by_owner.get(t.get('owner') or 'unclaimed', 0) + 1
            elif exists and f['status'] == 'todo':
                discrepancies.append(f"{t['id']} {f['kind']}: file exists but still marked todo")

    total = sum(counts.values())
    print(f"image task board — {len(tasks)} models, {total} files")
    print(f"  verified on disk : {verified}")
    for k in ('done', 'in_progress', 'todo', 'blocked'):
        print(f"  {k:16} : {counts.get(k, 0)}")
    if by_owner:
        print("  verified by owner:", ', '.join(f'{k}={v}' for k, v in sorted(by_owner.items())))

    print("\nremaining by priority:")
    for p in ('P0', 'P1', 'P2'):
        rem = [t for t in tasks if t['priority'] == p
               and any(f['status'] in ('todo', 'in_progress') for f in t['needed'])]
        owners = {t.get('owner') or 'unclaimed' for t in rem}
        print(f"  {p}: {len(rem)} models outstanding  (owners: {', '.join(sorted(owners))})")

    blocked = [t for t in tasks if any(f['status'] == 'blocked' for f in t['needed'])]
    if blocked:
        print(f"\nblocked ({len(blocked)}):")
        for t in blocked[:10]:
            print(f"  {t['id']}: {t.get('licence_note') or '(no reason given)'}")

    if discrepancies:
        print(f"\nDISCREPANCIES ({len(discrepancies)}) — status claims not backed by the file:")
        for d in discrepancies[:20]:
            print('  -', d)
        return 1
    print("\nno discrepancies: every 'done' is backed by a valid file")
    return 0

if __name__ == '__main__':
    sys.exit(main())
