import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        archivo: ["Archivo", "sans-serif"],
        sans: ["Archivo", "sans-serif"],
        display: ["Chivo Mono", "monospace"],
        mono: ["Chivo Mono", "monospace"],
      },
      colors: {
        background: "#000D12",
        "background-2": "#111114",
        "background-3": "#16161a",
        "card-bg": "#01141B",
        primary: {
          DEFAULT: "#4f6ef7",
          light: "#6b85ff",
          dark: "#000D12",
          glow: "rgba(79, 110, 247, 0.2)",
        },
        accent: {
          DEFAULT: "#00d4aa",
          light: "#2eecbf",
          dark: "#00b894",
        },
        border: {
          DEFAULT: "rgba(255, 255, 255, 0.08)",
          light: "rgba(255, 255, 255, 0.12)",
        },
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #4f6ef7 0%, #7b5ea7 100%)",
        "gradient-accent": "linear-gradient(135deg, #00d4aa 0%, #4f6ef7 100%)",
        "gradient-card": "linear-gradient(135deg, rgba(79,110,247,0.1) 0%, rgba(123,94,167,0.05) 100%)",
        "gradient-hero": "radial-gradient(ellipse at 30% 50%, rgba(79,110,247,0.1) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(123,94,167,0.1) 0%, transparent 50%)",
        "gradient-glow": "radial-gradient(circle, rgba(79,110,247,0.2) 0%, transparent 70%)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(79, 110, 247, 0.15)",
        "glow-strong": "0 0 60px rgba(79, 110, 247, 0.3)",
        card: "0 20px 60px rgba(0, 0, 0, 0.5)",
        button: "0 8px 32px rgba(79, 110, 247, 0.3)",
      },
      animation: {
        "float": "float 5s ease-in-out infinite",
        "float-slow": "float 7s ease-in-out infinite reverse",
        "marquee": "marquee 30s linear infinite",
        "marquee-pause": "marquee 30s linear infinite paused",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        "gradient-shift": "gradient-shift 8s ease infinite",
        "blob": "blob 12s ease-in-out infinite",
        "blob-slow": "blob 18s ease-in-out infinite alternate",
        "spin-slow": "spin 20s linear infinite",
        "bar-grow": "bar-grow 1s ease forwards",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(79,110,247,0.2)" },
          "50%": { boxShadow: "0 0 40px rgba(79,110,247,0.5)" },
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        blob: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "25%": { transform: "translate(30px, -20px) scale(1.05)" },
          "50%": { transform: "translate(-20px, 20px) scale(0.95)" },
          "75%": { transform: "translate(20px, 30px) scale(1.05)" },
        },
        "bar-grow": {
          from: { transform: "scaleY(0)", transformOrigin: "bottom" },
          to: { transform: "scaleY(1)", transformOrigin: "bottom" },
        },
      },
      borderRadius: {
        xl: "16px",
        "2xl": "20px",
        "3xl": "28px",
        "4xl": "36px",
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
