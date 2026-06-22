/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#C84B31',
        secondary: '#D4A574',
        accent: {
          DEFAULT: '#8B4513',
          dark: '#6D3510',
        },
        background: '#FFF8F0',
        surface: '#FFFBF5',
        'text-primary': '#2D2416',
        'text-muted': '#6B5D52',
        border: '#E8DCC8',
      },
      fontFamily: {
        heading: ['Playfair Display', 'serif'],
        sans: ['Sarabun', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        'full': '9999px',
      },
      boxShadow: {
        'md': '0 4px 6px -1px rgba(45, 36, 22, 0.1), 0 2px 4px -1px rgba(45, 36, 22, 0.06)',
        'lg': '0 10px 15px -3px rgba(45, 36, 22, 0.1), 0 4px 6px -2px rgba(45, 36, 22, 0.05)',
        'xl': '0 20px 25px -5px rgba(45, 36, 22, 0.1), 0 10px 10px -5px rgba(45, 36, 22, 0.04)',
      },
      lineHeight: {
        'relaxed': '1.7',
      },
    },
  },
  plugins: [],
}
