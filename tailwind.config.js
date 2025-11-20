/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          gold: '#D4AF37',
          'gold-light': '#FFD700',
          'gold-dark': '#B8860B',
          dark: '#0A0A0A',
          'dark-light': '#1A1A1A',
          gray: '#2A2A2A',
          light: '#FFFFFF',
          // Keep orange for backward compatibility with existing components
          orange: '#D4AF37',
        },
      },
    },
  },
  plugins: [],
}

