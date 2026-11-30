import React from "react";

export default function GlobalTradeVisualizer() {
  return (
    <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/10] rounded-2xl bg-[#080E1E] border border-trade-border/60 shadow-2xl overflow-hidden p-2 sm:p-4 select-none">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-sky-900/20 via-[#080E1E]/80 to-[#080E1E] pointer-events-none" />

      {/* SVG Canvas for Map, Routes, Ships, and Aircraft */}
      <svg
        viewBox="0 0 1000 600"
        className="w-full h-full relative z-10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Gradient definitions */}
          <linearGradient id="routeCyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0.4" />
          </linearGradient>

          <linearGradient id="routeGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#D97706" stopOpacity="0.4" />
          </linearGradient>

          <linearGradient id="glowPulse" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>

          <filter id="glowFilter" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="strongGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="blur2" />
            <feMerge>
              <feMergeNode in="blur2" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Global Coordinate Grid (Latitude & Longitude Graticule) */}
        <g stroke="#1E293B" strokeWidth="0.8" strokeDasharray="3 4" opacity="0.4">
          <line x1="50" y1="120" x2="950" y2="120" />
          <line x1="50" y1="240" x2="950" y2="240" />
          <line x1="50" y1="360" x2="950" y2="360" />
          <line x1="50" y1="480" x2="950" y2="480" />

          <line x1="180" y1="50" x2="180" y2="550" />
          <line x1="360" y1="50" x2="360" y2="550" />
          <line x1="540" y1="50" x2="540" y2="550" />
          <line x1="720" y1="50" x2="720" y2="550" />
          <line x1="880" y1="50" x2="880" y2="550" />
        </g>

        {/* Globe Meridian Ring (Rotating Subtle Background Grid) */}
        <circle
          cx="580"
          cy="310"
          r="230"
          stroke="#0F2B48"
          strokeWidth="1.2"
          strokeDasharray="6 6"
          opacity="0.3"
        />
        <ellipse
          cx="580"
          cy="310"
          rx="230"
          ry="110"
          stroke="#0F2B48"
          strokeWidth="1"
          strokeDasharray="4 4"
          opacity="0.25"
        />

        {/* Stylized World Continents Landmass Silhouettes (Minimalist High-Tech Vector) */}
        <g fill="#0D1E38" stroke="#1A3358" strokeWidth="1" opacity="0.6">
          {/* North America */}
          <path d="M 120 120 L 190 100 L 250 140 L 230 220 L 190 240 L 150 210 L 110 160 Z" />
          {/* South America */}
          <path d="M 230 280 L 280 300 L 270 410 L 240 460 L 210 370 L 200 300 Z" />
          {/* Europe */}
          <path d="M 440 120 L 510 110 L 540 160 L 490 200 L 440 180 Z" />
          {/* Africa */}
          <path d="M 450 220 L 530 220 L 560 310 L 530 430 L 470 380 L 440 280 Z" />
          {/* Middle East & Arabian Peninsula */}
          <path d="M 525 210 L 575 220 L 585 275 L 545 280 Z" />
          {/* India (Hub Focus - highlighted in premium cyan tint) */}
          <path
            d="M 605 235 L 665 240 L 685 270 L 645 350 L 610 290 Z"
            fill="#123254"
            stroke="#00D4FF"
            strokeWidth="1.5"
            strokeOpacity="0.7"
          />
          {/* East Asia & China */}
          <path d="M 670 160 L 790 150 L 820 230 L 750 280 L 690 240 Z" />
          {/* Southeast Asia */}
          <path d="M 720 290 L 760 310 L 740 370 L 700 340 Z" />
          {/* Australia */}
          <path d="M 790 380 L 870 390 L 860 470 L 780 450 Z" />
        </g>

        {/* TRADE ROUTES (Curved Great Circle SVG Paths) */}
        {/* Route 1: India (Nhava Sheva/Mundra: 635, 290) -> Middle East (Jebel Ali/Dubai: 565, 255) */}
        <path
          id="route-ind-me"
          d="M 635 290 Q 595 260 565 255"
          stroke="url(#routeCyan)"
          strokeWidth="2.5"
          fill="none"
          strokeDasharray="6 4"
          className="animate-[dash_8s_linear_infinite]"
        />

        {/* Route 2: Middle East (Jebel Ali: 565, 255) -> Red Sea/Suez -> Europe (Rotterdam: 470, 155) */}
        <path
          id="route-me-eu"
          d="M 565 255 Q 520 240 470 155"
          stroke="url(#routeCyan)"
          strokeWidth="2"
          fill="none"
          strokeDasharray="6 4"
          className="animate-[dash_10s_linear_infinite]"
        />

        {/* Route 3: India (JNPT: 635, 290) -> Direct Ocean Corridor to Rotterdam (Europe) */}
        <path
          id="route-ind-eu"
          d="M 635 290 Q 520 210 470 155"
          stroke="url(#routeGold)"
          strokeWidth="2"
          fill="none"
          strokeDasharray="7 5"
          opacity="0.8"
          className="animate-[dash_12s_linear_infinite]"
        />

        {/* Route 4: India (JNPT: 635, 290) -> Southeast Asia (Singapore: 730, 335) */}
        <path
          id="route-ind-sea"
          d="M 635 290 Q 690 325 730 335"
          stroke="url(#routeCyan)"
          strokeWidth="2.5"
          fill="none"
          strokeDasharray="6 4"
          className="animate-[dash_9s_linear_infinite]"
        />

        {/* Route 5: Singapore (730, 335) -> East Asia (Shanghai: 785, 220) */}
        <path
          id="route-sea-ea"
          d="M 730 335 Q 770 280 785 220"
          stroke="url(#routeCyan)"
          strokeWidth="2"
          fill="none"
          strokeDasharray="5 4"
          opacity="0.7"
          className="animate-[dash_11s_linear_infinite]"
        />

        {/* Route 6: Europe (Rotterdam: 470, 155) -> North America (New York: 215, 175) */}
        <path
          id="route-eu-na"
          d="M 470 155 Q 330 130 215 175"
          stroke="url(#routeCyan)"
          strokeWidth="2"
          fill="none"
          strokeDasharray="8 5"
          opacity="0.7"
          className="animate-[dash_14s_linear_infinite]"
        />

        {/* Route 7: India (JNPT: 635, 290) -> East Africa (Mombasa: 520, 350) */}
        <path
          id="route-ind-afr"
          d="M 635 290 Q 570 330 520 350"
          stroke="url(#routeGold)"
          strokeWidth="2"
          fill="none"
          strokeDasharray="6 4"
          opacity="0.75"
          className="animate-[dash_10s_linear_infinite]"
        />

        {/* ANIMATED CARGO AIRCRAFT 1 (India to Europe Air Freight) */}
        <g>
          <animateMotion
            dur="9s"
            repeatCount="indefinite"
            rotate="auto"
            path="M 635 290 Q 520 210 470 155"
          />
          {/* Airplane Silhouette */}
          <g transform="translate(-10, -10) scale(0.9)" fill="#00D4FF" filter="url(#glowFilter)">
            <path d="M 12 2 L 14 8 L 22 10 L 22 13 L 14 12 L 13 18 L 16 20 L 16 22 L 12 21 L 8 22 L 8 20 L 11 18 L 10 12 L 2 13 L 2 10 L 10 8 Z" />
          </g>
        </g>

        {/* ANIMATED CARGO AIRCRAFT 2 (India to Singapore Express) */}
        <g>
          <animateMotion
            dur="7s"
            repeatCount="indefinite"
            rotate="auto"
            path="M 635 290 Q 690 325 730 335"
          />
          <g transform="translate(-8, -8) scale(0.8)" fill="#F59E0B" filter="url(#glowFilter)">
            <path d="M 12 2 L 14 8 L 22 10 L 22 13 L 14 12 L 13 18 L 16 20 L 16 22 L 12 21 L 8 22 L 8 20 L 11 18 L 10 12 L 2 13 L 2 10 L 10 8 Z" />
          </g>
        </g>

        {/* ANIMATED CONTAINER SHIP 1 (India to Middle East - Maritime Tanker / Flexitank Vessel) */}
        <g>
          <animateMotion
            dur="14s"
            repeatCount="indefinite"
            rotate="auto"
            path="M 635 290 Q 595 260 565 255"
          />
          {/* Cargo Vessel Graphic */}
          <g transform="translate(-14, -8) scale(0.85)" fill="#38BDF8" stroke="#080E1E" strokeWidth="0.8">
            <path d="M 2 12 L 6 6 H 24 L 28 12 C 22 14 18 14 14 12 C 10 10 6 10 2 12 Z" />
            <rect x="7" y="3" width="4" height="3" fill="#F59E0B" />
            <rect x="12" y="3" width="4" height="3" fill="#00D4FF" />
            <rect x="17" y="3" width="4" height="3" fill="#F59E0B" />
            <rect x="22" y="1" width="4" height="5" fill="#FFFFFF" />
          </g>
        </g>

        {/* ANIMATED CONTAINER SHIP 2 (Middle East to Rotterdam / Europe) */}
        <g>
          <animateMotion
            dur="18s"
            repeatCount="indefinite"
            rotate="auto"
            path="M 565 255 Q 520 240 470 155"
          />
          <g transform="translate(-14, -8) scale(0.8)" fill="#38BDF8" stroke="#080E1E" strokeWidth="0.8">
            <path d="M 2 12 L 6 6 H 24 L 28 12 C 22 14 18 14 14 12 C 10 10 6 10 2 12 Z" />
            <rect x="7" y="3" width="4" height="3" fill="#F59E0B" />
            <rect x="12" y="3" width="4" height="3" fill="#00D4FF" />
            <rect x="17" y="3" width="4" height="3" fill="#F59E0B" />
            <rect x="22" y="1" width="4" height="5" fill="#FFFFFF" />
          </g>
        </g>

        {/* TRADE HUBS & BEACONS */}
        {/* 1. PRIMARY HUB: Nhava Sheva (JNPT Mumbai) & Mundra - INDIA */}
        <g transform="translate(635, 290)">
          {/* Pulsing Radar Ring 1 */}
          <circle cx="0" cy="0" r="18" fill="none" stroke="#00D4FF" strokeWidth="1.2" opacity="0.6">
            <animate attributeName="r" values="6;26" dur="2.5s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.8;0" dur="2.5s" repeatCount="indefinite" />
          </circle>
          {/* Pulsing Radar Ring 2 */}
          <circle cx="0" cy="0" r="10" fill="none" stroke="#F59E0B" strokeWidth="1.2" opacity="0.8">
            <animate attributeName="r" values="3;16" dur="2.5s" begin="1s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.9;0" dur="2.5s" begin="1s" repeatCount="indefinite" />
          </circle>
          {/* Central Beacon Node */}
          <circle cx="0" cy="0" r="5" fill="#00D4FF" filter="url(#glowFilter)" />
          <circle cx="0" cy="0" r="2.5" fill="#FFFFFF" />
          {/* Label Pill */}
          <g transform="translate(10, -18)">
            <rect x="0" y="0" width="130" height="22" rx="4" fill="#0A162D" stroke="#00D4FF" strokeWidth="1" />
            <text x="8" y="14" fill="#00D4FF" fontSize="10" fontWeight="700" fontFamily="sans-serif">
              INDIA HUB (JNPT/MUNDRA)
            </text>
          </g>
        </g>

        {/* 2. HUB: Jebel Ali / Dubai - UAE */}
        <g transform="translate(565, 255)">
          <circle cx="0" cy="0" r="10" fill="none" stroke="#38BDF8" strokeWidth="1" opacity="0.4">
            <animate attributeName="r" values="4;14" dur="3s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.6;0" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle cx="0" cy="0" r="3.5" fill="#38BDF8" />
          <g transform="translate(-90, -15)">
            <rect x="0" y="0" width="82" height="18" rx="3" fill="#0A162D" stroke="#1E3A5F" strokeWidth="0.8" />
            <text x="6" y="12" fill="#94A3B8" fontSize="8.5" fontWeight="600" fontFamily="sans-serif">
              JEBEL ALI (UAE)
            </text>
          </g>
        </g>

        {/* 3. HUB: Rotterdam - EUROPE */}
        <g transform="translate(470, 155)">
          <circle cx="0" cy="0" r="10" fill="none" stroke="#38BDF8" strokeWidth="1" opacity="0.4">
            <animate attributeName="r" values="4;14" dur="3.2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.6;0" dur="3.2s" repeatCount="indefinite" />
          </circle>
          <circle cx="0" cy="0" r="3.5" fill="#38BDF8" />
          <g transform="translate(-100, -15)">
            <rect x="0" y="0" width="92" height="18" rx="3" fill="#0A162D" stroke="#1E3A5F" strokeWidth="0.8" />
            <text x="6" y="12" fill="#94A3B8" fontSize="8.5" fontWeight="600" fontFamily="sans-serif">
              ROTTERDAM (EU)
            </text>
          </g>
        </g>

        {/* 4. HUB: Singapore - SE ASIA */}
        <g transform="translate(730, 335)">
          <circle cx="0" cy="0" r="10" fill="none" stroke="#38BDF8" strokeWidth="1" opacity="0.4">
            <animate attributeName="r" values="4;14" dur="2.8s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.6;0" dur="2.8s" repeatCount="indefinite" />
          </circle>
          <circle cx="0" cy="0" r="3.5" fill="#38BDF8" />
          <g transform="translate(10, 5)">
            <rect x="0" y="0" width="85" height="18" rx="3" fill="#0A162D" stroke="#1E3A5F" strokeWidth="0.8" />
            <text x="6" y="12" fill="#94A3B8" fontSize="8.5" fontWeight="600" fontFamily="sans-serif">
              SINGAPORE (SEA)
            </text>
          </g>
        </g>

        {/* 5. HUB: New York - USA */}
        <g transform="translate(215, 175)">
          <circle cx="0" cy="0" r="3.5" fill="#94A3B8" />
          <g transform="translate(-85, -15)">
            <rect x="0" y="0" width="80" height="18" rx="3" fill="#0A162D" stroke="#1E3A5F" strokeWidth="0.8" />
            <text x="6" y="12" fill="#64748B" fontSize="8.5" fontWeight="600" fontFamily="sans-serif">
              NEW YORK (US)
            </text>
          </g>
        </g>
      </svg>

      {/* Floating Real-time Trade Telemetry Chips (Overlay) */}
      <div className="absolute top-3 left-3 sm:top-5 sm:left-5 flex flex-col gap-2 z-20 pointer-events-none">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#080E1E]/90 border border-trade-cyan/40 backdrop-blur-md shadow-lg text-[11px] font-mono text-trade-cyan">
          <span className="w-2 h-2 rounded-full bg-trade-cyan animate-ping" />
          <span>GLOBAL CORRIDORS: ACTIVE</span>
        </div>
        <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#080E1E]/80 border border-amber-500/30 backdrop-blur-md text-[11px] font-mono text-amber-400">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          <span>LAUNCH COMMODITY: GROUNDNUT OIL (FCL &amp; FLEXITANKS)</span>
        </div>
      </div>

      <div className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 flex items-center gap-2 z-20 pointer-events-none">
        <div className="px-3 py-1.5 rounded-lg bg-[#080E1E]/90 border border-slate-700 backdrop-blur-md text-[10px] sm:text-[11px] font-mono text-slate-300">
          <span>GATEWAYS: JNPT (INNSA) | MUNDRA (INMUN)</span>
        </div>
      </div>
    </div>
  );
}
