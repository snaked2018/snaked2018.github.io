/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)'],
        'sf-pro': ['var(--font-sf-pro-display)'],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      backgroundImage: {
        'nav-gradient': 'linear-gradient(to right, #000000, #1F1F1F, #000000)',
      },
      animation: {
        'spin-slow': 'spin 4s linear infinite',
      },
      textShadow: {
        DEFAULT: '0 2px 4px rgba(0,0,0,0.5)',
        sm: '0 1px 2px rgba(0,0,0,0.5)',
        lg: '0 4px 8px rgba(0,0,0,0.5)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    function ({ addUtilities }) {
      const newUtilities = {
        '.text-shadow': {
          textShadow: '0 2px 4px rgba(0,0,0,0.5)',
        },
        '.text-shadow-sm': {
          textShadow: '0 1px 2px rgba(0,0,0,0.5)',
        },
        '.text-shadow-lg': {
          textShadow: '0 4px 8px rgba(0,0,0,0.5)',
        },
        '.text-shadow-none': {
          textShadow: 'none',
        },
      };
      addUtilities(newUtilities);
    },
  ],
};
