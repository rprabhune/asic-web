"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/siteConfig";
import AsicTradeLinkLogo from "./AsicTradeLinkLogo";
import { Phone, Mail, Menu, X, ArrowRight, ChevronRight } from "lucide-react";

export default function Header() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // On the Home page, the hero contains the unified top bar.
  // The header appears as a sticky bar ONLY when scrolled down on the home page,
  // or permanently on all other pages (/about, /services, /products, etc.)
  const shouldRenderHeader = !isHomePage || scrolled;

  return (
    <>
      {/* Top Utility Contact Bar (Shown on non-home pages or when scrolled) */}
      {shouldRenderHeader && (
        <div className="bg-[#050914] text-slate-300 text-xs border-b border-slate-800/80 py-2 hidden md:block">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-2 text-slate-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
                Global Trading &amp; Merchant Sourcing from India
              </span>
              <span className="text-slate-600">|</span>
              <span className="text-slate-400">
                Corridors: Middle East • Europe • SE Asia • Africa • Americas
              </span>
            </div>

            <div className="flex items-center gap-6 font-medium">
              <a
                href={siteConfig.contact.phoneTel}
                className="inline-flex items-center gap-1.5 hover:text-trade-cyan transition-colors"
                title="Call ASIC Tradelink"
              >
                <Phone className="w-3.5 h-3.5 text-trade-cyan" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>
              <span className="text-slate-700">|</span>
              <a
                href={siteConfig.contact.emailMailto}
                className="inline-flex items-center gap-1.5 hover:text-trade-cyan transition-colors"
                title="Email ASIC Tradelink"
              >
                <Mail className="w-3.5 h-3.5 text-trade-cyan" />
                <span>{siteConfig.contact.email}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Main Navigation Header */}
      {shouldRenderHeader && (
        <header
          className={`sticky top-0 z-50 transition-all duration-300 bg-[#080E1E]/95 backdrop-blur-md shadow-xl border-b border-trade-border ${
            isHomePage ? "animate-fadeIn" : ""
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
            {/* Brand Logo */}
            <div className="flex items-center">
              <AsicTradeLinkLogo variant="dark" />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {siteConfig.navigation.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all relative ${
                      isActive
                        ? "text-trade-cyan bg-sky-950/40 border border-sky-800/50"
                        : "text-slate-200 hover:text-white hover:bg-slate-800/50"
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      {item.title}
                      {item.badge && (
                        <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40">
                          {item.badge}
                        </span>
                      )}
                    </span>
                  </Link>
                );
              })}
            </nav>

            {/* Right Action CTA */}
            <div className="hidden sm:flex items-center gap-3">
              <Link
                href="/contact?type=quote"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-trade-blue hover:from-sky-400 hover:to-sky-600 text-white text-sm font-bold shadow-lg shadow-sky-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-trade-cyan"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation Drawer */}
          {mobileMenuOpen && (
            <div className="lg:hidden bg-[#0A1224] border-b border-trade-border px-4 pt-3 pb-6 space-y-3 animate-fadeIn">
              <nav className="flex flex-col space-y-1">
                {siteConfig.navigation.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold ${
                        isActive
                          ? "text-trade-cyan bg-sky-950/60 border border-sky-800/40"
                          : "text-slate-200 hover:bg-slate-800/60"
                      }`}
                    >
                      <span>{item.title}</span>
                      {item.badge ? (
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40">
                          {item.badge}
                        </span>
                      ) : (
                        <ChevronRight className="w-4 h-4 text-slate-500" />
                      )}
                    </Link>
                  );
                })}
              </nav>

              {/* Mobile Contact Quick Links */}
              <div className="pt-3 border-t border-slate-800 space-y-2 text-xs">
                <a
                  href={siteConfig.contact.phoneTel}
                  className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-900/80 text-slate-200 hover:text-trade-cyan border border-slate-800"
                >
                  <Phone className="w-4 h-4 text-trade-cyan shrink-0" />
                  <span>Call: {siteConfig.contact.phoneDisplay}</span>
                </a>
                <a
                  href={siteConfig.contact.emailMailto}
                  className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-900/80 text-slate-200 hover:text-trade-cyan border border-slate-800"
                >
                  <Mail className="w-4 h-4 text-trade-cyan shrink-0" />
                  <span>Email: {siteConfig.contact.email}</span>
                </a>
                <Link
                  href="/contact?type=quote"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-trade-blue text-white font-bold text-center mt-2 shadow-md"
                >
                  <span>Request B2B Quotation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )}
        </header>
      )}
    </>
  );
}
