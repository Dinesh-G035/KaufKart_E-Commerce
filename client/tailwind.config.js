import colors from 'tailwindcss/colors';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./client/index.html",
    "./client/src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#C9420F',
          dark: '#A9340A',
          light: '#FFF1E9',
        },
        secondary: {
          DEFAULT: '#0B2947',
          dark: '#071B30',
        },
        accent: '#F45112',
        success: '#10b981',
        warning: '#f59e0b',
        danger: '#ef4444',
        dark: '#0B2947',
        'gray-custom': '#64748B',
        light: '#F1F4F7',
        surface: '#F7F9FB',
        card: '#FFFFFF',
        border: '#E1E7EE',
        // Globablly alias hardcoded colors to the new theme
        slate: {
          ...colors.gray,
          50: '#F8FAFC', // Overall background
          100: '#E5E7EB', // Borders
          200: '#E5E7EB', // Dividers
          900: '#111827', // Main text
        },
        indigo: colors.blue,
        rose: colors.orange,
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        heading: ['Manrope', 'DM Sans', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'primary-gradient': 'linear-gradient(to right, #C9420F, #E95519)',
      },
      boxShadow: {
        'soft': '0 4px 10px rgba(0,0,0,0.1)',
        'sm': '0 1px 2px 0 rgba(0,0,0,0.05)',
        'md': '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)',
        'lg': '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)',
        'xl': '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          from: { opacity: '0', transform: 'translateY(-12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.96)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.4s ease-out both',
        slideUp: 'slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) both',
        slideDown: 'slideDown 0.4s cubic-bezier(0.16, 1, 0.3, 1) both',
        scaleIn: 'scaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) both',
        shimmer: 'shimmer 1.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};