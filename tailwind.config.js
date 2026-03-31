/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          100: '#d8f3ff',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
        },
        ink: {
          100: '#d7e3f4',
          200: '#9fb3c8',
          900: '#0f172a',
          950: '#07111f',
        },
        system: {
          500: '#ef4444',
        },
        user: {
          500: '#f97316',
          600: '#22c55e',
        },
        alert: {
          300: '#fca5a5',
          500: '#ef4444',
        },
      },
    },
  },
  plugins: [],
}
