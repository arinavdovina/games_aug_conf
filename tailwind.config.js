/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F6F4EF',
        paper: '#FFFDF8',
        cobalt: '#315CF6',
        coral: '#FF6B57',
        sunshine: '#FFD84D',
        lime: '#B5DE77',
        graphite: '#202026',
      },
      boxShadow: {
        card: '0 14px 34px rgba(32, 32, 38, .08)',
        float: '0 22px 60px rgba(49, 92, 246, .22)',
      },
    },
  },
  plugins: [],
}
