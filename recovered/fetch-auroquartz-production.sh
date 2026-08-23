#!/usr/bin/env bash
set -euo pipefail

snapshot_root="/Users/cai/Documents/ChatGPT/建站自动化/recovered/auroquartz-production-2026-08-23"
site_origin="https://auroquartz.com"

routes=(
  "/"
  "/products"
  "/products/calacatta-quartz"
  "/products/carrara-quartz"
  "/products/pure-color-quartz"
  "/products/concrete-quartz"
  "/products/sparkling-quartz"
  "/products/veined-quartz"
  "/applications"
  "/applications/kitchen-countertops"
  "/applications/bathroom-vanities"
  "/applications/wall-cladding"
  "/applications/commercial-projects"
  "/quality"
  "/projects"
  "/case-studies"
  "/about"
  "/contact"
)

mkdir -p "$snapshot_root/pages"

for route in "${routes[@]}"; do
  if [[ "$route" == "/" ]]; then
    destination="$snapshot_root/pages/index.html"
  else
    destination="$snapshot_root/pages${route}/index.html"
  fi

  [[ -f "$destination" ]] && continue
  mkdir -p "$(dirname "$destination")"
  curl --fail --silent --show-error --location --retry 3 --retry-delay 1 --max-time 120 \
    "$site_origin$route" \
    --output "$destination.part"
  mv "$destination.part" "$destination"
done

while IFS= read -r asset_path; do
  [[ "$asset_path" == /images/* || "$asset_path" == /_astro/* ]] || continue
  [[ "$asset_path" != *".."* ]] || {
    printf 'Rejected unsafe asset path: %s\n' "$asset_path" >&2
    exit 1
  }

  destination="$snapshot_root$asset_path"
  [[ -f "$destination" ]] && continue
  mkdir -p "$(dirname "$destination")"
  curl --fail --silent --show-error --location --retry 3 --retry-delay 1 --max-time 120 \
    "$site_origin$asset_path" \
    --output "$destination.part"
  mv "$destination.part" "$destination"
done < <(
  rg --only-matching --no-filename '/(images|_astro)/[A-Za-z0-9._/-]+' \
    "$snapshot_root/pages" | sort -u
)
