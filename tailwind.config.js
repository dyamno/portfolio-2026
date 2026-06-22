/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0a0a0a',
        paper: '#f5f5f3',
        grey: '#e0e0dc',
        mid: '#999990',
        accent: '#ff3c00'
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace']
      },
      letterSpacing: {
        tightest2: '-0.125em'
      }
    }
  },
  plugins: []
};
