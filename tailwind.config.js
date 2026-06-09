/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        yt: {
          bg: '#0f0f0f',
          surface: '#0f0f0f',
          card: '#212121',
          hover: '#272727',
          active: '#3f3f3f',
          text: '#f1f1f1',
          textMuted: '#aaaaaa',
        }
      },
      fontFamily: {
        sans: ['Roboto', 'Arial', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
