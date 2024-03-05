/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Allesgut brand colors - adjust these based on actual brand colors
        'allesgut-primary': '#1e40af',
        'allesgut-secondary': '#06b6d4',
        'allesgut-accent': '#10b981',
      },
    },
  },
  plugins: [],
}
