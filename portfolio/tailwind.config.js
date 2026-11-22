/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#090B0E",
        surface: "#10141A",
        "surface-raised": "#151B23",
        hairline: "#1E2530",
        "hairline-strong": "#2E3949",
        accent: "#60A5FA",
        "accent-hover": "#7DB6FB",
        "ink-primary": "#F1F5F9",
        "ink-secondary": "#94A3B8",
        "ink-muted": "#7C8EA3",
      },
      fontFamily: {
        sans: ['"Inter"', "system-ui", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      boxShadow: {
        soft: "0 20px 60px rgba(0, 0, 0, 0.45)",
      },
    },
  },
  plugins: [],
};
