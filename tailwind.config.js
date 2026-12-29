/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    screens: {
      sm: '776px',
      md: '992px',
      lg: '1024px',
      xl: '1279px',
      xxl: '1560px',
    },

    container: {
      center: true,
      padding: {
        DEFAULT: '16px',
        sm: '20px',
        md: '24px',
        lg: '32px',
        xl: '48px',
        '2xl': '64px',
      },
    },

    extend: {
      colors: {
        'dashboard-item': '#f7f6f6',
        teal: '#1a9aaa',
        teal2: '#4ecdc4',
        navy: '#0a1628',
        navy2: '#0d1e35',
        gold: '#c9a96e',
        // Public site design system (Trio Travel brand red + warm neutrals)
        brand: {
          DEFAULT: '#c8161d',
          light: '#ef4a50',
          dark: '#a3121a',
          50: '#fdf2f2',
          100: '#fbe3e3',
        },
        ink: {
          DEFAULT: '#17130f',
          900: '#17130f',
          800: '#26211c',
          700: '#3b352e',
          600: '#5c554c',
          500: '#7b7369',
          400: '#a29a8f',
          300: '#cbc4b9',
          200: '#e5dfd5',
          100: '#f0ebe3',
        },
        ivory: '#faf7f2',
        sand: '#f3eee6',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'Cambria', 'serif'],
        body: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(23,19,15,0.04), 0 8px 24px -12px rgba(23,19,15,0.12)',
        lift: '0 2px 4px rgba(23,19,15,0.04), 0 24px 48px -20px rgba(23,19,15,0.28)',
      },
    },
  },
  plugins: [],
};
