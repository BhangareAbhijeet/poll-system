module.exports = {
  content: [
    './public/index.html',
    './src/**/*.{js,jsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0efff',
          100: '#e5e2ff',
          200: '#cfcaff',
          300: '#b3aaff',
          400: '#9182f2',
          500: '#7563e6',
          600: '#5d4bd8',
          700: '#4b3ac7',
          800: '#3e32a0',
          900: '#352d7d'
        },
        ink: '#252a47'
      },
      boxShadow: {
        card: '0 12px 34px rgba(34, 43, 74, 0.06)'
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif']
      }
    }
  },
  plugins: []
};
