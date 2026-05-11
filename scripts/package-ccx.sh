#!/usr/bin/env bash
set -euo pipefail
# Package the panel as a .ccx using Adobe's UXP Developer Tool CLI.
# Requires `uxp` CLI to be installed and signed in (https://developer.adobe.com/photoshop/uxp/2022/guides/devtool/).
cd "$(dirname "$0")/.."
pnpm --filter @autoeditai/panel build
echo "Built panel at panel/dist/. Use UXP Developer Tool > Add Plugin > Package to produce a .ccx."
