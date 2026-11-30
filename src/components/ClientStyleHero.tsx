"use client";

import React, { useState } from "react";
import Link from "next/link";
import ServiceIcon from "./ServiceIcons";
import { ArrowRight, Sparkles, Menu, X } from "lucide-react";

export default function ClientStyleHero() {
  const [activeHub, setActiveHub] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const topServices = [
    { name: "Import", icon: "import" as const, href: "/services#merchant-exports" },
    { name: "Export", icon: "export" as const, href: "/services#merchant-exports" },
    { name: "Merchant Trading", icon: "merchant-trading" as const, href: "/services#merchant-exports" },
    { name: "Distribution", icon: "distribution" as const, href: "/services#trade-coordination" },
    { name: "B2B Sourcing", icon: "b2b-sourcing" as const, href: "/services#b2b-sourcing" },
  ];

  // Key Trade Hubs positioned on exact 1024x576 HD coordinates
  const hubs = [
    {
      id: "india",
      name: "India (Nhava Sheva / Mundra)",
      role: "Primary Export Gateway & Sourcing Hub",
      x: 745,
      y: 216,
      isPrimary: true,
    },
    {
      id: "europe",
      name: "Rotterdam (Europe)",
      role: "EU Distribution Gateway",
      x: 503,
      y: 185,
    },
    {
      id: "us-east",
      name: "New York (US East)",
      role: "North American Atlantic Corridor",
      x: 247,
      y: 226,
    },
    {
      id: "us-west",
      name: "Los Angeles (US West)",
      role: "Pacific Trade Hub",
      x: 137,
      y: 236,
    },
    {
      id: "east-asia",
      name: "Shanghai / Tokyo",
      role: "Asia-Pacific Regional Hub",
      x: 825,
      y: 254,
    },
    {
      id: "australia",
      name: "Sydney (Australia)",
      role: "Oceania Distribution",
      x: 914,
      y: 382,
    },
    {
      id: "africa",
      name: "Durban / Mombasa (Africa)",
      role: "East African Maritime Corridor",
      x: 548,
      y: 395,
    },
    {
      id: "south-america",
      name: "Santos (South America)",
      role: "South American Commercial Route",
      x: 328,
      y: 369,
    },
  ];

  return (
    <section className="relative w-full bg-[#030712] text-white overflow-hidden border-b border-trade-border">
      {/* ========================================================
          1. HD HERO CANVAS (1024 x 576 NATIVE 16:9 RATIO)
      ======================================================== */}
      <div className="relative w-full max-w-[1600px] mx-auto aspect-[16/9] max-h-[820px] select-none overflow-hidden">
        {/* High-Definition Reference Artwork */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero-trade-hd.jpg"
          alt="ASIC Trade Link Global Network"
          className="w-full h-full object-cover object-center block pointer-events-none"
        />

        {/* ======================================================
            THE SINGLE UNIFIED TOP BAR
            (Logo + 5 Services + Navigation + Quote Button)
        ====================================================== */}
        <div className="absolute top-[2%] left-[2.5%] right-[2.5%] z-30 flex items-center justify-between pointer-events-auto">
          {/* Left: ASIC Trade Link Official Brand Logo */}
          <Link href="/" className="inline-block group focus:outline-none shrink-0" aria-label="ASIC Trade Link Home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/asic-tradelink-logo.png"
              alt="ASIC Trade Link Pvt. Ltd."
              className="h-10 sm:h-12 md:h-14 lg:h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_2px_14px_rgba(0,212,255,0.4)]"
            />
          </Link>

          {/* Center: The 5 Service Icons in a Row */}
          <div className="hidden sm:flex items-center gap-2 md:gap-3 lg:gap-5">
            <div className="w-px h-8 bg-slate-700/60 mr-1" />

            {topServices.map((svc) => (
              <Link
                key={svc.name}
                href={svc.href}
                className="group flex flex-col items-center text-center p-1 rounded-xl hover:bg-sky-950/40 transition-all duration-300"
              >
                <div className="p-1 sm:p-1.5 rounded-xl bg-slate-900/60 border border-sky-900/40 text-trade-cyan group-hover:text-white group-hover:border-trade-cyan group-hover:scale-110 transition-all shadow-md">
                  <ServiceIcon name={svc.icon} size={20} className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-trade-cyan group-hover:text-white" />
                </div>
                <span className="mt-1 text-[8px] sm:text-[11px] font-semibold text-slate-300 group-hover:text-trade-cyan transition-colors whitespace-nowrap">
                  {svc.name}
                </span>
              </Link>
            ))}
          </div>

          {/* Right: Quick Page Links + Quote CTA */}
          <div className="flex items-center gap-2 lg:gap-4 shrink-0">
            <div className="hidden xl:flex items-center gap-1 text-xs font-semibold text-slate-300">
              <Link href="/about" className="px-2.5 py-1.5 rounded-lg hover:text-white hover:bg-slate-800/60 transition">
                About Us
              </Link>
              <Link href="/products" className="px-2.5 py-1.5 rounded-lg hover:text-white hover:bg-slate-800/60 transition">
                Products
              </Link>
              <Link href="/products/groundnut-oil" className="px-2.5 py-1.5 rounded-lg text-amber-400 hover:text-amber-300 hover:bg-slate-800/60 transition font-bold">
                Groundnut Oil
              </Link>
              <Link href="/contact" className="px-2.5 py-1.5 rounded-lg hover:text-white hover:bg-slate-800/60 transition">
                Contact
              </Link>
            </div>

            <Link
              href="/contact?type=quote"
              className="px-3.5 py-2 sm:px-4 sm:py-2 rounded-xl bg-gradient-to-r from-sky-500 to-trade-blue hover:from-sky-400 hover:to-sky-600 text-white font-bold text-xs shadow-lg shadow-sky-500/20 transition-all hover:scale-105 inline-flex items-center gap-1.5"
            >
              <span>Request Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-1.5 rounded-lg bg-slate-900/80 border border-slate-700 text-slate-300 hover:text-white"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-Out Drawer when Hamburger toggled */}
        {mobileMenuOpen && (
          <div className="absolute top-[16%] left-4 right-4 z-40 bg-[#0A1224] border border-trade-border rounded-2xl p-5 shadow-2xl space-y-4 animate-fadeIn pointer-events-auto">
            <div className="grid grid-cols-5 gap-2 pb-3 border-b border-slate-800 text-center">
              {topServices.map((svc) => (
                <Link
                  key={svc.name}
                  href={svc.href}
                  className="flex flex-col items-center p-1"
                >
                  <div className="p-1.5 rounded-lg bg-slate-900 border border-slate-700 text-trade-cyan">
                    <ServiceIcon name={svc.icon} size={18} />
                  </div>
                  <span className="text-[9px] text-slate-300 font-medium mt-1 truncate w-full">{svc.name}</span>
                </Link>
              ))}
            </div>

            <div className="flex flex-col space-y-1 text-sm font-semibold">
              <Link href="/" className="px-3 py-2 rounded-lg text-trade-cyan bg-sky-950/60">Home</Link>
              <Link href="/about" className="px-3 py-2 rounded-lg text-slate-200 hover:bg-slate-800">About Us</Link>
              <Link href="/services" className="px-3 py-2 rounded-lg text-slate-200 hover:bg-slate-800">5 Service Pillars</Link>
              <Link href="/products" className="px-3 py-2 rounded-lg text-slate-200 hover:bg-slate-800">Products Catalog</Link>
              <Link href="/products/groundnut-oil" className="px-3 py-2 rounded-lg text-amber-400 hover:bg-slate-800">Groundnut Oil (Launch Focus)</Link>
              <Link href="/contact" className="px-3 py-2 rounded-lg text-slate-200 hover:bg-slate-800">Contact Us</Link>
            </div>
          </div>
        )}

        {/* ======================================================
            SVG ANIMATIONS (Layered over the Earth & Routes)
        ====================================================== */}
        <svg
          viewBox="0 0 1024 576"
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="streamCyanHD" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#0284C7" stopOpacity="0.4" />
            </linearGradient>

            <linearGradient id="streamGoldHD" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#FBBF24" stopOpacity="0.4" />
            </linearGradient>

            <linearGradient id="wakeGradHD" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#00D4FF" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Flowing animated dash strokes along the Great Circle Arcs */}
          {/* Europe to India Corridor */}
          <path
            d="M 503 185 Q 625 155 745 216"
            stroke="url(#streamCyanHD)"
            strokeWidth="2.2"
            strokeDasharray="9 7"
            className="anim-trade-dash-1 drop-shadow-[0_0_6px_rgba(0,212,255,0.7)]"
          />

          {/* India to East Asia Corridor */}
          <path
            d="M 745 216 Q 785 195 825 254"
            stroke="url(#streamGoldHD)"
            strokeWidth="2.2"
            strokeDasharray="8 6"
            className="anim-trade-dash-2 drop-shadow-[0_0_6px_rgba(245,158,11,0.7)]"
          />

          {/* US East to Europe Corridor */}
          <path
            d="M 247 226 Q 370 155 503 185"
            stroke="url(#streamCyanHD)"
            strokeWidth="2"
            strokeDasharray="9 7"
            className="anim-trade-dash-3 drop-shadow-[0_0_5px_rgba(0,212,255,0.6)]"
          />

          {/* US West to US East */}
          <path
            d="M 137 236 Q 190 185 247 226"
            stroke="url(#streamCyanHD)"
            strokeWidth="1.8"
            strokeDasharray="7 6"
            className="anim-trade-dash-4 drop-shadow-[0_0_5px_rgba(0,212,255,0.6)]"
          />

          {/* East Asia to Australia */}
          <path
            d="M 825 254 Q 870 300 914 382"
            stroke="url(#streamCyanHD)"
            strokeWidth="2"
            strokeDasharray="8 7"
            className="anim-trade-dash-5 drop-shadow-[0_0_5px_rgba(0,212,255,0.6)]"
          />

          {/* Animated Airplane Flying in Sky */}
          <g className="anim-plane-fly drop-shadow-[0_2px_10px_rgba(0,212,255,0.8)]">
            <g transform="scale(0.85)" fill="#FFFFFF">
              <path d="M 12 2 L 14 8 L 24 10 L 24 13 L 14 12 L 13 19 L 17 21 L 17 23 L 12 22 L 7 23 L 7 21 L 11 19 L 10 12 L 0 13 L 0 10 L 10 8 Z" />
              <circle cx="12" cy="22" r="3" fill="#00D4FF">
                <animate attributeName="opacity" values="1;0.3;1" dur="1.2s" repeatCount="indefinite" />
              </circle>
            </g>
          </g>

          {/* Animated Ships in Transit with Sea Wakes */}
          {/* Pacific Ship */}
          <g className="anim-ship-pacific">
            <path d="M -16 6 L 16 6" stroke="url(#wakeGradHD)" strokeWidth="2.8" strokeLinecap="round" className="anim-wake-pulse" />
            <path d="M 2 8 L 6 3 H 26 L 30 8 C 24 9.5 20 9.5 16 8 C 12 7 8 7 2 8 Z" fill="#38BDF8" stroke="#050B18" strokeWidth="0.8" />
            <rect x="7" y="1" width="4" height="2.5" fill="#F59E0B" />
            <rect x="12" y="1" width="4" height="2.5" fill="#00D4FF" />
            <rect x="17" y="1" width="4" height="2.5" fill="#F59E0B" />
            <rect x="22" y="-1" width="4" height="4.5" fill="#FFFFFF" />
          </g>

          {/* Indian Ocean Ship */}
          <g className="anim-ship-indian">
            <path d="M -16 6 L 16 6" stroke="url(#wakeGradHD)" strokeWidth="2.8" strokeLinecap="round" className="anim-wake-pulse" />
            <path d="M 2 8 L 6 3 H 26 L 30 8 C 24 9.5 20 9.5 16 8 C 12 7 8 7 2 8 Z" fill="#38BDF8" stroke="#050B18" strokeWidth="0.8" />
            <rect x="7" y="1" width="4" height="2.5" fill="#F59E0B" />
            <rect x="12" y="1" width="4" height="2.5" fill="#00D4FF" />
            <rect x="17" y="1" width="4" height="2.5" fill="#F59E0B" />
            <rect x="22" y="-1" width="4" height="4.5" fill="#FFFFFF" />
          </g>

          {/* East Asia Ship */}
          <g className="anim-ship-asia">
            <path d="M -16 6 L 16 6" stroke="url(#wakeGradHD)" strokeWidth="2.8" strokeLinecap="round" className="anim-wake-pulse" />
            <path d="M 2 8 L 6 3 H 26 L 30 8 C 24 9.5 20 9.5 16 8 C 12 7 8 7 2 8 Z" fill="#38BDF8" stroke="#050B18" strokeWidth="0.8" />
            <rect x="7" y="1" width="4" height="2.5" fill="#F59E0B" />
            <rect x="12" y="1" width="4" height="2.5" fill="#00D4FF" />
            <rect x="17" y="1" width="4" height="2.5" fill="#F59E0B" />
            <rect x="22" y="-1" width="4" height="4.5" fill="#FFFFFF" />
          </g>

          {/* Pulsing Trade Hub Beacons */}
          {hubs.map((hub) => (
            <g
              key={hub.id}
              transform={`translate(${hub.x}, ${hub.y})`}
              className="pointer-events-auto cursor-pointer"
              onMouseEnter={() => setActiveHub(hub.id)}
              onMouseLeave={() => setActiveHub(null)}
            >
              {hub.isPrimary ? (
                <>
                  <circle cx="0" cy="0" r="18" fill="none" stroke="#00D4FF" strokeWidth="1.8" opacity="0.7">
                    <animate attributeName="r" values="5;26" dur="2.2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.9;0" dur="2.2s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="0" cy="0" r="10" fill="none" stroke="#F59E0B" strokeWidth="1.5" opacity="0.8">
                    <animate attributeName="r" values="3;16" dur="2.2s" begin="0.8s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.9;0" dur="2.2s" begin="0.8s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="0" cy="0" r="5" fill="#00D4FF" />
                  <circle cx="0" cy="0" r="2.5" fill="#FFFFFF" />
                </>
              ) : (
                <>
                  <circle cx="0" cy="0" r="12" fill="none" stroke="#38BDF8" strokeWidth="1.2" opacity="0.5">
                    <animate attributeName="r" values="3;16" dur="2.8s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.7;0" dur="2.8s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="0" cy="0" r="3.5" fill="#38BDF8" />
                  <circle cx="0" cy="0" r="1.5" fill="#FFFFFF" />
                </>
              )}
            </g>
          ))}
        </svg>

        {/* Live Hover Tooltip for Trade Hubs */}
        {activeHub && (
          <div className="absolute bottom-6 left-6 z-30 pointer-events-none p-3 rounded-xl bg-[#080E1E]/95 border border-trade-cyan/60 backdrop-blur-md shadow-2xl animate-fadeIn text-xs">
            {(() => {
              const h = hubs.find((hub) => hub.id === activeHub);
              if (!h) return null;
              return (
                <div className="space-y-0.5">
                  <div className="font-bold text-white flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-trade-cyan animate-ping" />
                    <span>{h.name}</span>
                  </div>
                  <div className="text-[11px] text-slate-300 font-mono">{h.role}</div>
                </div>
              );
            })()}
          </div>
        )}
      </div>

      {/* ========================================================
          2. COMMERCIAL CONVERSION DESK (BELOW THE ARTWORK)
      ======================================================== */}
      <div className="relative z-30 bg-[#060D1E] border-t border-trade-border/80 py-6 sm:py-8 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left: Port Gateways & Sourcing Focus */}
            <div className="lg:col-span-4 space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950/80 border border-sky-800 text-trade-cyan text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Premier Indian Merchant Exporter</span>
              </div>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Direct factory sourcing, lab-certified quality coordination, and ocean freight logistics through primary gateway ports:
              </p>
              <div className="text-xs font-mono font-bold text-slate-200">
                Gateways: Nhava Sheva (JNPT) • Mundra Port
              </div>
            </div>

            {/* Center: Primary Launch Commodity Callout */}
            <div className="lg:col-span-5 p-4 rounded-2xl bg-gradient-to-r from-[#0C1935] to-[#122348] border border-amber-500/40 shadow-xl flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Exclusive Launch Product</span>
                </div>
                <h3 className="text-sm font-bold text-white">
                  Pure Export-Grade Groundnut Oil
                </h3>
                <p className="text-xs text-slate-300">
                  Cold-Pressed Virgin &amp; Refined Grade A • Flexitanks (24,000L) &amp; FCL
                </p>
              </div>

              <Link
                href="/products/groundnut-oil"
                className="shrink-0 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs shadow-lg transition-all hover:scale-105 inline-flex items-center gap-1.5"
              >
                <span>View Specs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Right: Primary Action Buttons */}
            <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link
                href="/contact?type=quote"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-sky-500 via-trade-blue to-sky-600 hover:from-sky-400 hover:to-sky-500 text-white font-bold text-sm shadow-xl shadow-sky-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Request B2B Quotation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/services"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-xs border border-slate-700/80 transition"
              >
                <span>Explore 5 Service Pillars</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
