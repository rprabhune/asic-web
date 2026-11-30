# ASIC Tradelink — Production Launch Testing Checklist

This verification checklist must be executed prior to public DNS announcement and commercial go-live.

---

## 1. Brand Identity & Visual Assets
- [x] **ASIC Trade Link Logo**: Vector SVG correctly incorporates corporate teal/cyan `#00D4FF`, the letterforms A, S, I, and the globe inside C, with "TRADELINK PVT. LTD." and "Global Sourcing & Merchant Exports" subtitle.
- [x] **5 Core Service Icons**: Custom SVG icons rendered cleanly for Merchant Exports (cargo container ship), B2B Sourcing (magnifying glass with crosshair over factory), Supplier Development (interconnected network nodes), Quality Coordination (certified shield with checkmark), and International Trade Coordination (stamped bill of lading).
- [x] **Color Palette & Theme**: Deep navy `#080E1E`, high-seas blue `#0284C7`, electric cyan `#00D4FF`, and warm agricultural gold `#F59E0B` applied consistently across dark and light sections.
- [x] **Favicon & Meta Icons**: Standard favicon and OpenGraph brand assets present in `/public/logo.svg`.

---

## 2. Global Trade Route Visualizer Animation
- [x] **SVG Projection Map**: Stylized global coordinates and landmasses rendered crisp on all DPI displays.
- [x] **Pulsing Port Beacons**: Primary export hub (Nhava Sheva JNPT / Mundra) actively pulsing with dual radar rings, alongside destination hubs (Jebel Ali, Rotterdam, Singapore, New York).
- [x] **Animated Trade Corridors**: Dashed SVG route arcs flowing continuously via CSS keyframes with zero CPU overhead.
- [x] **Moving Cargo Assets**:
  - Animated Cargo Aircraft traveling along air trade corridors to Europe and Southeast Asia.
  - Animated Container Ships navigating maritime corridors to the Middle East and Rotterdam.
- [x] **Telemetry Overlays**: Live badges displaying active corridors and launch commodity status.

---

## 3. Contact & Corporate Verification (Retrieved from asicindia.com)
- [x] **Clickable Telephone**: All phone mentions linked to `tel:+918552000042` with dialer trigger verified on mobile.
- [x] **Clickable Email**: All email mentions linked to `mailto:enquiry@asicindia.com` with mail client opening verified.
- [x] **Pune Headquarters Address**:
  - *Office no. 117, B1, 1st Floor, Mangalmurti complex, opp Axis Bank, Near Rajaram Bridge, Sinhgad Rd, Dattawadi, Pune, Maharashtra 411030, India*.
- [x] **Operating Hours**: Listed as Monday to Friday (9:30 AM – 6:30 PM IST), Saturday (9:30 AM – 2:00 PM IST).
- [x] **Corporate Heritage**: Link back to ASIC India Group portal (`https://asicindia.com`).

---

## 4. Product Portfolio & Groundnut Oil Launch Focus
- [x] **Sole Launch Product**: Groundnut Oil is prominently featured as the ONLY active commercial launch commodity.
- [x] **Dedicated Product Page**: Accessible at `/products/groundnut-oil`.
- [x] **Dual Grade Specifications**:
  - Cold-Pressed Virgin Groundnut Oil (Wood / Kachi Ghani): Extraction &lt;45°C, FFA max 0.5%, Smoke point 160°C.
  - Refined Export Grade A (RBD): Neutralized/bleached/deodorized, FFA max 0.1%, Smoke point 232°C (450°F).
- [x] **4 Packaging Configurations**:
  - Food-Grade Flexitanks: 21,000L to 24,000L per 20ft FCL.
  - Heavy-Duty Drums: 200L / 210L (approx. 190 kg net).
  - Food-Grade Square Tins: 15 Liters / 15kg net.
  - Consumer PET Bottles: 1L & 5L bottles with export master cartons.
- [x] **Quality Assurances**: NABL accredited laboratory batch CoA, aflatoxin control (&lt;4 ppb for EU/GCC), pre-shipment surveyor inspection (SGS/Geo-Chem).
- [x] **Roadmap Sourcing Pipeline**: Adaptogenic herbal extracts and industrial starches/grains transparently designated as "Roadmap / In Sourcing" without false claims.

---

## 5. Working B2B Quotation RFQ Form
- [x] **Required Field Validation**: Name, Corporate Email, Phone, Company, Destination Country.
- [x] **Inquiry Types**: Pre-configured dropdowns for Groundnut Oil grades, Merchant Exports, B2B Sourcing, Supplier Development, Trade Logistics, and Roadmap categories.
- [x] **Order Volume & Incoterms**: Dropdown options for FCL, Flexitanks, Sample Evaluation; Radio buttons for FOB Nhava Sheva, FOB Mundra, CIF, CFR.
- [x] **Honeypot Anti-Spam Trap**: Silent hidden input `hp_fax` filtering automated scrapers without annoying CAPTCHAs.
- [x] **Numerological Reference Generator**: Generates commercial quotation reference series `ATL/QT/501-xxx` adhering to corporate guidelines.
- [x] **API Route Handler**: Next.js route `/api/inquiry` logging structured payloads with JSON response.

---

## 6. Responsiveness & Cross-Device Compatibility
- [x] **Mobile Viewports (360px - 480px)**: Collapsible mobile navigation menu, stacked form inputs, touch-friendly buttons (&gt;44px height).
- [x] **Tablet Viewports (768px - 1024px)**: 2-column grid layouts for services and specifications.
- [x] **Desktop Viewports (1280px - 1920px)**: 3-column service cards, full-width global trade visualizer, sticky backdrop-blurred header.

---

## 7. Performance, SEO & Crawling
- [x] **Next.js Production Build**: `npm run build` succeeds with zero errors; all 6 public pages prerendered as static HTML.
- [x] **Sitemap**: Generated at `/sitemap.xml` with priority weighting (1.0 for Home and Groundnut Oil).
- [x] **Robots**: Configured at `/robots.txt` allowing public indexation while disallowing `/api/`.
- [x] **Metadata & Schema.org**: JSON-LD `Organization` markup embedded in root layout with registered address, telephone, email, and parent organization details.
- [x] **OpenGraph & Twitter Cards**: Dynamic social sharing tags present.

---

## 8. Linux VPS Deployment Deliverables
- [x] **Nginx Reverse Proxy Config**: `deploy/nginx.conf` with HTTP to HTTPS redirect, Let's Encrypt SSL, HSTS, gzip, static asset caching (1 year immutable for `_next/static`), and rate limiting.
- [x] **PM2 Process Manager**: `deploy/ecosystem.config.js` configured with cluster mode, auto-restart, and log rotation.
- [x] **Docker Containerization**: `Dockerfile` (multi-stage Node 20 alpine) and `docker-compose.yml`.
- [x] **Automated Deploy Script**: `deploy/deploy.sh` for one-command Ubuntu/Debian server setup.
- [x] **Environment Template**: `.env.example` documenting all configuration keys.
