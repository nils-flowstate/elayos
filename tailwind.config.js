/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: '#C9A84C',
        'deep-gold': '#8B6914',
        onyx: '#0A0A0F',
        obsidian: '#12121A',
        lapis: '#1A2744',
        phoenix: '#E05020',
        sand: '#E8D5A3',
        muted: '#6B6B7A',
        'hero-bg': '#050508',
      },
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        sans: ['DM Sans', 'sans-serif'],
        playfair: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
