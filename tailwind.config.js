/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nafas: {
          bg: '#0E1312',
          card: '#161B19',
          'card-hover': '#1B221F',
          border: '#212925',
          pillGreen: '#8AE18D',
          pillGreenText: '#0B2319',
          pillPurple: '#6D28D9',
          pillPurpleText: '#F3E8FF',
          chartBg: '#8DA59A',
          chartBgDark: '#7F988D',
          chartLineDark: '#13211B',
          chartLineLight: '#E2EBE7',
          textMuted: '#788880',
          textSub: '#A1B1A9',
        },
        forest: {
          950: '#071512',
          900: '#102C27',
          800: '#174A3A',
          700: '#1B5B47',
          600: '#23785E',
          500: '#16A36A',
          400: '#34D399',
          300: '#6EE7B7',
          200: '#A7F3D0',
          100: '#DDF4E7',
          50: '#F0FBF5',
        },
        surface: {
          light: '#FFFFFF',
          'light-subtle': '#F4F7F5',
          'light-border': '#E1ECE6',
          dark: '#0E1312',
          'dark-card': '#161B19',
          'dark-subtle': '#1D2421',
          'dark-border': '#222A26',
        },
        aqi: {
          good: '#8AE18D',
          moderate: '#EAB308',
          poor: '#F97316',
          unhealthy: '#EF4444',
          severe: '#881337',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(0, 0, 0, 0.2)',
        'card': '0 4px 12px 0 rgba(0, 0, 0, 0.25)',
        'elevated': '0 12px 28px -4px rgba(0, 0, 0, 0.35)',
      },
    },
  },
  plugins: [],
}
