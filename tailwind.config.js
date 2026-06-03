/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors:{
        blue:"#2669d4",
        wasabi:"#a9d97d",
        gold:"#E2D281"
      },
    },
  },
  plugins: [],
}

