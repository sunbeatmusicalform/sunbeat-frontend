#!/usr/bin/env bash
set -euo pipefail
export SUNBEAT_RHYTHM_FLOW_ENABLED=0 SUNBEAT_RHYTHM_FLOW_PREVIEW_ENABLED=0 SUNBEAT_COMMERCIAL_LEADS_ENABLED=0
node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 4538 > /tmp/sunbeat-frontend-ci.log 2>&1 &
pid=$!
trap 'kill "$pid" 2>/dev/null || true' EXIT
base=http://127.0.0.1:4538
for attempt in {1..30}; do
  if curl -fsS "$base/" -o /tmp/sunbeat-home-ci.html; then break; fi
  sleep 1
done
test -s /tmp/sunbeat-home-ci.html
if grep -q 'class="rhythm-site"' /tmp/sunbeat-home-ci.html; then exit 1; fi
test "$(curl -s -o /dev/null -w '%{http_code}' "$base/rhythm-and-flow")" = 404
test "$(curl -s -o /dev/null -w '%{http_code}' "$base/consulting")" = 404
test "$(curl -s -o /dev/null -w '%{http_code}' "$base/api/commercial/leads" -H 'Content-Type: application/json' -d '{}')" = 503
