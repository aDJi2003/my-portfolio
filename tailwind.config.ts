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
        scanline: "scanline 6s linear infinite",
        "diagonal-slide": "diagonalSlide 20s linear infinite",
        "pulse-red": "pulseRed 2s ease-in-out infinite",
        "slash-in": "slashIn 0.6s cubic-bezier(0.77, 0, 0.175, 1) forwards",
      },
      keyframes: {
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        diagonalSlide: {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "80px 80px" },
        },
        pulseRed: {
          "0%, 100%": { opacity: "0.3" },
          "50%": { opacity: "0.6" },
        },
        slashIn: {
          "0%": { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" },
          "100%": { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;