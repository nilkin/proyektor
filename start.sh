#!/bin/sh
cd "$(dirname "$0")"
if ! command -v node >/dev/null 2>&1; then
  echo ""
  echo "  Node.js tapılmadı. Əvvəlcə https://nodejs.org saytından yüklə və qur."
  echo ""
  read -r _
  exit 1
fi
node server.js "$@"
