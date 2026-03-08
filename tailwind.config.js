/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bajaj: {
          blue: '#003366',
          red: '#CC0000',
          dark: '#1a1a2e',
          darker: '#16213e',
        }
      }
    },
  },
  plugins: [],
}
