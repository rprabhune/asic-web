import React from "react";
import Link from "next/link";

interface AsicTradeLinkLogoProps {
  variant?: "dark" | "light";
  className?: string;
  showLegal?: boolean;
  href?: string;
}

export default function AsicTradeLinkLogo({
  variant = "dark",
  className = "",
  showLegal = true,
  href = "/",
}: AsicTradeLinkLogoProps) {
  // Retaining the exact ASIC India cyan teal and typography
  const primaryCyan = "#00D4FF";
  const primaryBlue = "#0284C7";
  const textColor = variant === "dark" ? "#FFFFFF" : "#0F172A";
  const subtextColor = variant === "dark" ? "#94A3B8" : "#475569";
  const goldAccent = "#F59E0B";

  const content = (
    <div className={`inline-flex items-center gap-3 shrink-0 select-none group ${className}`}>
      <svg
        width="210"
        height="56"
        viewBox="0 0 350 95"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-300 group-hover:scale-[1.02]"
        style={{ width: "210px", height: "56px", display: "block" }}
      >
        <defs>
          <linearGradient id="asicCyanGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00D4FF" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
          <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#FCD34D" />
          </linearGradient>
        </defs>

        {/* Letter A */}
        <path
          d="M 14 62 L 38 12 L 62 62 M 24 43 L 52 43"
          stroke="url(#asicCyanGrad)"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Letter S */}
        <path
          d="M 112 20 C 112 10, 80 10, 80 24 C 80 42, 114 37, 114 51 C 114 65, 78 65, 78 54"
          stroke="url(#asicCyanGrad)"
          strokeWidth="9"
          strokeLinecap="round"
          fill="none"
        />

        {/* Letter I */}
        <path
          d="M 128 14 L 128 62"
          stroke="url(#asicCyanGrad)"
          strokeWidth="9"
          strokeLinecap="round"
        />

        {/* Globe Grid inside C (Preserving ASIC Sphere) */}
        <g stroke={subtextColor} strokeWidth="2.2" opacity="0.85">
          <circle cx="192" cy="33" r="23" fill="none" />
          <line x1="169" y1="33" x2="215" y2="33" />
          <line x1="192" y1="10" x2="192" y2="56" />
          <ellipse cx="192" cy="33" rx="12" ry="23" fill="none" />
          <ellipse cx="192" cy="33" rx="23" ry="11" fill="none" />
        </g>

        {/* C Stand holding Globe */}
        <path
          d="M 174 13 C 142 24, 142 55, 179 66 L 188 76 M 172 76 L 204 76 M 188 67 L 188 76"
          stroke="url(#asicCyanGrad)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Global Trade Compass Badge Accent */}
        <circle cx="218" cy="18" r="4" fill={goldAccent} />
        <line x1="218" y1="11" x2="218" y2="25" stroke={goldAccent} strokeWidth="1.2" strokeLinecap="round" />
        <line x1="211" y1="18" x2="225" y2="18" stroke={goldAccent} strokeWidth="1.2" strokeLinecap="round" />

        {/* TRADELINK Sub-branding */}
        <text
          x="12"
          y="80"
          fill={textColor}
          fontSize="15"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="800"
          letterSpacing="2.8"
        >
          TRADELINK
        </text>

        {/* Legal Tagline: PRIVATE LIMITED */}
        {showLegal && (
          <text
            x="165"
            y="80"
            fill={primaryCyan}
            fontSize="9"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="700"
            letterSpacing="1"
          >
            PVT. LTD.
          </text>
        )}

        {/* Slogan pill line */}
        <text
          x="12"
          y="93"
          fill={subtextColor}
          fontSize="7.5"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="600"
          letterSpacing="0.8"
        >
          GLOBAL SOURCING &amp; MERCHANT EXPORTS
        </text>
      </svg>
    </div>
  );

  if (href) {
    return (
      <Link href={href} aria-label="ASIC Tradelink Home" className="focus:outline-none focus:ring-2 focus:ring-trade-cyan/50 rounded-lg p-0.5">
        {content}
      </Link>
    );
  }

  return content;
}
