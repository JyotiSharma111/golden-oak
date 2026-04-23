/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        "brand-primary": "#1A7F4A",
        "brand-dark": "#145F38",
        "brand-light": "#E8D3B5",

        "neutral-100": "#F8F8F8",
        "neutral-200": "#EDEDED",
        "neutral-900": "#1A1A1A",
      },

      fontFamily: {
        heading: ["Inter", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
      },
      boxShadow: {
        card: "0 4px 20px rgba(0,0,0,0.08)",
      },
    },
  },
};
