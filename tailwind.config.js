/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sje: {
          navy: '#142033',
          'navy-light': '#1E2F4A',
          ivory: '#F7F5EF',
          'ivory-dark': '#EDE9DD',
          gold: '#B8892D',
          'gold-dark': '#9E7422',
          'gold-soft': '#F5EFE0',
          slate: '#263247',
          gray: '#687386',
          border: '#E2DDD0',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
