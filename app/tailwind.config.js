/** Tokens mirror the existing site so the migrated pages look the same. */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { ink: { 950: 'var(--c-bg)', 900: 'var(--c-surface)', 800: 'var(--c-surface2)', 700: 'var(--c-line)' }, fg: 'var(--c-fg)', muted: 'var(--c-muted)', accent: 'var(--c-accent)', 'on-accent': 'var(--c-on-accent)' },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        brand: ['Orbitron', '"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
