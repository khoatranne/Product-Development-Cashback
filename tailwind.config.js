/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        momo: {
          50: '#FFEFF4',
          100: '#FEC8DC',
          200: '#FF9DBE',
          400: '#F95396',
          500: '#F43381',
          600: '#A50064',
          700: '#810041',
          900: '#580036',
        },
        shopee: {
          500: '#EE4D2D',
          600: '#D73211',
        },
      },
      fontFamily: {
        sans: [
          '"Inter"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Text"',
          '"Roboto"',
          'sans-serif',
        ],
        display: [
          '"Inter"',
          '-apple-system',
          'BlinkMacSystemFont',
          'sans-serif',
        ],
        signature: [
          '"MOMO Signature"',
          'cursive',
        ],
      },
      keyframes: {
        slideUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0.6' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-110%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'scale(0.98)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        progressFill1500: {
          '0%': { width: '0%' },
          '30%': { width: '42%' },
          '75%': { width: '82%' },
          '100%': { width: '100%' },
        },
      },
      animation: {
        slideUp: 'slideUp 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        slideDown: 'slideDown 0.32s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        fadeIn: 'fadeIn 0.2s ease-out forwards',
        progress1500: 'progressFill1500 1.45s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
    },
  },
  plugins: [],
};
