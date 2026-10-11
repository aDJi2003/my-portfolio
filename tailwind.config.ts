import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        p5: {
          red: "#FF0000",
          "dark-red": "#CC0000",
          black: "#0A0A0A",
          panel: "#111111",
          "panel-light": "#1A1A1A",
        },
      },
      fontFamily: {
        bebas: ["var(--font-bebas)", "sans-serif"],
        outfit: ["var(--font-outfit)", "sans-serif"],
      },
      animation: {
        "diagonal-slide": "diagonalSlide 20s linear infinite",
      },
      keyframes: {
        diagonalSlide: {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "80px 80px" },
        },
      },
    },
  },
  plugins: [],
};

export default config;