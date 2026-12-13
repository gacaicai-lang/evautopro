// Card image resolution for car slugs.
//
// Collection and market pages used to carry a hand-maintained `realImageSlugs` list and fell back
// to `/images/car-{slug}.svg` for anything absent. That list went stale: eight models had real
// photos on disk but the pages still pointed at SVGs that were never drawn, so the cards 404'd.
// Resolving against the filesystem at build time means the list can never drift again.
import fs from 'node:fs';
import path from 'node:path';

const readDir = (dir: string): string[] => {
  try {
    return fs.readdirSync(dir);
  } catch {
    return [];
  }
};

const vehicleFiles = new Set(readDir(path.join(process.cwd(), 'public', 'images', 'vehicles')));
const imageFiles = new Set(readDir(path.join(process.cwd(), 'public', 'images')));

// Photo sets are named evautopro-{slug}-01.webp or evautopro-{slug}-{category}-{NN}.webp.
// The category allowlist stops a shorter slug from claiming a longer one's photos —
// without it, jetour-x70 would match evautopro-jetour-x70-plus-01.webp.
const CATEGORIES = ['appearance', 'console', 'space', 'interior', 'exterior', 'other'];

const photoFor = (slug: string): string | null => {
  const exact = `evautopro-${slug}-01.webp`;
  if (vehicleFiles.has(exact)) return `/images/vehicles/${exact}`;

  const candidates = [...vehicleFiles]
    .filter((f) => {
      if (!f.startsWith(`evautopro-${slug}-`) || !f.endsWith('.webp')) return false;
      const rest = f.slice(`evautopro-${slug}-`.length, -'.webp'.length);
      return /^\d{2}$/.test(rest) || CATEGORIES.some((c) => new RegExp(`^${c}-\\d{2}$`).test(rest));
    })
    .sort();
  return candidates.length ? `/images/vehicles/${candidates[0]}` : null;
};

// Returns null when nothing exists, so callers render a neutral block instead of a broken image.
export const carCardImage = (slug: string, brandSlug?: string): string | null => {
  const photo = photoFor(slug);
  if (photo) return photo;
  if (imageFiles.has(`car-${slug}.svg`)) return `/images/car-${slug}.svg`;
  if (brandSlug && imageFiles.has(`brand-${brandSlug}.svg`)) return `/images/brand-${brandSlug}.svg`;
  return null;
};
