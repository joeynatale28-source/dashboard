export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)', panel: 'var(--panel)', fill: 'var(--fill)', 'fill-h': 'var(--fill-hover)',
        'fill-p': 'var(--fill-press)', 'fill-s': 'var(--fill-sel)', hair: 'var(--hair)', 'hair-s': 'var(--hair-strong)',
        ink: 'var(--ink)', 'ink-2': 'var(--ink-2)', 'ink-3': 'var(--ink-3)', accent: 'var(--accent)',
      },
      fontFamily: { sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
}
