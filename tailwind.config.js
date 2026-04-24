/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      colors: {
        brand: {
          primary: '#077CB6',
          bolder: '#177EC2',
          dark: '#076BAD',
          light: '#EAF6FE',
        },
        neutral: {
          title: '#072336',
          primary: '#2E4D61',
          secondary: '#5E7482',
          body: '#505658',
          black: '#3B4145',
        },
        border: {
          primary: '#DCE1E4',
          tertiary: '#F4F5F6',
        },
        bg: {
          primary: '#FCFCFC',
          secondary: '#F4F5F6',
        },
      },
    },
  },
  plugins: [],
}
