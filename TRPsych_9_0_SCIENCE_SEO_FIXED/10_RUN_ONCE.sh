#!/usr/bin/env bash
set -euo pipefail
REPO="${1:-.}"
PKG="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
export NODE_PATH="$(cd "$REPO" && pwd)/node_modules${NODE_PATH:+:$NODE_PATH}"

python3 "$PKG/11_PACKAGE_SELFTEST.py"
python3 "$PKG/08_1_ENGINE/selftest.py"

if [ ! -f "$REPO/reports/SEO_9_0_FROZEN_PRECHANGE.json" ]; then
  python3 "$PKG/05_freeze_and_verify.py" --repo "$REPO" --freeze
fi

python3 "$PKG/08_1_ENGINE/prepare_apply.py" --repo "$REPO"
python3 "$PKG/04_apply_20_AZ.py" --repo "$REPO"

python3 "$PKG/08_1_ENGINE/prepare_apply.py" --repo "$REPO" --apply
python3 "$PKG/04_apply_20_AZ.py" --repo "$REPO" --apply

(cd "$REPO" && npm run lint && npm test && npm run build && npm run build:cpanel && npm run seo:validate)

python3 "$PKG/05_freeze_and_verify.py" --repo "$REPO" --verify
python3 "$PKG/08_1_ENGINE/audit_66_114_990.py" --repo "$REPO"
python3 "$PKG/07_export_full_evidence_matrix.py" --repo "$REPO"
