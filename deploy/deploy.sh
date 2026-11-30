#!/usr/bin/env bash
# ==============================================================================
# ASIC Tradelink - Automated Linux VPS Production Deployment Script
# Target OS: Ubuntu 22.04 / 24.04 LTS or Debian 12
# ==============================================================================

set -e

echo "=========================================="
echo " Starting ASIC Tradelink Production Deploy"
echo "=========================================="

APP_DIR="/var/www/asic-tradelink"
REPO_URL="https://github.com/your-org/asic-tradelink.git" # Replace with your git repository

# 1. Update OS packages
echo "--> Updating system packages..."
sudo apt-get update -y
sudo apt-get install -y curl git nginx certbot python3-certbot-nginx

# 2. Check Node.js and PM2
if ! command -v node &> /dev/null; then
    echo "--> Installing Node.js 20 LTS..."
    curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
    sudo apt-get install -y nodejs
fi

if ! command -v pm2 &> /dev/null; then
    echo "--> Installing PM2 Process Manager..."
    sudo npm install -g pm2
fi

# 3. Create app directory if not exists
if [ ! -d "$APP_DIR" ]; then
    echo "--> Creating app directory: $APP_DIR"
    sudo mkdir -p "$APP_DIR"
    sudo chown -R $USER:$USER "$APP_DIR"
fi

cd "$APP_DIR"

# 4. Install production dependencies
echo "--> Installing dependencies..."
npm ci --prefer-offline --no-audit

# 5. Build Next.js application
echo "--> Building Next.js production bundle..."
npm run build

# 6. Copy static files into standalone directory for Next.js standalone server
echo "--> Preparing standalone assets..."
cp -r public .next/standalone/ || true
cp -r .next/static .next/standalone/.next/ || true

# 7. Start / Reload with PM2
echo "--> Starting / Reloading application with PM2..."
pm2 startOrReload deploy/ecosystem.config.js --env production
pm2 save

# 8. Setup Nginx
if [ -f "deploy/nginx.conf" ]; then
    echo "--> Configuring Nginx reverse proxy..."
    sudo cp deploy/nginx.conf /etc/nginx/sites-available/asic-tradelink.conf
    sudo ln -sf /etc/nginx/sites-available/asic-tradelink.conf /etc/nginx/sites-enabled/
    sudo nginx -t
    sudo systemctl reload nginx
fi

echo "=========================================="
echo " ASIC Tradelink Deployed Successfully!    "
echo " Access URL: https://tradelink.asicindia.com"
echo "=========================================="
