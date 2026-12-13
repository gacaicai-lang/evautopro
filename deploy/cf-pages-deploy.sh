#!/usr/bin/env bash
# EV Auto Pro · Cloudflare Pages 安全部署脚本
#
# 默认只做本地构建，不会修改 Cloudflare：
#   ./deploy/cf-pages-deploy.sh
#
# 创建独立预览部署（需要明确确认）：
#   CF_API_TOKEN=... CONFIRM_PREVIEW=YES ./deploy/cf-pages-deploy.sh preview
#
# 更新生产部署（需要明确确认）：
#   CF_API_TOKEN=... CONFIRM_PRODUCTION=YES ./deploy/cf-pages-deploy.sh production

set -euo pipefail

PROJECT="evautopro"
DOMAIN="evautopro.com"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SITE_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
MODE="${1:-build}"

case "$MODE" in
  build|preview|production) ;;
  *)
    echo "Usage: $0 [build|preview|production]" >&2
    exit 2
    ;;
esac

echo "==> Building $DOMAIN from $SITE_DIR"
cd "$SITE_DIR"
ASTRO_TELEMETRY_DISABLED=1 npm run build

if [[ "$MODE" == "build" ]]; then
  echo ""
  echo "✅ Local build complete: $SITE_DIR/dist"
  echo "No Cloudflare resources were changed."
  exit 0
fi

: "${CF_API_TOKEN:?Set CF_API_TOKEN for Cloudflare deployment}"

if [[ "$MODE" == "preview" && "${CONFIRM_PREVIEW:-}" != "YES" ]]; then
  echo "Preview deployment blocked. Set CONFIRM_PREVIEW=YES after reviewing the build." >&2
  exit 3
fi

if [[ "$MODE" == "production" && "${CONFIRM_PRODUCTION:-}" != "YES" ]]; then
  echo "Production deployment blocked. Set CONFIRM_PRODUCTION=YES only after backup, preview, tests and approval." >&2
  exit 4
fi

echo "==> Verifying Cloudflare token"
VERIFY_RESPONSE="$(curl -fsS \
  -H "Authorization: Bearer $CF_API_TOKEN" \
  "https://api.cloudflare.com/client/v4/user/tokens/verify")"
node -e 'const d=JSON.parse(process.argv[1]); if (!d.success || d.result?.status !== "active") process.exit(1)' "$VERIFY_RESPONSE"

if [[ -z "${CF_ACCOUNT_ID:-}" ]]; then
  echo "==> Resolving Cloudflare account"
  ACCOUNTS_RESPONSE="$(curl -fsS \
    -H "Authorization: Bearer $CF_API_TOKEN" \
    "https://api.cloudflare.com/client/v4/accounts")"
  CF_ACCOUNT_ID="$(node -e 'const d=JSON.parse(process.argv[1]); if (!d.success || d.result.length !== 1) process.exit(1); process.stdout.write(d.result[0].id)' "$ACCOUNTS_RESPONSE")"
fi

echo "==> Confirming existing Pages project"
curl -fsS \
  -H "Authorization: Bearer $CF_API_TOKEN" \
  "https://api.cloudflare.com/client/v4/accounts/$CF_ACCOUNT_ID/pages/projects/$PROJECT" \
  >/dev/null

run_wrangler() {
  if command -v wrangler >/dev/null 2>&1; then
    wrangler "$@"
  elif [[ -x "$SITE_DIR/node_modules/.bin/wrangler" ]]; then
    "$SITE_DIR/node_modules/.bin/wrangler" "$@"
  else
    npx --yes wrangler@latest "$@"
  fi
}

export CLOUDFLARE_API_TOKEN="$CF_API_TOKEN"
export CLOUDFLARE_ACCOUNT_ID="$CF_ACCOUNT_ID"

if [[ "$MODE" == "preview" ]]; then
  PREVIEW_BRANCH="safety-preview-$(date -u +%Y%m%d-%H%M%S)"
  echo "==> Deploying isolated preview branch: $PREVIEW_BRANCH"
  run_wrangler pages deploy "$SITE_DIR/dist" \
    --project-name "$PROJECT" \
    --branch "$PREVIEW_BRANCH"
  echo "✅ Preview deployed. Production and custom-domain bindings were not changed."
  exit 0
fi

echo "==> Deploying reviewed build to production branch"
run_wrangler pages deploy "$SITE_DIR/dist" \
  --project-name "$PROJECT" \
  --branch main

echo "==> IndexNow: notifying Bing/Yandex of new or changed URLs (non-fatal)"
node "$SITE_DIR/scripts/indexnow-ping.mjs" || echo "IndexNow ping failed; rerun: npm run indexnow"

echo "✅ Production deployment submitted for $DOMAIN"
echo "Verify the custom domain, inquiry endpoint and rollback deployment before closing the change."
