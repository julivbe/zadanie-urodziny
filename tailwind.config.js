/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./main.js"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#8b5cf6', // Twój własny kolor 
      }
    },
  },
  plugins: [],
}