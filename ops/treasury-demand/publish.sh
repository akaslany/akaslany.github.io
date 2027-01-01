#!/usr/bin/env bash
# Publish the weekly US Treasury demand edition: collect -> render -> commit -> push -> verify.
# Designed to run unattended (Hermes cron, Saturday 07:00 KST). Stdout is the notification body.
set -euo pipefail
# stdout = the Telegram notification body (Hermes cron sends stdout verbatim).
# Progress logs and step receipts go to stderr: they are dropped on success and shown on failure.
trap 'rc=$?; echo "국채 수급 주간호 발행 실패 (exit $rc, line $LINENO). 위 로그를 확인하세요." >&2; exit $rc' ERR

REPO="/home/kjkim/dev/akaslany.github.io"
LOCK="/home/kjkim/.cache/akaslany-github-pages.lock"
PY=/usr/bin/python3
DRY_RUN=0
[[ "${1:-}" == "--dry-run" ]] && DRY_RUN=1

td_landing=$(mktemp)
td_post=$(mktemp)
cleanup() {
  rm -f "$td_landing" "$td_post"
}
trap cleanup EXIT

cd "$REPO"

echo "== 1/4 수집" >&2
"$PY" ops/treasury-demand/collect.py >&2

echo "== 2/4 렌더" >&2
"$PY" -B ops/treasury-demand/build_report.py >&2

DATE_KST=$(TZ=Asia/Seoul date +%F)
POST="_posts/${DATE_KST}-us-treasury-demand-4week.md"
PERMALINK=$("$PY" - "$POST" <<'PY'
import re, sys
text = open(sys.argv[1], encoding='utf-8').read()
match = re.search(r'^permalink:\s*(\S+)\s*$', text, re.M)
print(match.group(1) if match else '')
PY
)
[[ -n "$PERMALINK" ]] || { echo "permalink를 찾지 못했습니다: $POST" >&2; exit 1; }

[[ $(grep -c '<svg' "$POST") -ge 2 ]] || { echo '발행 전 차트 검증 실패' >&2; exit 1; }

if [[ $DRY_RUN -eq 0 ]]; then
  echo "== 3/4 커밋·푸시" >&2
  mkdir -p "$(dirname "$LOCK")"
  exec 9>"$LOCK"
  flock -w 600 9
  git pull --rebase --autostash -q origin HEAD
  git add -A _posts assets/data/treasury-demand treasury-demand.md _config.yml ops/treasury-demand
  if git diff --cached --quiet; then
    echo "(변경 없음 — 커밋 생략)" >&2
  else
    git commit -q -m "Publish US Treasury demand report ${DATE_KST}"
    git push -q origin HEAD
  fi
  flock -u 9
  exec 9>&-
fi

echo "== 4/4 공개 확인" >&2
BASE="https://akaslany.github.io"
LANDING="${BASE}/treasury-demand/"
POST_URL="${BASE}${PERMALINK}"
status_landing=000
status_post=000
svg_count=0
linked=0
for _ in $(seq 1 24); do
  sleep 15
  status_landing=$(curl -sS -o "$td_landing" -w '%{http_code}' "$LANDING" || echo 000)
  status_post=$(curl -sS -o "$td_post" -w '%{http_code}' "$POST_URL" || echo 000)
  svg_count=$(grep -c '<svg' "$td_post" 2>/dev/null || true)
  linked=$(grep -c "$PERMALINK" "$td_landing" 2>/dev/null || true)
  [[ "$status_landing" == "200" && "$status_post" == "200" && "${svg_count:-0}" -ge 2 && "${linked:-0}" -ge 1 ]] && break
done

"$PY" -B ops/treasury-demand/build_report.py --summary "$DATE_KST" "$POST_URL" "$LANDING" "$status_landing" "$status_post" "$svg_count" "$linked"
