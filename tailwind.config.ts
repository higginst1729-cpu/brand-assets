import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Cal Sans", "Inter", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          50:  "#fef2f4",
          100: "#fce7eb",
          200: "#f9d0d8",
          300: "#f4a9b8",
          400: "#ec7490",
          500: "#e94560",
          600: "#d42847",
          700: "#b21d38",
          800: "#951c35",
          900: "#7f1b32",
        },
      },
      boxShadow: {
        card: "0 1px 3px 0 rgba(0,0,0,0.06), 0 1px 2px -1px rgba(0,0,0,0.04)",
        "card-hover": "0 8px 24px -4px rgba(0,0,0,0.10), 0 4px 8px -4px rgba(0,0,0,0.06)",
        drawer: "-8px 0 40px rgba(0,0,0,0.12)",
      },
      animation: {
        "slide-in": "slideIn 0.28s cubic-bezier(0.22,1,0.36,1)",
        "fade-in": "fadeIn 0.2s ease",
      },
      keyframes: {
        slideIn: {
          "0%": { transform: "translateX(100%)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
