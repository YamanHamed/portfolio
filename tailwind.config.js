/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Clash Display"', '"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          950: '#0a0c0b',
          900: '#0e1311',
          800: '#141b18',
          700: '#1c2622',
          600: '#2a3731',
          500: '#3a4a42',
        },
        sage: {
          50: '#f1f7f2',
          100: '#dcf0de',
          200: '#b9e0bd',
          300: '#8bca92',
          400: '#5eae69',
          500: '#3d9049',
          600: '#2d7337',
          700: '#265c2e',
          800: '#214a27',
          900: '#1d3f23',
        },
        cream: {
          50: '#faf9f4',
          100: '#f4f1e8',
          200: '#e9e3d2',
        },
        sand: {
          400: '#e0b878',
          500: '#d6a25e',
          600: '#c08c4a',
        },
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-22px) rotate(2deg)' },
        },
        'orbit-spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '70%, 100%': { transform: 'scale(1.6)', opacity: '0' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 9s ease-in-out infinite',
        'orbit-spin': 'orbit-spin 40s linear infinite',
        'orbit-spin-rev': 'orbit-spin 28s linear infinite reverse',
        shimmer: 'shimmer 3s linear infinite',
        'pulse-ring': 'pulse-ring 3s cubic-bezier(0.4,0,0.6,1) infinite',
      },
    },
  },
  plugins: [],
};
