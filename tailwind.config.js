/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    colors: {
      // Obsidian tech palette
      'bg': {
        900: 'rgb(5 5 7 / <alpha-value>)',
        800: 'rgb(11 12 16 / <alpha-value>)',
        700: 'rgb(20 22 28 / <alpha-value>)',
      },
      'ink': {
        0: 'rgb(244 245 247 / <alpha-value>)',
        400: 'rgb(154 160 170 / <alpha-value>)',
        600: 'rgb(91 97 107 / <alpha-value>)',
      },
      'line': 'rgb(34 37 46 / <alpha-value>)',
      'accent': 'rgb(91 140 255 / <alpha-value>)',
      'accent-2': 'rgb(124 245 210 / <alpha-value>)',
      'accent-warm': 'rgb(255 122 69 / <alpha-value>)',
      'transparent': 'transparent',
      'current': 'currentColor',
      'white': '#fff',
      'black': '#000',
    },
    fontFamily: {
      display: ['Clash Display', 'system-ui', 'sans-serif'],
      body: ['Inter', 'system-ui', 'sans-serif'],
      mono: ['JetBrains Mono', 'monospace'],
    },
  },
  plugins: [],
}
