import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Terciopelo granate de la takchita
        velvet: { 950: "#1c0613", 900: "#2a0a1d", 800: "#3b0d2a", 700: "#561a3e", 600: "#73284f" },
        // Verde petróleo del segundo caftán
        teal: { 900: "#082524", 800: "#0e3b3a", 700: "#15524f" },
        // Hilo de oro
        gold: { 300: "#f0cf86", 400: "#e3b55c", 500: "#d9a441", 600: "#a87a26" },
        ivory: { 50: "#fbf7ef", 100: "#f6efe2", 300: "#e6d8c0", 400: "#cdb99b" },
        rose: { 400: "#f08a8a" },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      keyframes: {
        rise: { from: { transform: "translateY(24px)", opacity: "0" }, to: { transform: "none", opacity: "1" } },
        stitch: { from: { strokeDashoffset: "1" }, to: { strokeDashoffset: "0" } },
        knot: { "0%": { transform: "scale(0)" }, "70%": { transform: "scale(1.25)" }, "100%": { transform: "scale(1)" } },
      },
      animation: {
        rise: "rise 900ms cubic-bezier(0.16,1,0.3,1) both",
        stitch: "stitch 1400ms cubic-bezier(0.65,0,0.35,1) both",
        knot: "knot 420ms cubic-bezier(0.16,1,0.3,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
