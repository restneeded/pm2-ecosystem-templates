#!/usr/bin/env bash
set -euo pipefail
# Minimal deploy: pull, install, build, restart, health check.
# Usage: APP_DIR=/opt/app APP_NAME=app-api ./scripts/deploy.sh

APP_DIR="${APP_DIR:-/opt/app}"
APP_NAME="${APP_NAME:-app-server}"
HEALTH_URL="${HEALTH_URL:-http://127.0.0.1:4101/healthz}"

cd "$APP_DIR"
git pull --ff-only
if [[ -d server ]]; then
  (cd server && npm ci && npm run build)
fi
if [[ -d client ]]; then
  (cd client && npm ci && npm run build)
fi
pm2 restart "$APP_NAME" --update-env
pm2 save
sleep 1
curl -fsS "$HEALTH_URL" || true
pm2 status "$APP_NAME"
