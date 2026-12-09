import type { Config } from "tailwindcss";

const config: Config = {
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#F7901A",
          hover: "#DF7E0E",
        },
        surface: {
          warm: "#F8EBD6",
          light: "#F7F7F7",
          white: "#FFFFFF",
          dark: "#000000",
          charcoal: "#0A0D0D",
        },
        ink: {
          primary: "#000000",
          secondary: "#686868",
          muted: "#928D8B",
          inverse: "#FFFFFF",
          "inverse-soft": "#E5E5E5",
        },
        line: {
          subtle: "#DFDFDF",
          muted: "#BFBFBF",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        script: ["var(--font-script)", "cursive"],
      },
      borderRadius: {
        cta: "4px",
      },
      boxShadow: {
        "cta-header": "0 2px 6px rgba(0, 0, 0, 0.16)",
        "cta-section": "0 4px 12px rgba(0, 0, 0, 0.12)",
      },
      maxWidth: {
        container: "1400px",
      },
    },
  },
  plugins: [],
};

export default config;
