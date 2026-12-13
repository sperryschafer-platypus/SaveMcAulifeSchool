/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0F2342',
          50: '#EEF2F8',
          100: '#D6DEEC',
          200: '#A9BBD6',
          300: '#7B96BE',
          400: '#4E6E9B',
          500: '#2C4A74',
          600: '#16305A',
          700: '#0F2342',
          800: '#0A1930',
          900: '#060F1E',
        },
        crimson: {
          DEFAULT: '#C81E1E',
          light: '#E84747',
          dark: '#9E1414',
          50: '#FDECEC',
          100: '#F9D2D2',
        },
        gold: {
          DEFAULT: '#F59E0B',
          light: '#FBBF24',
          dark: '#B45309',
          50: '#FEF6E7',
        },
      },
      fontFamily: {
        display: ['"Archivo"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
