/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fredoka One', 'cursive'],
        body: ['Nunito', 'sans-serif'],
      },
      colors: {
        sunshine: '#FFD166',
        coral:    '#FF6B6B',
        sky:      '#4ECDC4',
        grape:    '#A78BFA',
        mint:     '#6BCB77',
        cream:    '#FFF9F0',
        warm:     '#FFF3E0',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '3rem',
      },
      animation: {
        'float':        'float 3s ease-in-out infinite',
        'float-slow':   'float 5s ease-in-out infinite',
        'fade-up':      'fadeUp 0.6s ease forwards',
        'bounce-slow':  'bounce 2s infinite',
        'wiggle':       'wiggle 1s ease-in-out infinite',
        'spin-slow':    'spin 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%':      { transform: 'rotate(3deg)' },
        },
      },
    },
  },
  plugins: [],
}
