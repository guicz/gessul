/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'gesul': {
          orange: '#FF660C',
          green: '#3C5250'
        }
      }
    },
  },
  plugins: [],
};