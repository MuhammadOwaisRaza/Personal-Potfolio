/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-bg': '#0a0a0a',
        'off-white': '#f2f2f2',
        'muted-gray': '#888888',
      },
      fontFamily: {
        'sans': ['system-ui', 'Inter', 'Archivo', 'ui-sans-serif', 'sans-serif'],
        'display': ['system-ui', 'Inter', 'Archivo', 'ui-sans-serif', 'sans-serif'],
      },
      letterSpacing: {
        'widest': '0.15em',
      },
    },
  },
  plugins: [],
}
