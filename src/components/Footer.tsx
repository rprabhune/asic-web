import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import AsicTradeLinkLogo from "./AsicTradeLinkLogo";
import { Phone, Mail, MapPin, Globe, Shield, ArrowUpRight, Clock } from "lucide-react";

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-[#050914] text-slate-400 border-t border-slate-800/80 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-slate-800/80">
          {/* Column 1 & 2: Brand & Corporate Background */}
          <div className="lg:col-span-2 space-y-4">
            <AsicTradeLinkLogo variant="dark" />
            <p className="text-slate-300 text-sm leading-relaxed max-w-sm pt-2">
              {siteConfig.company.description}
            </p>
            <div className="pt-2 text-xs text-slate-400 space-y-1">
              <p className="font-semibold text-slate-300">
                Slogan: <span className="text-trade-cyan font-normal">“{siteConfig.company.slogan}”</span>
              </p>
              <p className="text-slate-400">
                Corporate Heritage:{" "}
                <a
                  href="https://asicindia.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-400 hover:underline inline-flex items-center gap-0.5"
                >
                  ASIC India Group
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </p>
            </div>

            {/* Operating Mode Badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-700/80 text-[11px] font-mono text-slate-300">
                Merchant Exports
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-700/80 text-[11px] font-mono text-slate-300">
                Global B2B Sourcing
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-700/80 text-[11px] font-mono text-slate-300">
                Port Gateways: JNPT &amp; Mundra
              </span>
            </div>
          </div>

          {/* Column 3: The 5 Core Services */}
          <div className="space-y-3">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider">
              Trade Services
            </h3>
            <ul className="space-y-2 text-sm">
              {siteConfig.services.map((svc) => (
                <li key={svc.id}>
                  <Link
                    href={`/services#${svc.id}`}
                    className="hover:text-trade-cyan transition-colors"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Products & Trade */}
          <div className="space-y-3">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider">
              Products
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/products/groundnut-oil"
                  className="text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  Groundnut Oil (Launch)
                </Link>
              </li>
              <li>
                <Link
                  href="/products#grades"
                  className="hover:text-trade-cyan transition-colors"
                >
                  Cold-Pressed &amp; Refined
                </Link>
              </li>
              <li>
                <Link
                  href="/products#packaging"
                  className="hover:text-trade-cyan transition-colors"
                >
                  Flexitanks &amp; Bulk Packing
                </Link>
              </li>
              <li>
                <Link
                  href="/products#roadmap"
                  className="text-slate-500 hover:text-slate-400 transition-colors"
                >
                  Roadmap: Botanical Extracts
                </Link>
              </li>
              <li>
                <Link
                  href="/products#roadmap"
                  className="text-slate-500 hover:text-slate-400 transition-colors"
                >
                  Roadmap: Industrial Starches
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Contact & Corporate Office */}
          <div className="space-y-3">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider">
              Contact &amp; Office
            </h3>
            <div className="space-y-2.5 text-xs">
              <a
                href={siteConfig.contact.phoneTel}
                className="flex items-start gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-trade-cyan shrink-0 mt-0.5" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>

              <a
                href={siteConfig.contact.emailMailto}
                className="flex items-start gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-trade-cyan shrink-0 mt-0.5" />
                <span className="break-all">{siteConfig.contact.email}</span>
              </a>

              <div className="flex items-start gap-2 pt-1 text-slate-400">
                <MapPin className="w-4 h-4 text-trade-cyan shrink-0 mt-0.5" />
                <span className="leading-snug">
                  {siteConfig.contact.address.line1},{" "}
                  {siteConfig.contact.address.line2},{" "}
                  {siteConfig.contact.address.city},{" "}
                  {siteConfig.contact.address.state} {siteConfig.contact.address.pincode}, India
                </span>
              </div>

              <div className="flex items-start gap-2 pt-1 text-slate-500 text-[11px]">
                <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                <span>{siteConfig.contact.hours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {currentYear} {siteConfig.company.legalName}. All rights reserved. Registered under Indian Companies Act.
          </div>

          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-slate-300 transition-colors">
              About Us
            </Link>
            <Link href="/services" className="hover:text-slate-300 transition-colors">
              Trade Services
            </Link>
            <Link href="/contact" className="hover:text-slate-300 transition-colors">
              Inquiry
            </Link>
            <Link href="/sitemap.xml" className="hover:text-slate-300 transition-colors">
              Sitemap
            </Link>
            <Link href="/robots.txt" className="hover:text-slate-300 transition-colors">
              Robots.txt
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
