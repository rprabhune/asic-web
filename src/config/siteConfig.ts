export interface NavItem {
  title: string;
  href: string;
  description?: string;
  badge?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: "ship" | "search" | "network" | "shield-check" | "file-text";
  keyBenefits: string[];
  workflow: string[];
}

export interface ProductSpecification {
  parameter: string;
  value: string;
}

export interface ProductItem {
  id: string;
  name: string;
  tagline: string;
  category: string;
  isLaunchProduct: boolean;
  status: "Active Launch" | "Roadmap / In Sourcing";
  shortDescription: string;
  fullDescription: string;
  origin: string;
  grades: {
    name: string;
    description: string;
    specs: ProductSpecification[];
  }[];
  packagingOptions: {
    type: string;
    capacity: string;
    targetMarket: string;
    description: string;
  }[];
  shippingModes: string[];
  applications: string[];
}

export const siteConfig = {
  company: {
    legalName: "ASIC Tradelink Private Limited",
    brandName: "ASIC Trade Link",
    parentName: "ASIC Networking Services (OPC) Private Limited",
    slogan: "Connecting Markets. Creating Trade Opportunities.",
    description:
      "India-based premier international trading, sourcing, and distribution enterprise connecting verified manufacturers, suppliers, and global institutional buyers across domestic and cross-border corridors.",
    vision:
      "To build a trusted and professionally managed global trading company engaged in sourcing and distributing quality products across domestic and international markets, creating sustainable business opportunities and long-term commercial value.",
    mission:
      "To source, supply and trade quality products by building reliable partnerships with manufacturers, suppliers and international buyers, while ensuring professional trade execution and long-term business relationships.",
    established: "Corporate Heritage from ASIC India Group",
    businessModels: [
      {
        title: "Merchant Trading",
        desc: "We identify commercially viable products, source them from vetted manufacturers, purchase in our own capacity, coordinate packaging and documentation, and export directly to overseas buyers.",
      },
      {
        title: "Global B2B Sourcing",
        desc: "We act as your dedicated sourcing arm in India, screening manufacturers, auditing plant capabilities, negotiating competitive pricing, and orchestrating laboratory inspections.",
      },
    ],
  },
  contact: {
    phone: "+91 8552000042",
    phoneTel: "tel:+918552000042",
    phoneDisplay: "+91 85520 00042",
    email: "enquiry@asicindia.com",
    emailMailto: "mailto:enquiry@asicindia.com",
    tradeEmail: "trade@asicindia.com",
    address: {
      line1: "Office no. 117, B1, 1st Floor, Mangalmurti Complex",
      line2: "Opp. Axis Bank, Near Rajaram Bridge, Sinhgad Rd, Dattawadi",
      city: "Pune",
      state: "Maharashtra",
      pincode: "411030",
      country: "India",
      full: "Office no. 117, B1, 1st Floor, Mangalmurti Complex, Opp. Axis Bank, Near Rajaram Bridge, Sinhgad Rd, Dattawadi, Pune, Maharashtra 411030, India",
    },
    hours: "Monday to Friday: 9:30 AM – 6:30 PM IST | Saturday: 9:30 AM – 2:00 PM IST",
    mapQuery: "Mangalmurti+Complex+Sinhgad+Rd+Dattawadi+Pune+Maharashtra+411030",
  },
  navigation: [
    { title: "Home", href: "/" },
    { title: "About Us", href: "/about" },
    { title: "Services", href: "/services" },
    {
      title: "Products",
      href: "/products",
      badge: "Launch Focus",
    },
    {
      title: "Groundnut Oil",
      href: "/products/groundnut-oil",
      badge: "Featured",
    },
    { title: "Contact Us", href: "/contact" },
  ] as NavItem[],
  services: [
    {
      id: "merchant-exports",
      title: "Merchant Exports",
      shortDesc:
        "Direct export of high-grade commodities and industrial goods procured from vetted Indian producers to overseas buyers.",
      fullDesc:
        "As an independent merchant trader, ASIC Tradelink procures products directly from certified Indian manufacturers, undertakes commercial execution in our own capacity, and delivers fully compliant goods to overseas buyers on FOB, CIF, or CFR terms.",
      iconName: "ship",
      keyBenefits: [
        "Direct procurement from certified primary manufacturers",
        "Transparent commercial terms and hedging against price volatility",
        "Single-point operational ownership from port departure to discharge",
        "Comprehensive export customs clearance and phytosanitary certificates",
      ],
      workflow: [
        "Procurement & factory order placement",
        "Batch quality certification & export packaging",
        "Inland logistics to designated gateway ports (JNPT / Mundra)",
        "Customs boarding, Bill of Lading issuance & vessel departure",
      ],
    },
    {
      id: "b2b-sourcing",
      title: "B2B Sourcing",
      shortDesc:
        "Dedicated manufacturer identification, background verification, and commercial procurement for global enterprises.",
      fullDesc:
        "We serve as the trusted on-the-ground procurement arm for international importers. We screen suppliers against rigorous financial, operational, and ethical benchmarks, ensuring you source only from proven Indian manufacturing facilities.",
      iconName: "search",
      keyBenefits: [
        "Rigorous vendor credential verification and plant audits",
        "Competitive bulk price negotiations and cost breakdown analysis",
        "Sample coordination, formulation matching, and technical validation",
        "Contractual safeguarding against delivery delays and specification deviation",
      ],
      workflow: [
        "Requirement brief & target technical specification sign-off",
        "Supplier scouting across regional manufacturing belts",
        "Vendor auditing, capacity evaluation & sample procurement",
        "Commercial negotiation & purchase order facilitation",
      ],
    },
    {
      id: "supplier-development",
      title: "Supplier Development",
      shortDesc:
        "Cultivating resilient supplier relationships and repeatable production channels to guarantee supply continuity.",
      fullDesc:
        "Global trade demands dependability. We work collaboratively with production partners across key agrarian and manufacturing clusters, institutionalizing quality protocols, optimizing lead times, and structuring long-term supply volume agreements.",
      iconName: "network",
      keyBenefits: [
        "Long-term volume contracts with locked pricing matrices",
        "Production line readiness and capacity expansion monitoring",
        "Raw material traceability and ethical trade alignment",
        "Resilient multi-source backup channels to mitigate disruptions",
      ],
      workflow: [
        "Supplier capability benchmarking and gap assessment",
        "Standard operating procedure (SOP) alignment",
        "Long-term supply agreement (LTA) structuring",
        "Continuous performance monitoring and feedback cycles",
      ],
    },
    {
      id: "quality-coordination",
      title: "Quality Coordination",
      shortDesc:
        "End-to-end testing, sampling, batch inspection, and international regulatory compliance validation.",
      fullDesc:
        "Quality is non-negotiable in international commerce. We coordinate independent NABL/ISO-accredited laboratory testing, pre-shipment container inspections, certificate of analysis (CoA) validation, and packaging tamper-proofing.",
      iconName: "shield-check",
      keyBenefits: [
        "Third-party accredited lab testing (SGS, Bureau Veritas, Geo-Chem)",
        "Mandatory pre-shipment container loading inspections",
        "Stringent parameter verification (moisture, FFA, purity, contaminants)",
        "Zero-tolerance tamper-evident packaging and sealing",
      ],
      workflow: [
        "Standard laboratory test protocol definition",
        "Representative batch sampling at processing facility",
        "Independent laboratory analysis & CoA issuance",
        "Pre-loading photographic inspection & seal verification",
      ],
    },
    {
      id: "trade-coordination",
      title: "International Trade Coordination",
      shortDesc:
        "Seamless management of export documentation, multi-modal freight logistics, customs clearance, and port handling.",
      fullDesc:
        "Navigating international shipping regulations and multi-modal logistics with zero friction. We handle Letter of Credit (LC) documentation, Certificate of Origin, phytosanitary paperwork, and freight booking across major global maritime corridors.",
      iconName: "file-text",
      keyBenefits: [
        "Error-free LC, Bill of Lading, and Certificate of Origin documentation",
        "Direct partnerships with prime ocean freight carriers and freight forwarders",
        "Dedicated container stuffing supervision at JNPT / Mundra ports",
        "Proactive milestone tracking and automated shipment telemetry",
      ],
      workflow: [
        "Export documentation drafting & bank compliance verification",
        "Vessel space booking & container positioning",
        "Port customs clearance & customs house agent (CHA) coordination",
        "Bill of Lading surrender & tracking dispatch to buyer",
      ],
    },
  ] as ServiceItem[],
  products: {
    launchProduct: {
      id: "groundnut-oil",
      name: "Pure Export-Grade Groundnut Oil",
      tagline: "Sourced from the Prime Peanut Belts of Western India (Saurashtra & Maharashtra)",
      category: "Edible Agro Oils",
      isLaunchProduct: true,
      status: "Active Launch",
      shortDescription:
        "Premium quality cold-pressed (virgin/kachi ghani) and refined export-grade groundnut (peanut) oil, strictly tested to international food and industrial standards.",
      fullDescription:
        "ASIC Tradelink specializes in the merchant export and B2B sourcing of high-purity Groundnut Oil derived from premium Indian peanuts. Engineered for international food processors, distributors, culinary manufacturers, and industrial buyers, our groundnut oil delivers superior oxidative stability, high smoke point, and exceptional purity.",
      origin: "Gujarat (Saurashtra) & Maharashtra, India",
      grades: [
        {
          name: "Cold-Pressed Virgin Groundnut Oil (Wood / Kachi Ghani)",
          description:
            "Mechanically extracted at low temperatures below 45°C without chemical refining. Retains all natural nutrients, aroma, and natural golden color. Highly sought after for health-focused culinary brands and gourmet food distribution.",
          specs: [
            { parameter: "Extraction Method", value: "Cold Pressed / Mechanical Expeller" },
            { parameter: "Free Fatty Acids (FFA as Oleic)", value: "Max 0.50% - 1.0%" },
            { parameter: "Moisture & Insoluble Impurities", value: "Max 0.10%" },
            { parameter: "Peroxide Value", value: "Max 2.0 meq O2/kg" },
            { parameter: "Iodine Value", value: "85 – 98 g I2/100g" },
            { parameter: "Color", value: "Natural Golden Yellow" },
            { parameter: "Smoke Point", value: "Approx. 160°C" },
            { parameter: "Aflatoxin (B1+B2+G1+G2)", value: "Strictly < 4 ppb / compliant with destination limit" },
          ],
        },
        {
          name: "Refined Export Grade A Groundnut Oil",
          description:
            "Neutralized, bleached, and deodorized under strict hygienic conditions. Clear, light, odorless, and thermally stable with an ultra-high smoke point, making it the industry standard for commercial deep frying, snack manufacturing, and institutional food packaging.",
          specs: [
            { parameter: "Refining Process", value: "Neutralized, Bleached, Deodorized (RBD)" },
            { parameter: "Free Fatty Acids (FFA as Oleic)", value: "Max 0.10%" },
            { parameter: "Moisture & Volatile Matter", value: "Max 0.05%" },
            { parameter: "Peroxide Value", value: "Max 1.0 meq O2/kg" },
            { parameter: "Iodine Value", value: "86 – 98 g I2/100g" },
            { parameter: "Color (Lovibond 1 inch cell)", value: "Yellow max 10, Red max 1.0" },
            { parameter: "Smoke Point", value: "232°C (450°F)" },
            { parameter: "Mineral Oil / Adulteration", value: "Negative / Free from any adulteration" },
          ],
        },
      ],
      packagingOptions: [
        {
          type: "Food-Grade Flexitank",
          capacity: "21,000 to 24,000 Liters (per 20ft FCL)",
          targetMarket: "Industrial Food Processors, Bulk Re-bottlers, Refinery Refills",
          description: "Multi-layer polyethylene food-grade flexitanks inside standard 20ft maritime containers. Maximum freight efficiency and lowest packaging footprint per metric ton.",
        },
        {
          type: "HDPE Barrels / Steel Drums",
          capacity: "200 to 210 Liters (approx. 190 kg net)",
          targetMarket: "Medium-scale Food Manufacturers, Bakery & Snack Ingredients",
          description: "Heavy-duty UN-approved food-grade barrels, nitrogen flushed and tamper-evident sealed for maximum shelf stability.",
        },
        {
          type: "Food-Grade Square Tins",
          capacity: "15 Liters / 15 Kilograms Net",
          targetMarket: "Commercial Kitchens, Hotels, Restaurants, Catering (HORECA)",
          description: "Anti-corrosive lacquered export-grade tin plate containers with foldaway handle and pull-up spout.",
        },
        {
          type: "Consumer PET Bottles",
          capacity: "1 Liter & 5 Liter Ergonomic Jugs (Corrugated Master Cartons)",
          targetMarket: "Retail Supermarket Chains, Wholesale Grocery Distributors",
          description: "High-clarity UV-stabilized PET bottles, available with private-label OEM branding or neutral export carton packaging.",
        },
      ],
      shippingModes: [
        "Full Container Load (FCL) 20ft & 40ft",
        "FOB Gateway Ports: Nhava Sheva (JNPT, Mumbai) & Mundra Port (Gujarat)",
        "CIF / CFR to major destinations: Middle East (Jebel Ali, Dammam, Jeddah), SE Asia (Singapore, Port Klang), Europe (Rotterdam, Hamburg), East Africa (Mombasa, Dar es Salaam)",
      ],
      applications: [
        "Premium Culinary & Gourmet Retail Packaging",
        "Commercial Deep-Frying & Snack Production (Chips, Namkeen, Confectionery)",
        "Sauce, Mayonnaise & Salad Dressing Emulsions",
        "Pharmaceutical & Cosmetic Grade Carrier Oil Formulations",
      ],
    } as ProductItem,
    roadmapProducts: [
      {
        id: "adaptogenic-power-combo",
        name: "Adaptogenic & Botanical Extracts",
        category: "Nutraceuticals & Herbal Extracts",
        status: "Roadmap / In Sourcing",
        items: [
          "Shatavari (Asparagus racemosus)",
          "Ashwagandha (Withania somnifera)",
          "Tulsi / Holy Basil (Ocimum sanctum)",
          "Brahmi (Bacopa monnieri)",
          "Shankhpushpi (Convolvulus pluricaulis)",
          "Guduchi / Giloy (Tinospora cordifolia)",
          "Amla / Indian Gooseberry (Phyllanthus emblica)",
          "Gokhru (Tribulus terrestris)",
        ],
        description: "Standardized active phytochemical extracts and premium dried botanical raw ingredients for international supplement formulators.",
      },
      {
        id: "industrial-food-ingredients",
        name: "Industrial & Food Ingredients",
        category: "Grains, Starches & Derivatives",
        status: "Roadmap / In Sourcing",
        items: [
          "Non-GMO Industrial & Food Grade Corn (Maize)",
          "Long Grain & Basmati Rice",
          "Tapioca Chips & Starch",
          "Specialty Modified & Native Starches",
        ],
        description: "Bulk industrial agro inputs for paper, textile, adhesive, and food processing industries sourced from vetted Indian mills.",
      },
    ],
  },
  tradeHubs: [
    { name: "Nhava Sheva (JNPT), India", code: "INNSA", coords: [18.9499, 72.9515], role: "Primary Export Gateway" },
    { name: "Mundra Port, India", code: "INMUN", coords: [22.7533, 69.7042], role: "Western Coast Agro Gateway" },
    { name: "Jebel Ali, UAE", code: "AEJEA", coords: [25.0113, 55.0617], role: "Middle East Transshipment Hub" },
    { name: "Port of Rotterdam, Netherlands", code: "NLRTM", coords: [51.9244, 4.4777], role: "European Union Distribution" },
    { name: "Port of Singapore", code: "SGSIN", coords: [1.29027, 103.851959], role: "Asia-Pacific Regional Gateway" },
    { name: "Port of New York / New Jersey, USA", code: "USNYC", coords: [40.7128, -74.006], role: "North American Atlantic Gateway" },
  ],
};
