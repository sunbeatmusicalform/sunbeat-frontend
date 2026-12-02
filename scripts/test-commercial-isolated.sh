#!/usr/bin/env bash
set -euo pipefail
project_dir="$(mktemp -d)"
trap 'test -z "${next_pid:-}" || kill "$next_pid" 2>/dev/null || true' EXIT
node scripts/prepare-commercial-vercel.mjs "$project_dir/site"
ln -s "$PWD/node_modules" "$project_dir/site/node_modules"
cd "$project_dir/site"
export NEXT_TELEMETRY_DISABLED=1
npm run build -- --webpack
export SUNBEAT_RHYTHM_FLOW_PREVIEW_ENABLED=1
export SUNBEAT_RHYTHM_FLOW_ENABLED=0 SUNBEAT_COMMERCIAL_LEADS_ENABLED=0
node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 4548 > "$project_dir/server.log" 2>&1 &
next_pid=$!
base=http://127.0.0.1:4548
for attempt in {1..30}; do
  if curl -fsS "$base/consulting?lang=pt" -o "$project_dir/consulting.html" 2>/dev/null; then break; fi
  sleep 1
done
grep -q 'Antes de automatizar' "$project_dir/consulting.html"
curl -fsS "$base/rhythm-and-flow?lang=en" -o "$project_dir/institutional.html"
grep -q 'Good ideas' "$project_dir/institutional.html"
curl -fsSI "$base/consulting" | grep -qi '^x-robots-tag: noindex, nofollow'
test "$(curl -s -o /dev/null -w '%{redirect_url}' "$base/login")" = "https://sunbeat.pro/login"
for route in /intake/qa-norte /portal/qa-sul /api/billing/checkout /api/cron/billing-reconcile /api/cron/storage-retention /auth/callback; do
  test "$(curl -s -o /dev/null -w '%{http_code}' "$base$route")" = 404
done
test "$(curl -s -o /dev/null -w '%{http_code}' "$base/api/commercial/leads" -H 'Content-Type: application/json' -d '{}')" = 503
node -e 'if ("crons" in require("./vercel.json")) process.exit(1)'
echo "Vitrine isolada: rotas institucionais OK; rotas operacionais e crons ausentes; captação desativada por padrão."
