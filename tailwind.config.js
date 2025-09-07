/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        'path-pattern': "url('../assets/Path819.png')",
      },
    },
  },
  plugins: [],
}

