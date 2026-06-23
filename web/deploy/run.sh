#!/bin/bash
# gw-yuri 静态站点启动脚本参考
# 若 ansible 自动生成的 run.sh 未正确指向 out/，可让 SRE 参考此脚本

set -euo pipefail

APP_DIR="${APP_DIR:-/data/apps/gw-yuri}"
PORT="${PORT:-8080}"
ENV_NAME="${1:-dev}"

start() {
  if command -v nginx >/dev/null 2>&1; then
    NGINX_CONF="${APP_DIR}/deploy/nginx.conf"
    if [ -f "$NGINX_CONF" ]; then
      sed "s|/data/apps/gw-yuri/out|${APP_DIR}/out|g" "$NGINX_CONF" > /tmp/gw-yuri-nginx.conf
      nginx -c /tmp/gw-yuri-nginx.conf
      echo "nginx started with static root ${APP_DIR}/out"
      return
    fi
  fi

  if command -v npx >/dev/null 2>&1; then
    cd "$APP_DIR/out"
    npx --yes serve -l "$PORT" -s .
    echo "serve started on port ${PORT}, root ${APP_DIR}/out"
    return
  fi

  echo "error: no nginx or npx available to serve ${APP_DIR}/out"
  exit 1
}

stop() {
  pkill -f "nginx.*gw-yuri" 2>/dev/null || true
  pkill -f "serve.*${APP_DIR}/out" 2>/dev/null || true
  echo "stopped"
}

case "${2:-start}" in
  start) start ;;
  stop) stop ;;
  *) echo "usage: $0 <env> [start|stop]"; exit 1 ;;
esac
