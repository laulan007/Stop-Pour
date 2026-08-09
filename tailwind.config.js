/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: {
          50: '#f5f5f5',
          100: '#e8e8e8',
          200: '#cfcfcf',
          300: '#aaaaaa',
          400: '#858585',
          500: '#6b6b6b',
          600: '#575757',
          700: '#454545',
          800: '#383838',
          900: '#2c2c2c',
          950: '#242424',
        },
        gold: {
          50: '#fdf9ef',
          100: '#f9eed4',
          200: '#f2daa8',
          300: '#e8c070',
          400: '#d4a843',
          500: '#c49a2e',
          600: '#a67c1f',
          700: '#856018',
          800: '#6d4e18',
          900: '#5c4218',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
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
