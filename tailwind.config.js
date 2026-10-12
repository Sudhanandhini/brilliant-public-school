/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          sky: '#29ABE2',
          navy: '#065C8C',
          gold: '#F7941D'
        }
      },
      boxShadow: {
        soft: '0 18px 40px -24px rgba(6, 92, 140, 0.35)'
      }
    }
  },
  plugins: []
};
