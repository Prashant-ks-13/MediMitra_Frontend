/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef7f6",
          100: "#d7ece9",
          200: "#b0d9d3",
          300: "#80c1b7",
          400: "#4fa89a",
          500: "#2f8c7d",
          600: "#237064",
          700: "#1d5a51",
          800: "#1a4a43",
          900: "#163d38",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
