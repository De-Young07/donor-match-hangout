/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ruby: {
          950: '#1D0205',
          900: '#2B0307',
          800: '#4A050D',
          700: '#5C0610',
          600: '#7A0916',
          500: '#A50E20',
        },
        gold: {
          200: '#FDE68A',
          300: '#F6D365',
          400: '#E5B842',
          500: '#C59B27',
          600: '#9A7414',
        },
        ivory: '#FFFDF9',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      keyframes: {
        heartbeat: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.85' },
          '14%': { transform: 'scale(1.06)', opacity: '1' },
          '28%': { transform: 'scale(1)', opacity: '0.9' },
          '42%': { transform: 'scale(1.035)', opacity: '0.98' },
          '70%': { transform: 'scale(1)', opacity: '0.85' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.65)', opacity: '0.9' },
          '80%, 100%': { transform: 'scale(2.35)', opacity: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        heartbeat: 'heartbeat 1.666s ease-in-out infinite',
        pulseRing: 'pulseRing 1.666s cubic-bezier(0, 0, 0.2, 1) infinite',
        shimmer: 'shimmer 4s linear infinite',
      },
    },
  },
  plugins: [],
};
