#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
node fetch-upstream.mjs
npm install --no-audit --no-fund
npm run build
