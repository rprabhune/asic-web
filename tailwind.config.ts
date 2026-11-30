import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        trade: {
          dark: "#080E1E",
          navy: "#0F1A30",
          card: "#152240",
          border: "#1E3158",
          cyan: "#00D4FF",
          blue: "#0284C7",
          gold: "#F59E0B",
          goldDark: "#D97706",
          slate: "#94A3B8",
          light: "#F8FAFC",
        },
        asic: {
          teal: "#00D4FF",
          deepTeal: "#0284C7",
          dark: "#0A1128",
          charcoal: "#1E293B",
          subtle: "#64748B",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "-apple-system", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float-slow": "float 6s ease-in-out infinite",
        "dash-flow": "dash 20s linear infinite",
        "orbit": "orbit 30s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        dash: {
          to: { strokeDashoffset: "-1000" },
        },
        orbit: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
