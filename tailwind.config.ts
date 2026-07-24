import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FAF8F6",
        card: "rgba(255,255,255,.72)",
        cardBorder: "rgba(0,0,0,.08)",
        primary: "#2A2827",
        secondary: "#766C66",
        accent: "#D7B7C8",
        gold: "#C8A469",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        luxury: "28px",
        "luxury-sm": "18px",
        "luxury-lg": "40px",
      },
      boxShadow: {
        soft: "0 4px 30px rgba(42, 40, 39, 0.06)",
        elegant: "0 20px 60px -15px rgba(42, 40, 39, 0.15)",
        gold: "0 8px 30px -8px rgba(200, 164, 105, 0.35)",
      },
      backdropBlur: {
        xs: "2px",
      },
      transitionTimingFunction: {
        luxury: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      maxWidth: {
        content: "1440px",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) translateX(0)" },
          "50%": { transform: "translateY(-20px) translateX(10px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
