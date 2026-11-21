/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        limestone: '#EAE5DC',
        charcoal: '#252521',
        terracotta: '#A66D50',
        'terracotta-ink': '#8A5539',
        'terracotta-light': '#D4A382',
        concrete: '#B9B5AD',
        'warm-white': '#F7F5F0',
        'deep-black': '#171714',
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        body: ['Manrope', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '-0.045em',
        micro: '0.18em',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
      },
    },
  },
  plugins: [],
};
