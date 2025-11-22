/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: 'var(--color-canvas)',
        parchment: 'var(--color-parchment)',
        mist: 'var(--color-mist)',
        ink: 'var(--color-ink)',
        stone: 'var(--color-stone)',
        gold: 'var(--color-gold)',
        amber: 'var(--color-amber)',
        blush: 'var(--color-blush)',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Fraunces', 'serif'],
        sans: ['Inter', 'Satoshi', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        'content': '1440px',
      },
      boxShadow: {
        cinematic: '0 24px 60px rgba(20, 22, 30, 0.12)',
        veil: '0 12px 30px rgba(41, 43, 52, 0.08)',
      },
      transitionTimingFunction: {
        'out-soft': 'cubic-bezier(0.22, 1.0, 0.36, 1.0)',
        'in-soft': 'cubic-bezier(0.65, 0, 0.35, 1.0)',
      },
    },
  },
  plugins: [],
};
