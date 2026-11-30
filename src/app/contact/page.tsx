import React, { Suspense } from "react";
import { siteConfig } from "@/config/siteConfig";
import InquiryForm from "@/components/InquiryForm";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  Building2,
  Globe2,
  ExternalLink,
} from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us & B2B Inquiry | ASIC Tradelink Private Limited",
  description:
    "Connect with ASIC Tradelink's global trade desk in Pune, India. Contact us via phone +91 8552000042, email enquiry@asicindia.com, or submit a commercial quotation request.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Contact Header */}
      <section className="bg-[#080E1E] text-white py-16 sm:py-20 border-b border-trade-border relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950/80 border border-sky-800/60 text-trade-cyan text-xs font-semibold mb-4">
              <Globe2 className="w-3.5 h-3.5" />
              <span>International Trade Desk &amp; Commercial Inquiries</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Contact ASIC Tradelink
            </h1>
            <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
              Reach our trade and sourcing specialists in Pune, India. We review commercial specifications, facilitate sample analysis, and structure FOB/CIF quotations for global buyers.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-20 bg-slate-50 text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Direct Corporate Contacts & Address */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
                <div>
                  <span className="text-xs font-bold text-sky-600 uppercase tracking-widest block mb-1">
                    Direct Corporate Access
                  </span>
                  <h2 className="text-2xl font-bold text-slate-900">
                    Get in Direct Touch
                  </h2>
                </div>

                {/* Telephone */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-sky-50 border border-sky-100">
                  <div className="p-3 rounded-xl bg-sky-600 text-white shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-sky-800 block uppercase tracking-wider">
                      Commercial Hotline (Phone &amp; WhatsApp)
                    </span>
                    <a
                      href={siteConfig.contact.phoneTel}
                      className="text-lg font-bold text-slate-900 hover:text-sky-600 transition block"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                    <span className="text-xs text-slate-500 block">
                      Direct connection to export trade coordinator
                    </span>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="p-3 rounded-xl bg-slate-900 text-white shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-slate-500 block uppercase tracking-wider">
                      Official Trade &amp; Quotation Inquiries
                    </span>
                    <a
                      href={siteConfig.contact.emailMailto}
                      className="text-base font-bold text-slate-900 hover:text-sky-600 transition block break-all"
                    >
                      {siteConfig.contact.email}
                    </a>
                    <span className="text-xs text-slate-500 block">
                      Response within 24 business hours
                    </span>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="p-3 rounded-xl bg-slate-900 text-white shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="space-y-1 text-xs sm:text-sm">
                    <span className="text-xs font-semibold text-slate-500 block uppercase tracking-wider">
                      Registered Corporate Office
                    </span>
                    <p className="font-semibold text-slate-900 leading-snug">
                      {siteConfig.contact.address.line1}
                    </p>
                    <p className="text-slate-600 leading-snug">
                      {siteConfig.contact.address.line2}
                    </p>
                    <p className="text-slate-600 font-medium">
                      {siteConfig.contact.address.city}, {siteConfig.contact.address.state} – {siteConfig.contact.address.pincode}, India
                    </p>
                    <div className="pt-2">
                      <a
                        href={`https://maps.google.com/?q=${siteConfig.contact.mapQuery}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-sky-600 hover:underline"
                      >
                        <span>Open Location in Google Maps</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Operating Hours */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="p-3 rounded-xl bg-slate-900 text-white shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="space-y-1 text-xs">
                    <span className="text-xs font-semibold text-slate-500 block uppercase tracking-wider">
                      Trade Desk Hours
                    </span>
                    <p className="font-semibold text-slate-800">
                      {siteConfig.contact.hours}
                    </p>
                    <span className="text-slate-500 block">
                      Indian Standard Time (IST / UTC+5:30)
                    </span>
                  </div>
                </div>
              </div>

              {/* Legal & Corporate Details Box */}
              <div className="bg-[#0A1224] text-white rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-trade-cyan uppercase tracking-wider font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Corporate Verification</span>
                </div>
                <h3 className="text-lg font-bold text-white">
                  {siteConfig.company.legalName}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Incorporated under the Indian Companies Act. Associated with ASIC Networking Services (OPC) Private Limited. Fully compliant with Indian DGFT export regulations and port customs procedures.
                </p>
              </div>
            </div>

            {/* Right Column: Working B2B Quotation Form */}
            <div className="lg:col-span-7">
              <Suspense fallback={<div className="p-8 text-center text-slate-500">Loading Inquiry Form...</div>}>
                <InquiryForm
                  title="Submit a B2B Commercial Inquiry"
                  subtitle="Complete the form below to receive a customized FOB/CIF proforma quotation, technical CoA, and sample terms."
                />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
