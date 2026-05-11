#!/usr/bin/env bash
set -euo pipefail
# Convenience: symlink the built panel into Premiere's plugins directory for hot iteration.
# On macOS the path is usually ~/Library/Application Support/Adobe/UXP/Plugins/External/
# This is a placeholder — point UXP Developer Tool at panel/dist/ for now.
echo "Use Adobe UXP Developer Tool: Add Plugin > select panel/dist/manifest.json"
