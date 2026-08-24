import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    screens: {
      xs: "480px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1200px",
      "2xl": "1440px",
    },
    extend: {
      colors: {
        // Light editorial ground
        bg: "#FAF7F0",
        surface: "#F3EBDD",
        // Deep luxury darks
        dark: "#07150F",
        darkAlt: "#0D2118",
        black: "#0A0D0B",
        // Text
        ink: "#12241C",
        cream: "#F3EBDD",
        // Accent
        gold: "#C8A96B",
        goldDeep: "#A98850",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        luxury: "22px",
        "luxury-sm": "14px",
        "luxury-lg": "32px",
      },
      boxShadow: {
        soft: "0 4px 30px rgba(7, 21, 15, 0.06)",
        elegant: "0 24px 70px -20px rgba(7, 21, 15, 0.28)",
        gold: "0 8px 30px -10px rgba(200, 169, 107, 0.45)",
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
        drift: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        float: "float 9s ease-in-out infinite",
        marquee: "marquee 32s linear infinite",
        drift: "drift 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
