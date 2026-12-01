#!/usr/bin/env bash
# 服务器一次性初始化（只需要运行一次）。适用于 Ubuntu 22.04 / 24.04。
# 作用：安装 Caddy（网页服务器，自动配置 HTTPS），放好配置文件，准备网站目录。
#
# 用法（由 deploy.ps1 -Setup 自动上传并执行，也可以登录服务器后手动运行）：
#   sudo bash setup-server.sh
set -euo pipefail

if [ "$(id -u)" -ne 0 ]; then
  echo "请用 sudo 运行：sudo bash setup-server.sh" >&2
  exit 1
fi

echo "==> 安装 Caddy（官方软件源）"
apt-get update -y
apt-get install -y debian-keyring debian-archive-keyring apt-transport-https curl gnupg
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor --yes -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' > /etc/apt/sources.list.d/caddy-stable.list
apt-get update -y
apt-get install -y caddy

echo "==> 准备网站目录 /var/www/tide-ai"
mkdir -p /var/www/tide-ai
if [ ! -f /var/www/tide-ai/index.html ]; then
  echo '<!doctype html><meta charset="utf-8"><title>Tide AI</title><p>网站即将上线。</p>' > /var/www/tide-ai/index.html
fi

echo "==> 写入 Caddy 配置"
if [ -f /tmp/Caddyfile ]; then
  cp /tmp/Caddyfile /etc/caddy/Caddyfile
fi
caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile
systemctl enable caddy
systemctl reload caddy || systemctl restart caddy

echo "==> 本机防火墙（如果启用了 ufw）放行网页端口"
if command -v ufw >/dev/null 2>&1 && ufw status | grep -q "Status: active"; then
  ufw allow 80/tcp
  ufw allow 443/tcp
fi

echo "完成。还需要在腾讯云控制台的“防火墙”里放行 TCP 80 和 443 端口。"
