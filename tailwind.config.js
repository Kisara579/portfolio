/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        minimal: {
          bg: "#fbfdfb",
          surface: "#ffffff",
          tint: "#f4f9f5",
          border: "#e1ebe3",
          "border-hover": "#b4d4bc",
          text: "#122016",
          "text-secondary": "#475c4e",
          "text-muted": "#728779",
          accent: "#1f7a44",
          "accent-light": "#ecf6ef",
          "accent-soft": "#cfe8d5",
          "accent-dark": "#175c33",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(18, 32, 22, 0.03)",
        "card-hover": "0 8px 24px rgba(18, 32, 22, 0.05)",
        nav: "0 4px 20px rgba(18, 32, 22, 0.04)",
      },
    },
  },
  plugins: [],
};
