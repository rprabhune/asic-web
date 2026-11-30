# ASIC Tradelink — Virtualmin Deployment Guide

**Yes, ASIC Tradelink can run smoothly on a Virtualmin VPS.** 

Virtualmin manages web domains, DNS, and Let's Encrypt SSL certificates. Because Next.js uses Node.js, the standard deployment pattern in Virtualmin is **Reverse Proxy** with **PM2** process management.

---

## 1. Quick Prerequisites on Virtualmin Server

SSH into your Virtualmin server as `root`:

```bash
# 1. Install Node.js 20 LTS (if not already installed)
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs

# 2. Install PM2 process manager globally
npm install -g pm2
```

---

## 2. Deploy the Project Files

You can clone the repository directly into the domain user's directory (replace `asicadmin` with your Virtualmin virtual server user):

```bash
# Switch to the domain home directory
cd /home/asicadmin

# Clone the repository
git clone https://github.com/rprabhune/asic-web.git app
cd app

# Install dependencies and build production assets
npm ci
npm run build

# Start the application with PM2 on port 3000
pm2 start npm --name "asic-tradelink" -- start -- -p 3000

# Enable PM2 to auto-start on server reboot
pm2 startup
pm2 save
```

Verify it responds locally:
```bash
curl -I http://127.0.0.1:3000/
# Should return HTTP/1.1 200 OK
```

---

## 3. Configure Reverse Proxy in Virtualmin UI

Depending on whether your Virtualmin virtual server runs **Apache** (default) or **Nginx**:

### Option A: If your Virtualmin uses Apache (Default)

1. Open **Virtualmin** web control panel (`https://your-server-ip:10000`).
2. Select your domain from the dropdown.
3. Go to **Server Configuration** &rarr; **Edit Proxy Website** (or **Configure Website** &rarr; **Edit Directives**).
4. If using **Edit Proxy Website**:
   - Set **Proxying enabled?** to **Yes**.
   - Set **Proxy destination URL** to: `http://127.0.0.1:3000/`
   - Click **Save**.

5. Or if adding directly via **Apache Directives** (`VirtualHost *:80` and `VirtualHost *:443`):
   ```apache
   ProxyPreserveHost On
   ProxyPass / http://127.0.0.1:3000/
   ProxyPassReverse / http://127.0.0.1:3000/

   # Pass through WebSockets for live features
   RewriteEngine On
   RewriteCond %{HTTP:Upgrade} =websocket [NC]
   RewriteRule /(.*) ws://127.0.0.1:3000/$1 [P,L]
   ```
6. Click **Save and Restart Apache**.

---

### Option B: If your Virtualmin uses Nginx

1. Open **Virtualmin** &rarr; select domain.
2. Go to **Server Configuration** &rarr; **Edit Nginx Configuration**.
3. In the `server { ... }` block for port 443 (and 80), set the `location /` directive:
   ```nginx
   location / {
       proxy_pass http://127.0.0.1:3000;
       proxy_http_version 1.1;
       proxy_set_header Upgrade $http_upgrade;
       proxy_set_header Connection 'upgrade';
       proxy_set_header Host $host;
       proxy_cache_bypass $http_upgrade;
       proxy_set_header X-Real-IP $remote_addr;
       proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
       proxy_set_header X-Forwarded-Proto $scheme;
   }

   # Cache static Next.js assets aggressively
   location /_next/static/ {
       proxy_pass http://127.0.0.1:3000;
       expires 365d;
       access_log off;
   }
   ```
4. Click **Save and Apply**.

---

## 4. Enable Free SSL in Virtualmin (Let's Encrypt)

1. In Virtualmin, go to **Server Configuration** &rarr; **SSL Certificate**.
2. Click on the **Let's Encrypt** tab.
3. Check the domain and `www.yourdomain.com`.
4. Click **Request Certificate**.
5. Virtualmin will automatically issue and renew the certificate.

---

## 5. Maintenance & Updates

When updating the site in the future:
```bash
cd /home/asicadmin/app
git pull origin main
npm ci
npm run build
pm2 reload asic-tradelink
```
Zero downtime reload is handled automatically by PM2.
