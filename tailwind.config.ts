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
        background: "#0b1326",
        surface: "#171f33",
        "surface-variant": "#2d3449",
        "surface-container": "#222a3d",
        "surface-container-low": "#1a2238",
        "surface-container-high": "#2d3449",
        primary: "#d0bcff",
        secondary: "#89ceff",
        tertiary: "#ffb869",
        "on-surface": "#dae2fd",
        "on-surface-variant": "#cbc3d7",
        outline: "#494454",
      },
      fontFamily: {
        display: ["var(--font-montserrat)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      animation: {
        blink: "blink 0.7s infinite",
      },
      keyframes: {
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
