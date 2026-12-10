#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
npm install
npx --yes shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/tabs.json --yes --overwrite
npm run build
