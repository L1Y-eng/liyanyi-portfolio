/** @type {import('tailwindcss').Config} */
const fontStack = ['"Helvetica Neue ME"', 'Helvetica', 'Arial', 'sans-serif']

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#efeee9',
      },
      fontFamily: {
        hn: fontStack,
        sans: fontStack,
        serif: fontStack,
      },
    },
  },
  plugins: [],
}
