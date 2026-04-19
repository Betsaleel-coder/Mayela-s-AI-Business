/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#00372c',
        primary_container: '#004a3b',
        secondary: '#fcaa33',
        secondary_container: '#f5e4cd',
        surface: '#f7faf8',
        'surface-container-low': '#f1f4f2',
        'surface-container-lowest': '#ffffff',
      },
      fontFamily: {
        heading: ['WorkSans_700Bold', 'sans-serif'], // Assumes Expo Google Fonts
        body: ['Inter_400Regular', 'sans-serif'],
      },
      borderRadius: {
        '2rem': '32px',
      },
    },
  },
  plugins: [],
}
