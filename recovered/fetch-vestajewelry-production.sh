#!/usr/bin/env bash
set -euo pipefail

snapshot_root="/Users/cai/Documents/ChatGPT/建站自动化/recovered/vestajewelry-production-2026-08-23"
site_origin="https://vestajewelry.com"

seed_routes=(
  "/"
  "/about"
  "/blog"
  "/capabilities"
  "/capabilities/design-cad"
  "/capabilities/factory-tour"
  "/capabilities/production"
  "/capabilities/quality-control"
  "/capabilities/sustainability"
  "/contact"
  "/diamonds"
  "/diamonds/lab-gemstones"
  "/diamonds/loose-lab-grown-diamonds"
  "/diamonds/natural-diamonds"
  "/download-catalog"
  "/faq"
  "/jewelry"
  "/jewelry/bracelets"
  "/jewelry/earrings"
  "/jewelry/engagement-rings"
  "/jewelry/eternity-anniversary"
  "/jewelry/fashion-rings"
  "/jewelry/jewelry-sets"
  "/jewelry/mens-jewelry"
  "/jewelry/necklaces"
  "/jewelry/pendants"
  "/jewelry/wedding-bands"
  "/learn"
  "/learn/lab-grown-vs-natural"
  "/learn/the-4cs"
  "/learn/verify-certificates"
  "/privacy"
  "/request-quote"
  "/rings"
  "/services"
  "/services/development-process"
  "/services/match-a-style"
  "/services/oem-odm"
  "/services/private-label"
  "/services/sampling"
  "/shipping-payment"
  "/size-guide"
  "/terms"
)

fetch_route() {
  local route="$1"
  local destination

  [[ "$route" == /* ]] || return 0
  [[ "$route" != *".."* ]] || return 0
  [[ "$route" != /_astro/* ]] || return 0
  [[ "$route" != /images/* ]] || return 0
  [[ "$route" != /cdn-cgi/* ]] || return 0
  [[ "$route" != /api/* ]] || return 0

  route="${route%%\?*}"
  route="${route%%\#*}"
  [[ -n "$route" ]] || route="/"

  if [[ "$route" == "/" ]]; then
    destination="$snapshot_root/pages/index.html"
  else
    destination="$snapshot_root/pages${route}/index.html"
  fi

  [[ -f "$destination" ]] && return 0
  mkdir -p "$(dirname "$destination")"
  curl --http1.1 --fail --silent --show-error --location --retry 3 --retry-delay 1 --max-time 120 \
    "$site_origin$route" \
    --output "$destination.part"
  mv "$destination.part" "$destination"
}

mkdir -p "$snapshot_root/pages"

for route in "${seed_routes[@]}"; do
  fetch_route "$route"
done

for _pass in 1 2 3; do
  while IFS= read -r route; do
    fetch_route "$route"
  done < <(
    rg --only-matching --no-filename 'href="/[A-Za-z0-9._/?#&=-]*"' \
      "$snapshot_root/pages" \
      | sed -E 's/^href="//; s/"$//; s/[?#].*$//' \
      | sort -u
  )
done

while IFS= read -r asset_path; do
  [[ "$asset_path" == /images/* || "$asset_path" == /_astro/* || "$asset_path" == /downloads/* ]] || continue
  [[ "$asset_path" != *".."* ]] || {
    printf 'Rejected unsafe asset path: %s\n' "$asset_path" >&2
    exit 1
  }

  destination="$snapshot_root$asset_path"
  [[ -f "$destination" ]] && continue
  mkdir -p "$(dirname "$destination")"
  curl --http1.1 --fail --silent --show-error --location --retry 3 --retry-delay 1 --max-time 120 \
    "$site_origin$asset_path" \
    --output "$destination.part"
  mv "$destination.part" "$destination"
done < <(
  rg --only-matching --no-filename '/(images|_astro|downloads)/[A-Za-z0-9._/-]+' \
    "$snapshot_root/pages" | sort -u
)
