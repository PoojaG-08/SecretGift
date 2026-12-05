/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        christmas: {
          red: '#C62828',
          redDark: '#9E1B1B',
          redLight: '#EF5350',
          green: '#165B33',
          darkGreen: '#0B3D2E',
          gold: '#F8B229',
          goldLight: '#FFD54F',
          cream: '#FFF8E7',
          creamDark: '#F5EAD0',
        },
      },
      fontFamily: {
        display: ['"Fredoka"', '"Nunito"', 'system-ui', 'sans-serif'],
        sans: ['"Nunito"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        festive: '0 10px 30px -10px rgba(11, 61, 46, 0.14)',
        card: '0 8px 24px -6px rgba(198, 40, 40, 0.08), 0 4px 12px -4px rgba(11, 61, 46, 0.06)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.3', transform: 'scale(0.85)' },
          '50%': { opacity: '1', transform: 'scale(1.15)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
      },
      animation: {
        floatSlow: 'floatSlow 4s ease-in-out infinite',
        twinkle: 'twinkle 2.4s ease-in-out infinite',
        wiggle: 'wiggle 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
