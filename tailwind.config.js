/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        bloom: {
          fondo: '#faf8f5',
          beige: '#e3d7bf',
          crema: '#f4fcd9',
          moca: '#907761',
          oscuro: '#534340',
          verde: '#c5d6a4',
        }
      }
    }
  },
  plugins: [],
}