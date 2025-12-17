import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'neo-dark': '#121212',
        'neo-darker': '#0a0a0a',
        'neo-gray': '#181818',
        'neo-light': '#282828',
        'neo-accent': '#1db954',
        'neo-accent-hover': '#1ed760',
      },
    },
  },
  plugins: [],
}
export default config
