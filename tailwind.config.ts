import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        background: "var(--background)", foreground: "var(--foreground)", "on-accent": "var(--on-accent)",
        black: "var(--black)", white: "var(--white)", muted: "var(--muted)", subtle: "var(--subtle)",
        red: { DEFAULT: "var(--red)", hover: "var(--red-hover)" },
        surface: { 1: "var(--surface-1)", 2: "var(--surface-2)", 3: "var(--surface-3)" },
        border: "var(--border)", success: "var(--success)", warning: "var(--warning)",
      },
      fontFamily: { sans: ["var(--font-sans)", "sans-serif"], mono: ["var(--font-mono)", "monospace"] },
      borderRadius: { ui: "var(--radius-ui)", input: "var(--radius-input)", button: "var(--radius-button)", card: "var(--radius-card)", panel: "var(--radius-panel)", modal: "var(--radius-modal)" },
    },
  },
  plugins: [],
};
export default config;
