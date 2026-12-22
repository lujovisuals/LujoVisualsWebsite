#!/bin/bash
# Double-click to rebuild portfolio card covers from the times in scripts/covers.json.
cd "$(dirname "$0")" || exit 1
if ! command -v ffmpeg >/dev/null 2>&1; then
  echo "ffmpeg isn't installed. In Terminal, run:  brew install ffmpeg"
  echo "(No Homebrew? Get it at https://brew.sh first.)"
  read -r -p "Press Return to close."
  exit 1
fi
node scripts/make-covers.mjs
read -r -p "Done. Press Return to close."
