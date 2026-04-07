/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        abyss: '#040711',
        neonBlue: '#4f7cff',
        neonViolet: '#9d5cff'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 35px rgba(79, 124, 255, 0.45)',
        violet: '0 0 35px rgba(157, 92, 255, 0.35)'
      }
    }
  },
  plugins: []
};
