/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Roboto", "sans-serif"],
        arialBlack: ["Arial Black", "sans-serif"],
      },
      keyframes: {
        slideRight: {
          "0%": {
            opacity: "0",
            transform: "translateX(-50px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateX(0)",
          },
        },
        slideLeft: {
          "0%": {
            opacity: "0",
            transform: "translateX(50px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateX(0)",
          },
        },
        grow: {
          "0%": {
            opacity: "0",
            transform: "translateY(-50px) scale(0.75)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0) scale(1)",
          },
        },
        slideUp: {
          "0%": {
            opacity: "0",
            transform: "translateY(50px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateX(0)",
          },
        },
      },
      animation: {
        slideRightAnimation: "slideRight 0.5s ease-in-out forwards",
        slideLeftAnimation: "slideLeft 0.5s ease-in-out forwards",
        growAnimation: "grow 0.75s ease-in-out forwards",
        slideUp: "slideUp 0.75s ease-in-out forwards",
      },
    },
  },
  plugins: [require("tailwindcss-motion")],
};
