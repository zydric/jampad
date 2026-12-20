module.exports = {
  content: [
    './templates/**/*.html',
    './**/templates/**/*.html',
    './**/*.py',
    './static/js/**/*.js',
    './**/static/**/js/**/*.js',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
      },
      colors: {
        studio: {
          canvas: '#0C0D10',
          surface: '#14161A',
          elevated: '#1A1D23',
          well: '#0F1115',
          amber: '#F5A524',
          'amber-hover': '#E59414',
          ink: '#F4F4F6',
          secondary: '#A6AAB4',
          muted: '#7A7F8C',
        },
      },
      borderRadius: {
        'studio-lg': '20px',
        'studio-md': '16px',
        'studio-sm': '10px',
      },
    },
  },
  plugins: [],
};
