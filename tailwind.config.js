/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    container: {
      center: true,
      padding: {
        DEFAULT: "16px",
        sm: "24px",
        xl: "40px",
        "2xl": "60px",
      },
    },
    extend: {
      colors: {
        // taken from the BYKKC crest
        brand: { DEFAULT: "#c0101a", dark: "#980b13", light: "#fdecec" },
        ink: { DEFAULT: "#141416", soft: "#55565c" },
        mat: { DEFAULT: "#f4f5f6", line: "#dfe0e3" },
      },
      fontFamily: {
        sans: ['"Archivo Variable"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
