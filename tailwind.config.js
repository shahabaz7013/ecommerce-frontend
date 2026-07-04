/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'shopkart-dark': '#063A29',
        'shopkart-light': '#3DB145',
      }
    },
  },
  plugins: [],
}
