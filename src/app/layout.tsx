import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { siteConfig } from "@/config/siteConfig";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#080E1E",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://tradelink.asicindia.com"),
  title: {
    default: "ASIC Tradelink | Global Sourcing, Merchant Exports & International Trade",
    template: "%s | ASIC Tradelink",
  },
  description:
    "ASIC Tradelink Private Limited is a premier Indian international trade and B2B sourcing company. Exporting premium Groundnut Oil, agro-commodities, and providing merchant trade coordination across global markets.",
  keywords: [
    "ASIC Tradelink",
    "ASIC Trade Link",
    "Indian Merchant Exporters",
    "Groundnut Oil Export India",
    "Peanut Oil Exporters India",
    "Cold Pressed Groundnut Oil Export",
    "B2B Sourcing India",
    "Global Trade Distribution",
    "JNPT Export Partner",
    "Mundra Port Agro Exports",
    "Wholesale Edible Oil India",
  ],
  authors: [{ name: "ASIC Tradelink Private Limited" }],
  creator: "ASIC Tradelink",
  publisher: "ASIC India Group",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://tradelink.asicindia.com",
  },
  openGraph: {
    title: "ASIC Tradelink | Global Sourcing & Merchant Exports",
    description:
      "Connecting Markets. Creating Trade Opportunities. Leading Indian merchant trading and global B2B sourcing enterprise.",
    url: "https://tradelink.asicindia.com",
    siteName: "ASIC Tradelink",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ASIC Tradelink | Global Sourcing & Merchant Exports",
    description:
      "Connecting Markets. Creating Trade Opportunities. Premium Groundnut Oil and Global B2B Sourcing.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.company.legalName,
    alternateName: siteConfig.company.brandName,
    url: "https://tradelink.asicindia.com",
    logo: "https://tradelink.asicindia.com/logo.svg",
    description: siteConfig.company.description,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${siteConfig.contact.address.line1}, ${siteConfig.contact.address.line2}`,
      addressLocality: siteConfig.contact.address.city,
      addressRegion: siteConfig.contact.address.state,
      postalCode: siteConfig.contact.address.pincode,
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.contact.phone,
      contactType: "customer service",
      email: siteConfig.contact.email,
      areaServed: ["Global", "IN", "AE", "EU", "SG", "US"],
      availableLanguage: ["English", "Hindi"],
    },
    parentOrganization: {
      "@type": "Organization",
      name: siteConfig.company.parentName,
      url: "https://asicindia.com",
    },
  };

  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-white text-slate-900 font-sans antialiased min-h-screen flex flex-col selection:bg-trade-cyan selection:text-slate-900">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
