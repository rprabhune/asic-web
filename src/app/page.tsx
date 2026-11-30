import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import ClientStyleHero from "@/components/ClientStyleHero";
import ServiceIcon from "@/components/ServiceIcons";
import InquiryForm from "@/components/InquiryForm";
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Boxes,
  Sparkles,
  ChevronRight,
} from "lucide-react";

export default function HomePage() {
  const launchProduct = siteConfig.products.launchProduct;

  return (
    <div className="flex flex-col min-h-screen">
      {/* ========================================================
          EXACT CLIENT HERO: ASIC Trade Link Branding, 5 Service Icons,
          Curved Earth Space Horizon, Animated Routes, Aircraft, Ships,
          and "Connecting Markets. Creating Trade Opportunities."
      ======================================================== */}
      <ClientStyleHero />

      {/* ========================================================
          VALUE PROPOSITION: Dual Business Models
      ======================================================== */}
      <section className="py-16 bg-[#0B1528] text-white border-b border-trade-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-xs font-bold text-trade-cyan uppercase tracking-widest mb-2">
              Our Core Operational Framework
            </h2>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Two Complementary Trade &amp; Sourcing Models
            </h3>
            <p className="mt-3 text-slate-300 text-sm leading-relaxed">
              Whether you are an overseas importer seeking verified Indian supply channels or a manufacturer looking to access international markets, ASIC Tradelink provides end-to-end commercial agility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {siteConfig.company.businessModels.map((model, idx) => (
              <div
                key={model.title}
                className="p-8 rounded-2xl bg-gradient-to-b from-[#101D38] to-[#0D1830] border border-trade-border/80 hover:border-trade-cyan/40 transition-all shadow-xl space-y-4"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-sky-950/80 border border-sky-800 text-trade-cyan font-bold text-lg">
                  0{idx + 1}
                </div>
                <h4 className="text-xl font-bold text-white">{model.title}</h4>
                <p className="text-slate-300 text-sm leading-relaxed">{model.desc}</p>
                <div className="pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-trade-cyan hover:underline"
                  >
                    <span>Read complete operational overview</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          LAUNCH PRODUCT SHOWCASE: Groundnut Oil
      ======================================================== */}
      <section className="py-20 bg-gradient-to-b from-[#080E1E] to-[#0B1528] text-white border-b border-trade-border relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Product Overview */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Primary Launch Product</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {launchProduct.name}
              </h2>
              <p className="text-amber-200/90 font-medium text-sm sm:text-base">
                {launchProduct.tagline}
              </p>

              <p className="text-slate-300 text-sm leading-relaxed">
                {launchProduct.shortDescription} Sourced directly from prime processing mills in the heart of India&apos;s peanut agricultural corridor, batch-tested for purity, free fatty acid limits, and aflatoxin compliance.
              </p>

              {/* Grades Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                  <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                    Grade 01
                  </div>
                  <h4 className="text-base font-bold text-white">Cold-Pressed Virgin (Kachi Ghani)</h4>
                  <p className="text-xs text-slate-300 leading-normal">
                    Mechanically extracted &lt;45°C. Retains natural rich aroma, golden hue, and natural antioxidants.
                  </p>
                  <div className="text-[11px] font-mono text-slate-400 pt-1">
                    FFA: Max 0.5% • Smoke: 160°C
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                  <div className="text-xs font-bold text-sky-400 uppercase tracking-wider">
                    Grade 02
                  </div>
                  <h4 className="text-base font-bold text-white">Refined Export Grade A (RBD)</h4>
                  <p className="text-xs text-slate-300 leading-normal">
                    Neutralized, bleached, and deodorized. Ultra-stable with high smoke point for food manufacturing.
                  </p>
                  <div className="text-[11px] font-mono text-slate-400 pt-1">
                    FFA: Max 0.1% • Smoke: 232°C (450°F)
                  </div>
                </div>
              </div>

              {/* Packaging Options highlight */}
              <div className="pt-2 flex flex-wrap gap-2 text-xs">
                <span className="px-3 py-1.5 rounded-lg bg-sky-950/60 border border-sky-800 text-sky-300 font-mono">
                  Flexitank: 21,000L - 24,000L
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-sky-950/60 border border-sky-800 text-sky-300 font-mono">
                  Drums: 200L / 210L
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-sky-950/60 border border-sky-800 text-sky-300 font-mono">
                  Tins: 15L / 15kg Net
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-sky-950/60 border border-sky-800 text-sky-300 font-mono">
                  PET: 1L &amp; 5L Consumer Bottles
                </span>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/products/groundnut-oil"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.02]"
                >
                  <span>View Technical Specs &amp; Analysis</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/contact?product=groundnut-oil"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 transition"
                >
                  <span>Request Oil Quotation</span>
                </Link>
              </div>
            </div>

            {/* Right: Technical Highlights Card */}
            <div className="lg:col-span-5">
              <div className="p-6 sm:p-8 rounded-2xl bg-[#0D1830] border border-trade-border shadow-2xl space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div>
                    <span className="text-xs font-mono text-slate-400">HS CODE: 1508.10 / 1508.90</span>
                    <h3 className="text-lg font-bold text-white">Commercial Trade Parameters</h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 font-mono text-xs font-bold">
                    EXPORT READY
                  </span>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between py-1.5 border-b border-slate-800/60">
                    <span className="text-slate-400">Primary Origin</span>
                    <span className="font-semibold text-white">Gujarat &amp; Maharashtra, India</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-b border-slate-800/60">
                    <span className="text-slate-400">Loading Ports</span>
                    <span className="font-semibold text-white">Nhava Sheva (JNPT) / Mundra</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-b border-slate-800/60">
                    <span className="text-slate-400">Minimum Order (MOQ)</span>
                    <span className="font-semibold text-white">1 x 20ft FCL Container</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-b border-slate-800/60">
                    <span className="text-slate-400">Aflatoxin Compliance</span>
                    <span className="font-semibold text-emerald-400">&lt;4 ppb / EU &amp; GCC Compliant</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-b border-slate-800/60">
                    <span className="text-slate-400">Lab Inspection</span>
                    <span className="font-semibold text-white">Third-Party (SGS / Geo-Chem / NABL)</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5">
                    <span className="text-slate-400">Sample Availability</span>
                    <span className="font-semibold text-trade-cyan">Available for Commercial Evaluation</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#080E1E] border border-slate-800 text-xs text-slate-300 space-y-1">
                  <div className="font-semibold text-white flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-trade-cyan" />
                    <span>Commercial Inquiry Hotline:</span>
                  </div>
                  <div className="flex items-center gap-3 pt-1">
                    <a href={siteConfig.contact.phoneTel} className="text-trade-cyan hover:underline font-mono">
                      {siteConfig.contact.phoneDisplay}
                    </a>
                    <span>•</span>
                    <a href={siteConfig.contact.emailMailto} className="text-trade-cyan hover:underline font-mono">
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          THE 5 CORE SERVICES
      ======================================================== */}
      <section className="py-20 bg-slate-50 text-slate-900 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-xs font-bold text-sky-600 uppercase tracking-widest mb-2 inline-block">
              Comprehensive Trade Facilitation
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Our Five Core Service Pillars
            </h2>
            <p className="mt-3 text-slate-600 text-base leading-relaxed">
              Every stage of your cross-border trade journey executed with institutional discipline, legal transparency, and rigorous operational control.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {siteConfig.services.map((service, idx) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3.5 rounded-xl bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white transition-colors duration-300">
                      <ServiceIcon name={service.iconName} size={32} />
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-400">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-sky-600 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {service.shortDesc}
                  </p>

                  <div className="space-y-2 mb-6">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Key Capabilities:
                    </div>
                    {service.keyBenefits.slice(0, 3).map((benefit, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <Link
                    href={`/services#${service.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-sky-800 transition"
                  >
                    <span>Read Workflow &amp; Engagement</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}

            {/* Sourcing Desk Card */}
            <div className="bg-gradient-to-br from-[#080E1E] to-[#122244] rounded-2xl p-8 border border-slate-800 text-white shadow-lg flex flex-col justify-between">
              <div>
                <div className="p-3.5 rounded-xl bg-sky-950/80 text-trade-cyan inline-block mb-6 border border-sky-800/60">
                  <Boxes className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  Custom Sourcing Representation
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  Need a dedicated procurement partner in India for a product category not currently listed? We coordinate factory audits, sample evaluation, and price negotiations on your behalf.
                </p>
                <div className="space-y-2 text-xs text-slate-300 mb-6">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-trade-cyan" />
                    <span>Non-disclosure &amp; exclusive agreements</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-trade-cyan" />
                    <span>Cost-plus transparent margins</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800">
                <Link
                  href="/contact?type=sourcing"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-white text-xs font-bold transition"
                >
                  <span>Commission a Sourcing Mandate</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          4-STEP TRADE EXECUTION PROTOCOL
      ======================================================== */}
      <section className="py-20 bg-white text-slate-900 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-xs font-bold text-sky-600 uppercase tracking-widest mb-2 inline-block">
              Structured Operations
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              End-to-End Trade Execution Workflow
            </h2>
            <p className="mt-3 text-slate-600 text-base leading-relaxed">
              From the initial manufacturer evaluation to Bill of Lading handover, our four-stage protocol guarantees commercial predictability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Scout & Verify",
                desc: "Identify certified Indian manufacturers, verify production credentials, and obtain representative laboratory test samples.",
              },
              {
                step: "02",
                title: "Negotiate & Structure",
                desc: "Secure competitive wholesale pricing, lock transparent Incoterms (FOB/CIF), and structure mutually aligned purchase contracts.",
              },
              {
                step: "03",
                title: "Quality & Packaging",
                desc: "Coordinate pre-shipment container inspections, accredited third-party lab testing, and tamper-proof export packaging.",
              },
              {
                step: "04",
                title: "Logistics & Clearance",
                desc: "Execute customs paperwork, port handling at JNPT or Mundra, ocean carrier booking, and express documentation dispatch.",
              },
            ].map((st) => (
              <div key={st.step} className="relative p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="text-3xl font-black text-sky-500 font-mono">
                  {st.step}
                </div>
                <h4 className="text-lg font-bold text-slate-900">{st.title}</h4>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          INQUIRY & QUOTATION FORM SECTION
      ======================================================== */}
      <section id="inquiry" className="py-20 bg-[#080E1E] text-white scroll-mt-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <InquiryForm />
        </div>
      </section>
    </div>
  );
}
