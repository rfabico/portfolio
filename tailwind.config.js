/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    screens: {
      sm: '640px',
      md: '768px',
      lg: '1280px',
      xl: '1536px',
    },
    extend: {
      backgroundImage: {
        'hero': "url('/src/static/w3.png')",
        'example': "url('/src/static/bgexample.png')"
      },
    },
  },
  plugins: [],
}