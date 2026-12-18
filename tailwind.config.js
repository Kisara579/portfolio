/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        minimal: {
          bg: "rgb(var(--minimal-bg) / <alpha-value>)",
          surface: "rgb(var(--minimal-surface) / <alpha-value>)",
          tint: "rgb(var(--minimal-tint) / <alpha-value>)",
          border: "rgb(var(--minimal-border) / <alpha-value>)",
          "border-hover": "rgb(var(--minimal-border-hover) / <alpha-value>)",
          text: "rgb(var(--minimal-text) / <alpha-value>)",
          "text-secondary": "rgb(var(--minimal-text-secondary) / <alpha-value>)",
          "text-muted": "rgb(var(--minimal-text-muted) / <alpha-value>)",
          accent: "rgb(var(--minimal-accent) / <alpha-value>)",
          "accent-ink": "rgb(var(--minimal-accent-ink) / <alpha-value>)",
          "accent-light": "rgb(var(--minimal-accent-light) / <alpha-value>)",
          "accent-soft": "rgb(var(--minimal-accent-soft) / <alpha-value>)",
          "accent-dark": "rgb(var(--minimal-accent-dark) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["Space Grotesk", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      boxShadow: {
        card: "var(--shadow-card)",
        "card-hover": "var(--shadow-card-hover)",
        nav: "var(--shadow-nav)",
      },
    },
  },
  plugins: [],
};
