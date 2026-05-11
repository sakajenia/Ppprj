#!/usr/bin/env bash
set -euo pipefail
# Run panel (Vite) and helper (tsx watch) together for development.
cd "$(dirname "$0")/.."
pnpm exec concurrently -n panel,helper -c blue,green \
  "pnpm --filter @autoeditai/panel dev" \
  "pnpm --filter @autoeditai/helper dev"
