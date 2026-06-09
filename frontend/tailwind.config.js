/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f4f6fe',
          100: '#ebedfe',
          200: '#dcdffe',
          300: '#c2c6fd',
          400: '#9fa3fc',
          500: '#7a7bfa',
          600: '#5a55f2',
          700: '#483fe0',
          800: '#3c34ba',
          900: '#332d96',
          950: '#1f1a5b',
        },
        dark: {
          50: '#f6f6f7',
          100: '#ececed',
          200: '#d5d6d8',
          300: '#b1b2b6',
          400: '#84868c',
          500: '#64666d',
          600: '#4e5057',
          700: '#3f4046',
          800: '#2c2d30',
          900: '#1a1b1d',
          950: '#0f0f11',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
