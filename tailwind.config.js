/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F8FAFD',
        sand: '#EAF1FD',
        ink: '#1C3048',
        slate: '#5B6B80',
        gold: '#B69B76',
        line: '#DCE5F2',
        brand: '#1F5FD6',
        sky: '#22B8F0',
        deep: '#0B1F3A',
      },
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
