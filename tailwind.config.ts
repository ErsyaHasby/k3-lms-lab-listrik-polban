import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        heading: ["Poppins", "system-ui", "sans-serif"],
        mono: ["Rubik", "ui-monospace", "monospace"],
      },
      colors: {
        brand: {
          red: "#DC2626",
          "red-hover": "#B91C1C",
          "red-soft": "#FEF2F2",
          ink: "#0F172A",
          muted: "#475569",
          surface: "#F8FAFC",
          border: "#E2E8F0",
        },
      },
    },
  },
  plugins: [],
};

export default config;
