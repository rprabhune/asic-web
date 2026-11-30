import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import {
  Globe2,
  ShieldCheck,
  Target,
  Compass,
  Building2,
  CheckCircle2,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | ASIC Tradelink Private Limited",
  description:
    "Learn about ASIC Tradelink Private Limited, our corporate vision, mission, merchant trading philosophy, and Indian B2B sourcing capabilities.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Header */}
      <section className="bg-[#080E1E] text-white py-16 sm:py-20 border-b border-trade-border relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950/80 border border-sky-800/60 text-trade-cyan text-xs font-semibold mb-4">
              <Globe2 className="w-3.5 h-3.5" />
              <span>Corporate Profile &amp; Governance</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              About ASIC Tradelink
            </h1>
            <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
              An India-based trading, sourcing, and distribution enterprise dedicated to connecting high-capacity manufacturers and suppliers with discerning global institutional buyers.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-xs font-medium text-slate-300">
              <div className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800">
                Brand: <span className="text-white font-bold">{siteConfig.company.brandName}</span>
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800">
                Slogan: <span className="text-trade-cyan font-bold">“{siteConfig.company.slogan}”</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Heritage & Introduction */}
      <section className="py-16 sm:py-20 bg-white text-slate-900 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold text-sky-600 uppercase tracking-widest">
                Our Corporate Identity
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Built on Trust, Reliable Partnerships &amp; Professional Trade Execution
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                ASIC Tradelink operates as an independent international merchant trading and global B2B sourcing company. Headquartered in Pune, Maharashtra, we bridge the gap between India&apos;s rich agrarian and manufacturing clusters and cross-border commercial demand.
              </p>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                As part of our corporate foundation, we inherit the rigorous engineering and project management discipline of the ASIC India Group (ASIC Networking Services). In an international trade landscape often clouded by intermediary layers and delivery volatility, we offer straightforward commercial integrity, transparent contract structuring, and dependable quality oversight.
              </p>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-sky-600" />
                  Corporate Structure &amp; Group Heritage
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  ASIC Tradelink Private Limited operates in tandem with ASIC Networking Services (OPC) Private Limited, leveraging established corporate compliance frameworks, registered headquarters in Pune, and institutional governance.
                </p>
                <div className="pt-1">
                  <a
                    href="https://asicindia.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-sky-600 hover:text-sky-800 inline-flex items-center gap-1"
                  >
                    <span>Visit ASIC India Group Portal</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              {/* Vision Card */}
              <div className="p-8 rounded-2xl bg-gradient-to-br from-[#080E1E] to-[#111F3D] text-white border border-slate-800 shadow-xl space-y-4">
                <div className="p-3 rounded-xl bg-sky-950/80 border border-sky-800 text-trade-cyan inline-block">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Our Business Vision</h3>
                <p className="text-slate-300 text-sm leading-relaxed italic">
                  &ldquo;{siteConfig.company.vision}&rdquo;
                </p>
              </div>

              {/* Mission Card */}
              <div className="p-8 rounded-2xl bg-gradient-to-br from-[#0A1832] to-[#0F244C] text-white border border-slate-800 shadow-xl space-y-4">
                <div className="p-3 rounded-xl bg-amber-950/80 border border-amber-800 text-amber-400 inline-block">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">Our Business Mission</h3>
                <p className="text-slate-300 text-sm leading-relaxed italic">
                  &ldquo;{siteConfig.company.mission}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Objectives */}
      <section className="py-16 sm:py-20 bg-slate-50 text-slate-900 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-xs font-bold text-sky-600 uppercase tracking-widest mb-2 inline-block">
              Institutional Direction
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Our Core Business Objectives
            </h2>
            <p className="mt-3 text-slate-600 text-sm leading-relaxed">
              How we create measurable, repeatable value for overseas buyers and domestic manufacturing partners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Reliable Global Network",
                desc: "Develop an enduring network of audited manufacturers, suppliers, and institutional business partners across global trading corridors.",
              },
              {
                title: "Verified Commercial Products",
                desc: "Identify and trade in commercially viable products across agricultural commodities, edible oils, and specialized ingredients.",
              },
              {
                title: "B2B Sourcing Assignments",
                desc: "Undertake tailored sourcing mandates for domestic and overseas businesses, matching precise buyer parameters with verified factory capacity.",
              },
              {
                title: "Strict Regulatory Compliance",
                desc: "Maintain zero tolerance on product quality, laboratory testing, phytosanitary requirements, and customs documentation standards.",
              },
              {
                title: "Exclusive Representation",
                desc: "Explore exclusive distribution, private label OEM packaging, and brand representation partnerships in target international jurisdictions.",
              },
              {
                title: "Geographical Market Expansion",
                desc: "Continuously evaluate emerging commercial corridors across the GCC/Middle East, Europe, Southeast Asia, East Africa, and North America.",
              },
            ].map((obj, i) => (
              <div
                key={i}
                className="p-6 rounded-xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition space-y-3"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-sky-600 shrink-0" />
                  <h3 className="font-bold text-slate-900 text-base">{obj.title}</h3>
                </div>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{obj.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commercial Transparency Note */}
      <section className="py-16 bg-[#080E1E] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950/80 border border-sky-800 text-trade-cyan text-xs font-semibold">
            <ShieldCheck className="w-4 h-4" />
            <span>Commercial Transparency &amp; Inquiry Policy</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Ready to Explore Trade Opportunities?
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            All commercial specifications, FOB/CIF pricing, laboratory certificates of analysis, and sample evaluations are issued directly via our trade desk upon receipt of a formal quotation request.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/contact?type=quote"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-trade-blue hover:from-sky-400 hover:to-sky-600 text-white font-bold text-sm shadow-xl transition"
            >
              Request Commercial Quotation
            </Link>
            <Link
              href="/products/groundnut-oil"
              className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 transition"
            >
              View Launch Product (Groundnut Oil)
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
