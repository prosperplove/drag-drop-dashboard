/** @type {import('tailwindcss').Config} */
export default {

  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],

  theme: {
    extend: {

      colors: {
        dashboard: {
          bg: "#F8FAFC",
          sidebar: "#0F172A",
          card: "#FFFFFF",
          primary: "#2563EB",

          text: {
            primary: "#0F172A",
            secondary: "#64748B",
          },

          border: "#E2E8F0",
          success: "#22C55E",
          danger: "#EF4444",
        },
      },

      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,0.05)",
        cardHover: "0 10px 25px rgba(0,0,0,0.08)",
      },

      borderRadius: {
        card: "12px",
      },

    },
  },

  plugins: [],
};