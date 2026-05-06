import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FAF8F5",
        sand: "#F5F1EA",
        soft: "#F8F4EE",
        clay: "#D97757",
        clayHover: "#C96849",
        clayActive: "#B85B3E",
        claySoft: "#F3D6CB",
        claySubtle: "#FAE8E1",
        ink: "#1A1A1A",
        cocoa: "#4A4543",
        warmGray: "#7A736F",
        mist: "#E8DED2",
        sage: "#7F9A65",
        sidebar: "#2C2A28",
        sidebarText: "#F5F1EA"
      },
      boxShadow: {
        warm: "0 12px 30px rgba(180, 150, 120, 0.12)",
        float: "0 16px 40px rgba(180, 140, 110, 0.16)",
        accent: "0 10px 24px rgba(217, 119, 87, 0.18)"
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "sans-serif"
        ]
      }
    }
  },
  plugins: []
};

export default config;
