/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/index.html", "./src/**/*.{html,ts}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Manrope", "sans-serif"],
        mono: ["DM Mono", "monospace"],
      },
      colors: {
        ink: "#08090f",
        panel: "#11131d",
        line: "#252838",
        lime: "#c6f36b",
        violet: "#9b8cff",
      },
      boxShadow: {
        glow: "0 0 70px rgba(198,243,107,.12)",
      },
    },
  },
  plugins: [],
};