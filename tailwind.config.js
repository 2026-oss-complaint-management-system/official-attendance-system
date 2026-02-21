/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1E3A8A',
        'light-bg': '#F8FAFC',
        'card-bg': '#FFFFFF',
      },
    },
  },
  plugins: [],
}
