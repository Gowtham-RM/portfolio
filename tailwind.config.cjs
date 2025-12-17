module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        neon: {
          50: '#e6fff9',
          100: '#ccfff3',
          500: '#00f0d6',
          700: '#00c8b0'
        },
        'bg-dark': '#071018',
        'card-dark': 'rgba(255,255,255,0.04)'
      },
      boxShadow: {
        'neon-md': '0 10px 30px -10px rgba(0,240,214,0.12)',
        'neon-glow': '0 0 18px rgba(0,240,214,0.12)'
      }
    }
  },
  plugins: []
}
