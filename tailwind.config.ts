import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#141311",
        paper: "#FCFCFB",
        "paper-deep": "#F3F3F0",
        graphite: "#6B6862",
        reverse: "#FAF9F6",
        signal: "#2E43E0",
        "signal-dark": "#5468FF",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
      },
      maxWidth: {
        "7xl": "80rem",
      },
    },
  },
  plugins: [],
};

export default config;
