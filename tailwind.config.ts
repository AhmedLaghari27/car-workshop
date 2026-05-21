import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Bebas Neue', 'sans-serif'],
      },
      colors: {
        brand: {
          orange: '#e8471a',
          dark: '#0a0a0a',
          gray: '#0d0d0d',
        },
      },
    },
  },
  plugins: [],
}

export default config