/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#e6f7f4",
          100: "#cdeee8",
          200: "#9cded2",
          300: "#6aced0",
          400: "#39beaa",
          500: "#0f766e",
          600: "#0d625c",
          700: "#0a4e49",
          800: "#073b36",
          900: "#042723"
        }
      }
    },
  },
  plugins: [],
};
