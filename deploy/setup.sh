#!/usr/bin/env bash
# One-time setup (and re-runnable update) for tanay.click on a Linux server.
# Run as root:  bash setup.sh
set -euo pipefail

DOMAIN="tanay.click"
REPO="https://github.com/tanayfreakingtripathi/tan-site.git"
APP_DIR="/opt/tan-site"
PORT="${PORT:-3010}"

say() { printf '\n\033[1;36m==> %s\033[0m\n' "$*"; }

[ "$(id -u)" -eq 0 ] || { echo "Please run as root."; exit 1; }

# 1. Node.js 20.9+ ----------------------------------------------------------
need_node=1
if command -v node >/dev/null; then
  v=$(node -p 'process.versions.node')
  major=${v%%.*}; minor=$(echo "$v" | cut -d. -f2)
  if [ "$major" -gt 20 ] || { [ "$major" -eq 20 ] && [ "$minor" -ge 9 ]; }; then need_node=0; fi
fi
if [ "$need_node" -eq 1 ]; then
  say "Installing Node.js 22"
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y nodejs
fi
say "Node $(node -v)"

# 2. Code -------------------------------------------------------------------
if [ -d "$APP_DIR/.git" ]; then
  say "Updating code"
  git -C "$APP_DIR" pull --ff-only
else
  say "Cloning code"
  git clone "$REPO" "$APP_DIR"
fi
cd "$APP_DIR"

# 3. API key for the AI tool (asked once) -----------------------------------
if [ ! -f .env.local ]; then
  printf 'Anthropic API key for the AI ad copy tool (Enter to skip): '
  read -r -s KEY < /dev/tty || KEY=""
  echo
  printf 'ANTHROPIC_API_KEY=%s\nAD_COPY_MODEL=claude-haiku-5-5\nAD_COPY_RATE_LIMIT=8\n' "$KEY" > .env.local
  chmod 600 .env.local
fi

# 4. Build ------------------------------------------------------------------
say "Installing and building (takes a minute)"
npm ci --no-audit --no-fund
npm run build

# 5. Keep it running --------------------------------------------------------
if ss -ltn "sport = :$PORT" | grep -q LISTEN && ! systemctl is-active --quiet tan-site; then
  echo "Port $PORT is already used by something else. Re-run with: PORT=3011 bash setup.sh"; exit 1
fi
say "Setting up the tan-site service on port $PORT"
cat > /etc/systemd/system/tan-site.service <<EOF
[Unit]
Description=$DOMAIN (Next.js)
After=network.target

[Service]
WorkingDirectory=$APP_DIR
ExecStart=$(command -v npm) start -- -p $PORT -H 127.0.0.1
Restart=always
Environment=NODE_ENV=production

[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
systemctl enable tan-site >/dev/null
systemctl restart tan-site
sleep 4
curl -fsS -o /dev/null "http://127.0.0.1:$PORT" && echo "Site is running locally." || { journalctl -u tan-site -n 30 --no-pager; exit 1; }

# 6. HTTPS ------------------------------------------------------------------
if systemctl is-active --quiet nginx; then
  say "Configuring Nginx"
  conf=/etc/nginx/sites-available/$DOMAIN
  if [ ! -f "$conf" ]; then
    cat > "$conf" <<EOF
server {
    listen 80;
    server_name $DOMAIN www.$DOMAIN;
    location / {
        proxy_pass http://127.0.0.1:$PORT;
        proxy_set_header Host \$host;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}
EOF
    ln -sf "$conf" /etc/nginx/sites-enabled/$DOMAIN
  fi
  nginx -t && systemctl reload nginx
  command -v certbot >/dev/null || apt-get install -y certbot python3-certbot-nginx
  certbot --nginx -d "$DOMAIN" -d "www.$DOMAIN" --redirect --non-interactive --agree-tos --register-unsafely-without-email || \
    certbot --nginx -d "$DOMAIN" -d "www.$DOMAIN" --redirect
else
  if ! command -v caddy >/dev/null; then
    say "Installing Caddy (automatic HTTPS)"
    apt-get install -y debian-keyring debian-archive-keyring apt-transport-https curl gpg
    curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
    curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' > /etc/apt/sources.list.d/caddy-stable.list
    apt-get update && apt-get install -y caddy
  fi
  say "Configuring Caddy"
  if ! grep -q "^$DOMAIN" /etc/caddy/Caddyfile 2>/dev/null; then
    cat >> /etc/caddy/Caddyfile <<EOF

$DOMAIN {
    reverse_proxy 127.0.0.1:$PORT
}
www.$DOMAIN {
    redir https://$DOMAIN{uri} permanent
}
EOF
  fi
  caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile
  systemctl enable --now caddy >/dev/null
  systemctl reload caddy
fi

say "Done. Open https://$DOMAIN"
echo "To update later: bash $APP_DIR/deploy/setup.sh"
