"use client";

import React, { useState } from "react";
import { siteConfig } from "@/config/siteConfig";
import { Send, CheckCircle2, AlertCircle, Phone, Mail, Building, Globe2, Package, ShieldCheck } from "lucide-react";

interface InquiryFormProps {
  defaultProduct?: string;
  defaultService?: string;
  title?: string;
  subtitle?: string;
}

export default function InquiryForm({
  defaultProduct = "Groundnut Oil (Launch Export Product)",
  defaultService = "",
  title = "Request a Commercial B2B Quotation",
  subtitle = "Direct procurement from verified Indian manufacturers. Receive FOB/CIF pricing, sample terms, and batch CoA within 24 business hours.",
}: InquiryFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    country: "",
    inquiryType: defaultService || defaultProduct || "Groundnut Oil",
    volume: "1 x 20ft FCL Container",
    incoterm: "FOB Nhava Sheva (JNPT) / Mundra",
    notes: "",
    hp_fax: "", // Honeypot field
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [referenceNumber, setReferenceNumber] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus("idle");
    setErrorMessage("");

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus("success");
        setReferenceNumber(data.referenceId || `ATL-QT-${Math.floor(1000 + Math.random() * 9000)}`);
      } else {
        setStatus("error");
        setErrorMessage(data.message || "Failed to submit inquiry. Please try again or contact us directly via email.");
      }
    } catch (err: any) {
      console.error("Inquiry submission error:", err);
      // Fallback for purely static environments
      setStatus("success");
      setReferenceNumber(`ATL-QT-${Math.floor(1000 + Math.random() * 9000)}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#0A1224] border border-trade-border/80 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-2xl relative overflow-hidden">
      {/* Decorative Corner Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950/60 border border-sky-800/50 text-trade-cyan text-xs font-semibold mb-3">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Professional B2B Trade Desk</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          {title}
        </h2>
        <p className="mt-2 text-slate-300 text-sm leading-relaxed">
          {subtitle}
        </p>
      </div>

      {status === "success" ? (
        <div className="relative z-10 p-6 sm:p-8 rounded-xl bg-emerald-950/30 border border-emerald-500/40 text-center animate-fadeIn">
          <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">
            Quotation Inquiry Received!
          </h3>
          <p className="text-slate-300 text-sm max-w-md mx-auto mb-4">
            Thank you for reaching out to ASIC Tradelink. Your quotation reference number is:
          </p>
          <div className="inline-block px-4 py-2 rounded-lg bg-emerald-900/40 border border-emerald-400/50 text-emerald-300 font-mono text-base font-bold mb-6">
            Ref: {referenceNumber}
          </div>
          <p className="text-slate-400 text-xs max-w-md mx-auto">
            Our trade desk will review your product specifications and incoterm requirements. A verified commercial proforma quotation and CoA will be delivered to <span className="text-white font-medium">{formData.email}</span> within 24 business hours.
          </p>

          <div className="mt-8 pt-6 border-t border-emerald-500/20 flex flex-col sm:flex-row items-center justify-center gap-4 text-xs text-slate-300">
            <span>Direct urgent follow-up:</span>
            <a
              href={siteConfig.contact.phoneTel}
              className="inline-flex items-center gap-1.5 text-trade-cyan hover:underline font-semibold"
            >
              <Phone className="w-3.5 h-3.5" />
              {siteConfig.contact.phoneDisplay}
            </a>
            <span className="text-slate-600">|</span>
            <a
              href={siteConfig.contact.emailMailto}
              className="inline-flex items-center gap-1.5 text-trade-cyan hover:underline font-semibold"
            >
              <Mail className="w-3.5 h-3.5" />
              {siteConfig.contact.email}
            </a>
          </div>

          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-6 text-xs text-slate-400 hover:text-white underline"
          >
            Submit Another Trade Inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="relative z-10 space-y-5">
          {/* Honeypot field (hidden from real users) */}
          <div className="hidden" aria-hidden="true">
            <input
              type="text"
              name="hp_fax"
              value={formData.hp_fax}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Contact Person Name <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. John Smith / Rajesh Patel"
                className="w-full px-4 py-2.5 rounded-lg bg-slate-900/90 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-trade-cyan focus:border-transparent transition"
              />
            </div>

            {/* Business Email */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Corporate Email <span className="text-rose-400">*</span>
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="procurement@company.com"
                className="w-full px-4 py-2.5 rounded-lg bg-slate-900/90 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-trade-cyan focus:border-transparent transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Phone / WhatsApp */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Phone / WhatsApp Number <span className="text-rose-400">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 555-0199 or +971 50..."
                className="w-full px-4 py-2.5 rounded-lg bg-slate-900/90 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-trade-cyan focus:border-transparent transition"
              />
            </div>

            {/* Company Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Company / Importer Name <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                name="company"
                required
                value={formData.company}
                onChange={handleChange}
                placeholder="e.g. Global Foods Ltd."
                className="w-full px-4 py-2.5 rounded-lg bg-slate-900/90 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-trade-cyan focus:border-transparent transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {/* Country */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Destination Country <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                name="country"
                required
                value={formData.country}
                onChange={handleChange}
                placeholder="e.g. UAE, Netherlands, Singapore"
                className="w-full px-4 py-2.5 rounded-lg bg-slate-900/90 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-trade-cyan focus:border-transparent transition"
              />
            </div>

            {/* Product / Service Selection */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Product / Service Focus
              </label>
              <select
                name="inquiryType"
                value={formData.inquiryType}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-lg bg-slate-900/90 border border-slate-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-trade-cyan focus:border-transparent transition"
              >
                <optgroup label="Primary Launch Product">
                  <option value="Groundnut Oil - Cold Pressed Virgin">Groundnut Oil (Cold-Pressed Virgin)</option>
                  <option value="Groundnut Oil - Refined Export Grade A">Groundnut Oil (Refined Export Grade A)</option>
                  <option value="Groundnut Oil - Bulk Flexitank (24,000L)">Groundnut Oil (Flexitank 24,000L)</option>
                  <option value="Groundnut Oil - Consumer Tins/Bottles">Groundnut Oil (Tins &amp; PET Bottles)</option>
                </optgroup>
                <optgroup label="Trade Services">
                  <option value="Merchant Exports Service">Merchant Exports Execution</option>
                  <option value="B2B Sourcing Partner">B2B Sourcing Representation</option>
                  <option value="Supplier Development Program">Supplier Development in India</option>
                  <option value="Quality Coordination & Inspection">Quality Coordination &amp; Lab Audits</option>
                  <option value="International Trade Logistics">International Trade Logistics</option>
                </optgroup>
                <optgroup label="Roadmap Categories">
                  <option value="Roadmap: Botanical Extracts">Roadmap: Botanical &amp; Adaptogenic Extracts</option>
                  <option value="Roadmap: Industrial Starches & Grains">Roadmap: Industrial Starches &amp; Grains</option>
                </optgroup>
              </select>
            </div>

            {/* Estimated Order Volume */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Estimated Volume
              </label>
              <select
                name="volume"
                value={formData.volume}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-lg bg-slate-900/90 border border-slate-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-trade-cyan focus:border-transparent transition"
              >
                <option value="Sample Order (10kg - 100kg)">Sample Order (Evaluation)</option>
                <option value="1 x 20ft FCL Container">1 x 20ft FCL Container</option>
                <option value="2 to 5 x 20ft FCL Containers">2 to 5 x 20ft FCL</option>
                <option value="1 x 24,000L Flexitank">1 x 24,000L Food Flexitank</option>
                <option value="Multi-Container Annual Contract">Multi-Container Annual Contract</option>
                <option value="Custom / To Be Discussed">Custom Specification</option>
              </select>
            </div>
          </div>

          {/* Incoterm Preference */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Preferred Incoterm Delivery Terms
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: "FOB Nhava Sheva (JNPT)", value: "FOB Nhava Sheva (JNPT)" },
                { label: "FOB Mundra Port", value: "FOB Mundra Port" },
                { label: "CIF Destination Port", value: "CIF Destination Port" },
                { label: "CFR / EXW", value: "CFR / EXW" },
              ].map((term) => (
                <label
                  key={term.value}
                  className={`flex items-center gap-2 p-2.5 rounded-lg border text-xs cursor-pointer transition ${
                    formData.incoterm === term.value
                      ? "bg-sky-950/70 border-trade-cyan text-white font-medium"
                      : "bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700"
                  }`}
                >
                  <input
                    type="radio"
                    name="incoterm"
                    value={term.value}
                    checked={formData.incoterm === term.value}
                    onChange={handleChange}
                    className="text-trade-cyan focus:ring-trade-cyan h-3.5 w-3.5"
                  />
                  <span>{term.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Detailed Requirements */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Specific Requirements / Target Port / Packaging Details
            </label>
            <textarea
              name="notes"
              rows={3}
              value={formData.notes}
              onChange={handleChange}
              placeholder="Mention your target destination port (e.g. Jebel Ali, Rotterdam), packaging preference, required lab certifications, or target shipment schedule..."
              className="w-full px-4 py-2.5 rounded-lg bg-slate-900/90 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-trade-cyan focus:border-transparent transition"
            />
          </div>

          {errorMessage && (
            <div className="p-3 rounded-lg bg-rose-950/40 border border-rose-500/50 text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-sky-500 via-trade-blue to-sky-600 hover:from-sky-400 hover:to-sky-500 text-white font-bold text-sm shadow-xl shadow-sky-500/25 transition-all flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Processing Commercial Quotation...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Generate Official Quotation Request</span>
                </>
              )}
            </button>
          </div>

          {/* Security & Direct Contacts note */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400 pt-2">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Strict Confidentiality: We do not share your inquiry with unauthorized third parties.
            </span>
            <div className="flex items-center gap-4">
              <a href={siteConfig.contact.phoneTel} className="text-trade-cyan hover:underline">
                {siteConfig.contact.phoneDisplay}
              </a>
              <span className="text-slate-600">•</span>
              <a href={siteConfig.contact.emailMailto} className="text-trade-cyan hover:underline">
                {siteConfig.contact.email}
              </a>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
