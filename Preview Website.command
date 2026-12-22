#!/bin/bash
# Double-click to preview the LujoVisuals site locally.
# Opens http://localhost:5173 in your browser. Close this window
# (or press Control + C) to stop the preview.
# To view it on your iPhone: same Wi-Fi as this Mac, then open the
# "Network" address printed below in Safari on the phone.

cd "$(dirname "$0")" || exit 1

if ! command -v npm >/dev/null 2>&1; then
  echo "Node.js isn't installed. Get the LTS version from https://nodejs.org, then double-click this file again."
  read -r -p "Press Return to close."
  exit 1
fi

# Reinstall packages the first time this runs on this Mac (or if they're missing).
if [ ! -f node_modules/.installed-on-mac ]; then
  echo "Installing packages (first run only, about a minute)..."
  rm -rf node_modules
  npm install && touch node_modules/.installed-on-mac || {
    read -r -p "Install failed. Press Return to close."
    exit 1
  }
fi

IP=$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null)
echo ""
echo "  On your iPhone (same Wi-Fi), open:  http://${IP:-<your-mac-ip>}:5173"
echo ""
npm run dev -- --open --host
