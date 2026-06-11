#!/usr/bin/env bash
set -euo pipefail

# HyperTrip desktop launcher
# Double-click/run this script from Git Bash, WSL, macOS, or Linux to install if needed,
# build the latest app, start the Next.js server, and open the app in your browser.

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$APP_DIR"

PORT="${PORT:-3000}"
URL="http://localhost:${PORT}"

open_browser() {
  if command -v cmd.exe >/dev/null 2>&1; then
    cmd.exe /c start "" "$URL" >/dev/null 2>&1 || true
  elif command -v open >/dev/null 2>&1; then
    open "$URL" >/dev/null 2>&1 || true
  elif command -v xdg-open >/dev/null 2>&1; then
    xdg-open "$URL" >/dev/null 2>&1 || true
  else
    echo "Open this URL in your browser: $URL"
  fi
}

wait_for_server() {
  echo "Waiting for HyperTrip to be ready at $URL ..."
  for _ in {1..30}; do
    if node -e "fetch(process.argv[1]).then(() => process.exit(0)).catch(() => process.exit(1))" "$URL" >/dev/null 2>&1; then
      return 0
    fi
    sleep 1
  done

  echo "The server is still starting. Opening the browser anyway."
}

if [ ! -d node_modules ]; then
  echo "Installing dependencies..."
  npm install
fi

echo "Building HyperTrip..."
npm run build

echo "Starting HyperTrip at $URL"
npm start -- -p "$PORT" &
SERVER_PID=$!
trap 'kill "$SERVER_PID" >/dev/null 2>&1 || true' EXIT

wait_for_server
open_browser

echo "HyperTrip is running. Leave this window open while using the app."
wait "$SERVER_PID"
