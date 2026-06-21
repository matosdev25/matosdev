import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        paper: "#f2f0eb",
        ink: "#11100e",
        muted: "#6f6a61",
        line: "#d8d3c9",
        red: "#e3262f"
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
        sans: ["var(--font-sans)", "Inter", "Arial", "sans-serif"]
      },
      boxShadow: {
        sticker: "8px 8px 0 #11100e",
        red: "6px 6px 0 #e3262f"
      }
    }
  },
  plugins: []
};

export default config;
