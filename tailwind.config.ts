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
        forest: {
          50:  "#f2f7f2",
          100: "#e0ece0",
          200: "#c2d9c3",
          300: "#97bf99",
          400: "#659e68",
          500: "#437f46",
          600: "#2f6432",
          700: "#264f29",
          800: "#1f3f22",
          900: "#19341c",
          950: "#0d1f0e",
        },
        earth: {
          50:  "#faf6f0",
          100: "#f2e9d8",
          200: "#e4d0b0",
          300: "#d3b282",
          400: "#c2915a",
          500: "#b47540",
          600: "#9a5f34",
          700: "#7e4a2c",
          800: "#673d28",
          900: "#573425",
          950: "#2f1a12",
        },
        sand: {
          50:  "#fdfbf5",
          100: "#faf4e4",
          200: "#f4e7c4",
          300: "#ecd599",
          400: "#e2be69",
          500: "#d9a843",
          600: "#c48d2e",
          700: "#a37025",
          800: "#855925",
          900: "#6e4a22",
          950: "#3d2710",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};

export default config;
