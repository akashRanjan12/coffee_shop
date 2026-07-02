import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        espresso: "#2C1810",
        latte: "#D4A574",
        cream: "#F5EDE3",
        "golden-brown": "#8B6B4D",
        "fresh-green": "#4A7C59",
        "dark-espresso": "#1A0F0A",
        "dark-surface": "#3D2A1F",
      },
      fontFamily: {
        heading: ["var(--font-playfair)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
        accent: ["var(--font-cormorant)", "serif"],
      },
      spacing: {
        18: "4.5rem",
        30: "7.5rem",
      },
      borderRadius: {
        soft: "8px",
        card: "12px",
        pill: "20px",
        hero: "40px",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        steam: "steam 3s ease-in-out infinite",
        bounceSlow: "bounceSlow 2s ease-in-out infinite",
        pulseSoft: "pulseSoft 2s ease-in-out infinite",
        beanFloat: "beanFloat 8s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        steam: {
          "0%": { opacity: "0", transform: "translateY(0) scale(1)" },
          "50%": { opacity: "0.6" },
          "100%": { opacity: "0", transform: "translateY(-40px) scale(1.5)" },
        },
        bounceSlow: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(8px)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.85", transform: "scale(1.05)" },
        },
        beanFloat: {
          "0%, 100%": { transform: "translate(0, 0) rotate(0deg)" },
          "33%": { transform: "translate(10px, -15px) rotate(120deg)" },
          "66%": { transform: "translate(-8px, -25px) rotate(240deg)" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
