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
      // all of these are switched off in App.css when the visitor prefers less motion
      keyframes: {
        rise: { from: { opacity: "0", transform: "translateY(24px)" } },
        appear: { from: { opacity: "0", transform: "translateY(6px)" } },
        settle: { from: { transform: "scale(1.08)" } },
        pin: { from: { opacity: "0", transform: "translateY(-28px)" } },
      },
      animation: {
        rise: "rise 700ms cubic-bezier(0.16, 1, 0.3, 1) both",
        appear: "appear 220ms ease-out both",
        settle: "settle 1600ms cubic-bezier(0.16, 1, 0.3, 1) both",
        pin: "pin 450ms cubic-bezier(0.16, 1, 0.3, 1) both",
      },
      fontFamily: {
        sans: ['"Archivo Variable"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
