/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          1: '#0c0c0f',
          2: '#141418',
          3: '#1b1b22',
          4: '#24242d',
          5: '#2e2e3a',
        },
        text: {
          1: '#f0eff8',
          2: '#9995b3',
          3: '#5f5d73',
          4: '#3d3b4d',
        },
        border: {
          1: 'rgba(255,255,255,0.07)',
          2: 'rgba(255,255,255,0.12)',
        },
        blue: '#5b8def',
        green: '#27c988',
        red: '#e85050',
        amber: '#f0a23c',
        purple: '#9b77f0',
        teal: '#3dd4b0',
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
        serif: ['Cormorant Garamond', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.35s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
