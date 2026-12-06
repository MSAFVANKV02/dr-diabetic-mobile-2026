// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Primary Hospital Teal / Green-Touch Palette (Used in HomeScreen)
        primary: {
          DEFAULT: "#0D9488", // teal-600
          50: "#F0FDFA",
          100: "#CCFBF1",
          200: "#99F6E4",
          300: "#5EEAD4",
          400: "#2DD4BF",
          500: "#14B8A6",
          600: "#0D9488",
          700: "#0F766E",
          800: "#115E59",
          900: "#134E4A",
          950: "#042F2E",
        },
        // Secondary Medical Sky Blue
        secondary: {
          DEFAULT: "#0284C7", // sky-600
          50: "#F0F9FF",
          100: "#E0F2FE",
          200: "#BAE6FD",
          300: "#7DD3FC",
          500: "#0EA5E9",
          600: "#0284C7",
          700: "#0369A1",
          900: "#0C4A6E",
          950: "#082F49",
        },
        // Emerald Green Touch for Optimal Readings
        emeraldTouch: {
          DEFAULT: "#059669",
          50: "#ECFDF5",
          100: "#D1FAE5",
          500: "#10B981",
          600: "#059669",
          700: "#047857",
          950: "#022C22",
        },
        // Glucose Status Semantic Colors
        status: {
          normal: "#16A34A",
          normalBg: "#DCFCE7",
          elevated: "#D97706",
          elevatedBg: "#FEF3C7",
          critical: "#DC2626",
          criticalBg: "#FEE2E2",
        },
      },
    },
  },
  plugins: [],
};
