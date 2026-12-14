/** @type {import('tailwindcss').Config} */
export default {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        minimal: {
          bg: "#F7F6F2",
          surface: "#FFFFFF",
          tint: "#EAE8E1",
          border: "#D9D6CE",
          "border-hover": "#C2BDB2",
          text: "#171717",
          "text-secondary": "#4F4E49",
          "text-muted": "#6D6B65",
          accent: "#F06432",
          "accent-ink": "#A83B16",
          "accent-light": "#FBE8DF",
          "accent-soft": "#F5CBB9",
          "accent-dark": "#C84D20",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["Space Grotesk", "Inter", "system-ui", "sans-serif"],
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
