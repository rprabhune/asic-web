import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Package,
  Layers,
  Clock,
  CheckCircle2,
  Phone,
  Mail,
  ChevronRight,
} from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products & Commodities | ASIC Tradelink",
  description:
    "Explore ASIC Tradelink's export product portfolio. Featuring our launch export commodity Groundnut Oil, and upcoming roadmap sourcing categories.",
};

export default function ProductsPage() {
  const launchProduct = siteConfig.products.launchProduct;
  const roadmapProducts = siteConfig.products.roadmapProducts;

  return (
    <div className="flex flex-col min-h-screen">
      {/* Products Header */}
      <section className="bg-[#080E1E] text-white py-16 sm:py-20 border-b border-trade-border relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Export Portfolio &amp; Commodity Desk</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Export Products &amp; Sourcing Categories
            </h1>
            <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
              We focus on commercially viable commodities and industrial ingredients sourced directly from verified primary producers across India.
            </p>
          </div>
        </div>
      </section>

      {/* Primary Launch Product Showcase (Groundnut Oil) */}
      <section className="py-16 sm:py-20 bg-white text-slate-900 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#080E1E] to-[#122244] text-white border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                  <span>Exclusive Launch Product</span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {launchProduct.name}
                </h2>
                <p className="text-amber-200/90 font-medium text-sm sm:text-base">
                  {launchProduct.tagline}
                </p>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {launchProduct.fullDescription}
                </p>

                {/* Quick Spec Highlights */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
                    <span className="text-slate-400 block mb-0.5">Origin</span>
                    <span className="font-bold text-white">Gujarat &amp; Maharashtra</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
                    <span className="text-slate-400 block mb-0.5">Available Grades</span>
                    <span className="font-bold text-white">Cold-Pressed &amp; RBD</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
                    <span className="text-slate-400 block mb-0.5">Bulk Shipping</span>
                    <span className="font-bold text-white">Flexitank (24,000L)</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
                    <span className="text-slate-400 block mb-0.5">Dispatch Ports</span>
                    <span className="font-bold text-white">JNPT &amp; Mundra</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-4">
                  <Link
                    href="/products/groundnut-oil"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm shadow-xl transition hover:scale-[1.02]"
                  >
                    <span>View Groundnut Oil Specifications &amp; Grades</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    href="/contact?product=groundnut-oil"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 transition"
                  >
                    <span>Request Quotation</span>
                  </Link>
                </div>
              </div>

              {/* Right column: Badges */}
              <div className="lg:col-span-4 bg-slate-900/90 rounded-2xl p-6 border border-slate-800 space-y-4 text-xs">
                <h3 className="font-bold text-white text-sm pb-2 border-b border-slate-800 uppercase tracking-wider">
                  Quality &amp; Supply Assurances
                </h3>
                <div className="flex items-start gap-2.5 text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Full batch Certificate of Analysis (CoA) provided prior to vessel loading.</span>
                </div>
                <div className="flex items-start gap-2.5 text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Aflatoxin parameters strictly monitored to meet EU and GCC standards.</span>
                </div>
                <div className="flex items-start gap-2.5 text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Third-party surveyor inspection (SGS / Geo-Chem) available on buyer request.</span>
                </div>
                <div className="flex items-start gap-2.5 text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Flexible container stuffing: Flexitanks, 200L drums, 15L tins, or retail PET bottles.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Expansion Roadmap */}
      <section id="roadmap" className="py-20 bg-slate-50 text-slate-900 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-200 text-slate-700 text-xs font-semibold mb-3">
              <Clock className="w-3.5 h-3.5" />
              <span>Future Sourcing Pipeline</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Commodity Roadmap (In Development)
            </h2>
            <p className="mt-2 text-slate-600 text-sm leading-relaxed">
              In accordance with our merchant trading mandate, we are actively auditing supply chains and structuring long-term procurement partnerships across these high-demand categories.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {roadmapProducts.map((cat) => (
              <div
                key={cat.id}
                className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
                      {cat.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-amber-50 text-amber-700 border border-amber-200 text-[11px] font-semibold">
                      {cat.status}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-2">{cat.name}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {cat.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                      Target Commodities / Raw Materials:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {cat.items.map((item, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <Link
                    href={`/contact?roadmap=${encodeURIComponent(cat.name)}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-sky-800 transition"
                  >
                    <span>Register Sourcing Interest / Advance Request</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Bottom CTA */}
      <section className="py-16 bg-[#080E1E] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Need Commercial Pricing or Sample Evaluation?
          </h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Contact our trade desk to request formal proforma invoices, FOB/CIF destination quotes, or technical certificates of analysis.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact?type=quote"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-trade-blue hover:from-sky-400 hover:to-sky-600 text-white font-bold text-sm shadow-xl transition"
            >
              Request B2B Quotation
            </Link>
            <Link
              href="/products/groundnut-oil"
              className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition"
            >
              View Groundnut Oil Details
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
