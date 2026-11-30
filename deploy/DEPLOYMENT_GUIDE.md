# ASIC Tradelink — Linux VPS Deployment & Operations Guide

This guide details the procedure for deploying the **ASIC Tradelink** website onto an Ubuntu (22.04 / 24.04 LTS) or Debian (12) Linux Virtual Private Server (VPS).

---

## Architecture Overview

```
                                      +-------------------------------+
                                      |   Cloudflare / DNS Provider   |
                                      +---------------+---------------+
                                                      |
                                           HTTPS (Port 443 / SSL)
                                                      v
                                      +-------------------------------+
                                      |    Nginx Reverse Proxy        |
                                      |    (SSL, Gzip, Rate Limits,   |
                                      |     Static Cache Headers)     |
                                      +---------------+---------------+
                                                      |
                                           HTTP Proxy (127.0.0.1:3000)
                                                      v
                       +-------------------------------------------------------------+
                       |             Next.js 14 Standalone Server                    |
                       |       Managed by PM2 Cluster Mode or Docker Container       |
                       +-------------------------------------------------------------+
```

---

## Method A: Standard Deployment with PM2 (Recommended)

### Step 1: Server Prerequisites & Package Installation
Connect to your VPS via SSH as a sudo user:

```bash
ssh user@your-vps-ip

# Update OS packages
sudo apt update && sudo apt upgrade -y
sudo apt install -y curl git nginx certbot python3-certbot-nginx

# Install Node.js 20 LTS
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Verify installation
node -v   # Should be v20.x
npm -v

# Install PM2 globally
sudo npm install -g pm2
```

### Step 2: Clone & Configure Project Directory
```bash
sudo mkdir -p /var/www/asic-tradelink
sudo chown -R $USER:$USER /var/www/asic-tradelink

# Copy or clone codebase into /var/www/asic-tradelink
cd /var/www/asic-tradelink

# Copy environment variables
cp .env.example .env.production
nano .env.production
```

### Step 3: Install Dependencies & Run Production Build
```bash
# Install production dependencies
npm ci

# Compile Next.js optimized production build
npm run build

# Prepare standalone static assets
cp -r public .next/standalone/
cp -r .next/static .next/standalone/.next/
```

### Step 4: Start Process with PM2
```bash
# Create PM2 log directory
sudo mkdir -p /var/log/pm2
sudo chown -R $USER:$USER /var/log/pm2

# Launch application cluster
pm2 start deploy/ecosystem.config.js --env production

# Save process list and enable system startup on reboot
pm2 save
pm2 startup
```

### Step 5: Configure Nginx Reverse Proxy & SSL
```bash
# Copy Nginx configuration file
sudo cp deploy/nginx.conf /etc/nginx/sites-available/asic-tradelink.conf

# Enable site
sudo ln -sf /etc/nginx/sites-available/asic-tradelink.conf /etc/nginx/sites-enabled/

# Remove default site if present
sudo rm -f /etc/nginx/sites-enabled/default

# Obtain Let's Encrypt SSL certificate
sudo certbot --nginx -d tradelink.asicindia.com -d www.tradelink.asicindia.com

# Test configuration syntax and reload Nginx
sudo nginx -t
sudo systemctl reload nginx
```

---

## Method B: Containerized Deployment with Docker

If your VPS infrastructure uses Docker & Docker Compose:

```bash
# 1. Install Docker & Docker Compose
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER

# 2. Build and launch container in detached mode
docker compose up -d --build

# 3. View live container logs
docker compose logs -f
```

---

## Inquiry Form Processing & Webhook Integration

Inquiries submitted through the B2B Quotation Form on the website are handled by the Next.js API Route Handler `/api/inquiry`:

1. **Local Telemetry**: Each submission is logged to the application console with timestamps and reference numbers (e.g. `ATL/QT/501-482`).
2. **Webhook Forwarding (Optional)**:
   Add your webhook endpoint in `.env.production`:
   ```env
   INQUIRY_WEBHOOK_URL=https://n8n.asicindia.com/webhook/b2b-trade-inquiry
   ```
   When configured, the handler asynchronously forwards JSON payloads directly to your CRM, email notification queue, or n8n workflow.

---

## Post-Launch Operations & Monitoring

### Check PM2 Status & Logs
```bash
pm2 status
pm2 logs asic-tradelink
pm2 restart asic-tradelink --update-env
```

### Check Nginx Access & Error Logs
```bash
sudo tail -f /var/log/nginx/asic_tradelink_access.log
sudo tail -f /var/log/nginx/asic_tradelink_error.log
```

### Automated Zero-Downtime Update Script
To deploy new code updates:
```bash
cd /var/www/asic-tradelink
git pull origin main
npm ci
npm run build
cp -r public .next/standalone/
cp -r .next/static .next/standalone/.next/
pm2 reload asic-tradelink
```
