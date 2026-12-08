/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: v('bg'),
        surface: v('surface'),
        ink: v('ink'),
        muted: v('muted'),
        line: v('line'),
        teal: v('teal'),
        cyan: v('cyan'),
        violet: v('violet'),
        ok: v('ok'),
      },
      fontFamily: {
        display: ['"Space Grotesk Variable"', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'monospace'],
      },
      maxWidth: { content: '1100px' },
      borderRadius: { card: '16px' },
      backgroundImage: {
        accent: 'linear-gradient(90deg, #14B8A6 0%, #22D3EE 50%, #8B5CF6 100%)',
      },
    },
  },
  plugins: [],
}
