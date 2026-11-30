import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import InquiryForm from "@/components/InquiryForm";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Package,
  Ship,
  FileCheck,
  Phone,
  Mail,
  FlaskConical,
  Scale,
  Award,
} from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pure Export-Grade Groundnut Oil | Cold-Pressed & Refined Bulk Exports",
  description:
    "Direct export and B2B sourcing of high-purity Groundnut Oil from India. Sourced from Gujarat and Maharashtra. Bulk Flexitank (24,000L), 200L drums, 15L tins, and consumer bottles. FOB/CIF quotation.",
};

export default function GroundnutOilPage() {
  const product = siteConfig.products.launchProduct;

  return (
    <div className="flex flex-col min-h-screen">
      {/* Product Hero Header */}
      <section className="bg-[#080E1E] text-white py-16 sm:py-20 border-b border-trade-border relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Official Launch Export Commodity</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              {product.name}
            </h1>
            <p className="mt-3 text-amber-200/90 text-base sm:text-lg font-medium">
              {product.tagline}
            </p>
            <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              {product.fullDescription}
            </p>

            <div className="mt-6 flex flex-wrap gap-3 text-xs">
              <span className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-300">
                HS Code: <strong className="text-white">1508.10 / 1508.90</strong>
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-300">
                Origin: <strong className="text-white">Gujarat &amp; Maharashtra</strong>
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-300">
                Gateway Ports: <strong className="text-white">JNPT &amp; Mundra</strong>
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 font-semibold">
                Batch Quality: Lab Tested CoA
              </span>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#rfq-form"
                className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-xl transition hover:scale-[1.02]"
              >
                Request Commercial Quotation
              </a>
              <a
                href="#specifications"
                className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 transition"
              >
                View Technical Parameters
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications Section */}
      <section id="specifications" className="py-20 bg-white text-slate-900 border-b border-slate-200 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold text-sky-600 uppercase tracking-widest block mb-2">
              Quality Assurance &amp; Chemistry
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900">
              Export Grades &amp; Technical Parameters
            </h2>
            <p className="mt-2 text-slate-600 text-sm leading-relaxed">
              Every shipment is backed by accredited laboratory analysis adhering strictly to international edible oil codex, pesticide residue tolerances, and aflatoxin limits.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {product.grades.map((grade, idx) => (
              <div
                key={idx}
                className="rounded-3xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div className="p-6 sm:p-8 bg-slate-50 border-b border-slate-200">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono font-bold text-sky-600 uppercase tracking-wider">
                      Grade 0{idx + 1}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 text-[11px] font-bold">
                      Export Standard
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{grade.name}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {grade.description}
                  </p>
                </div>

                <div className="p-6 sm:p-8 space-y-3 bg-white">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Chemical &amp; Physical Parameters:
                  </div>
                  <div className="divide-y divide-slate-100 text-xs sm:text-sm">
                    {grade.specs.map((spec, sIdx) => (
                      <div key={sIdx} className="py-2.5 flex items-center justify-between gap-4">
                        <span className="text-slate-500 font-medium">{spec.parameter}</span>
                        <span className="font-semibold text-slate-900 text-right">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-slate-50 border-t border-slate-200 text-center">
                  <a
                    href="#rfq-form"
                    className="text-xs font-bold text-sky-600 hover:text-sky-800 transition inline-flex items-center gap-1"
                  >
                    <span>Request Quotation for {grade.name.split(" ")[0]} Grade</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packaging Configurations */}
      <section className="py-20 bg-slate-50 text-slate-900 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold text-sky-600 uppercase tracking-widest block mb-2">
              Containerized Logistics
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900">
              Bulk &amp; Packaged Export Configurations
            </h2>
            <p className="mt-2 text-slate-600 text-sm leading-relaxed">
              From high-capacity 24,000-liter flexitanks for industrial refiners to shelf-ready consumer bottles, we provide standardized international packaging.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {product.packagingOptions.map((pkg, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-amber-50 text-amber-600 inline-block">
                    <Package className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{pkg.type}</h3>
                  <div className="text-xs font-bold text-sky-600 font-mono">
                    Capacity: {pkg.capacity}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {pkg.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100">
                  <span className="text-[11px] text-slate-400 block font-medium">Target Buyer:</span>
                  <span className="text-xs font-semibold text-slate-700">{pkg.targetMarket}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Applications & Industries */}
      <section className="py-16 bg-white text-slate-900 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <h2 className="text-2xl font-extrabold text-slate-900">
              Primary Industrial &amp; Commercial Applications
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {product.applications.map((app, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm font-medium text-slate-800 leading-snug">
                  {app}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Verification Protocol */}
      <section className="py-16 bg-[#0B1528] text-white border-b border-trade-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <span className="text-xs font-bold text-trade-cyan uppercase tracking-widest block mb-2">
              Verified Excellence
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Strict Quality &amp; Compliance Protocols
            </h2>
            <p className="mt-2 text-slate-300 text-sm">
              We eliminate commercial risk for international buyers with rigorous pre-dispatch testing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[#101D38] border border-trade-border space-y-3">
              <FlaskConical className="w-8 h-8 text-trade-cyan" />
              <h3 className="text-lg font-bold text-white">NABL Lab Certification</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Representative samples drawn from production batches undergo accredited chemical analysis to certify FFA, peroxide value, moisture, and iodine parameters.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#101D38] border border-trade-border space-y-3">
              <ShieldCheck className="w-8 h-8 text-amber-400" />
              <h3 className="text-lg font-bold text-white">Aflatoxin Safeguards</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Stringent screening for aflatoxins B1, B2, G1, and G2 ensures full compliance with European Union (&lt;4 ppb) and GCC food safety regulations.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#101D38] border border-trade-border space-y-3">
              <Award className="w-8 h-8 text-sky-400" />
              <h3 className="text-lg font-bold text-white">Pre-Shipment Inspection</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Independent marine surveyors (SGS, Geo-Chem, or Bureau Veritas) inspect container hygiene, flexitank installation, and seal integrity at JNPT / Mundra.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Groundnut Oil RFQ Form */}
      <section id="rfq-form" className="py-20 bg-[#080E1E] text-white scroll-mt-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <InquiryForm
            defaultProduct="Groundnut Oil (Launch Export Product)"
            title="Request Groundnut Oil B2B Export Quotation"
            subtitle="Provide your target destination port, grade (Cold-Pressed Virgin or Refined Grade A), and packaging choice to receive a competitive proforma quote within 24 business hours."
          />
        </div>
      </section>
    </div>
  );
}
