/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vintage: {
          sepia: '#f4f3ee',
          beige: '#e8dcc0',
          brown: '#8b6f47',
          olive: '#6b7c32',
          'dark-brown': '#3d2f1f',
          cream: '#faf9f4',
        }
      },
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'body': ['Cormorant Garamond', 'serif'],
      },
    },
  },
  plugins: [],
}