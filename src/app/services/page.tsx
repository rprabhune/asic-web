import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import ServiceIcon from "@/components/ServiceIcons";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Globe2,
  FileText,
  Ship,
  Search,
  Network,
  Phone,
  Mail,
} from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | Five Core Pillars of Global Trade & Sourcing",
  description:
    "Explore ASIC Tradelink's five core trade services: Merchant Exports, B2B Sourcing, Supplier Development, Quality Coordination, and International Trade Coordination.",
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Services Header */}
      <section className="bg-[#080E1E] text-white py-16 sm:py-20 border-b border-trade-border relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950/80 border border-sky-800/60 text-trade-cyan text-xs font-semibold mb-4">
              <Globe2 className="w-3.5 h-3.5" />
              <span>International Trade Solutions</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Our Five Core Service Pillars
            </h1>
            <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
              From scouting certified Indian manufacturers to securing customs clearance at destination ports, we provide end-to-end commercial ownership across cross-border trade corridors.
            </p>
          </div>
        </div>
      </section>

      {/* Services Deep Dive List */}
      <section className="py-20 bg-slate-50 text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {siteConfig.services.map((service, idx) => (
            <div
              id={service.id}
              key={service.id}
              className="scroll-mt-28 bg-white rounded-3xl p-8 sm:p-10 lg:p-12 border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Column: Icon & Service Info */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="p-4 rounded-2xl bg-sky-50 text-sky-600 border border-sky-100">
                      <ServiceIcon name={service.iconName} size={40} />
                    </div>
                    <div>
                      <span className="text-xs font-mono font-bold text-sky-600 uppercase tracking-widest">
                        Pillar 0{idx + 1}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                        {service.title}
                      </h2>
                    </div>
                  </div>

                  <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                    {service.fullDesc}
                  </p>

                  {/* Key Benefits */}
                  <div className="space-y-3 pt-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Commercial &amp; Operational Benefits:
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.keyBenefits.map((benefit, bIdx) => (
                        <div
                          key={bIdx}
                          className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs sm:text-sm text-slate-700"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column: Execution Workflow Box */}
                <div className="lg:col-span-5 bg-[#0A1224] text-white rounded-2xl p-6 sm:p-8 border border-slate-800 space-y-6">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <span className="text-xs font-mono text-trade-cyan font-bold tracking-wider uppercase">
                      Engagement Workflow
                    </span>
                    <span className="text-xs text-slate-400">Step-by-Step</span>
                  </div>

                  <div className="space-y-4">
                    {service.workflow.map((step, sIdx) => (
                      <div key={sIdx} className="flex items-start gap-3 text-xs sm:text-sm">
                        <span className="w-6 h-6 rounded-full bg-sky-950 border border-sky-700 text-trade-cyan font-mono font-bold flex items-center justify-center shrink-0 text-xs">
                          {sIdx + 1}
                        </span>
                        <span className="text-slate-300 leading-snug pt-0.5">{step}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-slate-800">
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-trade-blue hover:from-sky-400 hover:to-sky-600 text-white font-bold text-xs shadow-md transition"
                    >
                      <span>Inquire About {service.title}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Direct Contact Banner */}
      <section className="py-16 bg-[#080E1E] text-white border-t border-trade-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Need a Tailored Sourcing or Export Engagement?
          </h2>
          <p className="text-slate-300 text-sm max-w-2xl mx-auto">
            Our trade desk works directly with overseas buyers, trading intermediaries, and domestic manufacturers to negotiate commercially viable, risk-mitigated contracts.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/contact?type=quote"
              className="px-6 py-3.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-bold text-sm shadow-xl transition"
            >
              Request a B2B Quotation
            </Link>
            <a
              href={siteConfig.contact.phoneTel}
              className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 transition inline-flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-trade-cyan" />
              <span>Call Trade Desk: {siteConfig.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
