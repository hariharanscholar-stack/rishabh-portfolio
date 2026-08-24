/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#030f1a', // deep navy
          800: '#081C2D', // primary
          700: '#0f2c45',
        },
        cyan: {
          400: '#66E3FF', // accent
          500: '#00B7FF', // secondary
        }
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
