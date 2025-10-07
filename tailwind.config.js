/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'roll': 'roll 1.5s ease-in-out',
        'bounce-slow': 'bounce 2s infinite',
        'pulse-fast': 'pulse 1s infinite',
      },
      keyframes: {
        roll: {
          '0%': { transform: 'rotateX(0deg) rotateY(0deg)' },
          '25%': { transform: 'rotateX(90deg) rotateY(90deg)' },
          '50%': { transform: 'rotateX(180deg) rotateY(180deg)' },
          '75%': { transform: 'rotateX(270deg) rotateY(270deg)' },
          '100%': { transform: 'rotateX(360deg) rotateY(360deg)' },
        }
      },
      colors: {
        'dice': {
          'red': '#dc2626',
          'white': '#ffffff',
          'dot': '#1f2937'
        }
      },
      fontFamily: {
        'game': ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

