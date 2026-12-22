/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Newsreader"', 'Georgia', 'serif'],
        sans: ['"Manrope"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      colors: {
        page: 'var(--bg-page)',
        surface: 'var(--bg-surface)',
        elevated: 'var(--bg-elevated)',
        mutedbg: 'var(--bg-muted)',
        primary: 'var(--text-primary)',
        secondary: 'var(--text-secondary)',
        muted: 'var(--text-muted)',
        faint: 'var(--text-faint)',
        gold: {
          DEFAULT: 'var(--gold)',
          fill: 'var(--gold-fill)',
          deep: 'var(--gold-deep)',
          soft: 'var(--gold-soft)',
          muted: 'var(--gold-muted)',
          border: 'var(--gold-border)',
        },
        accent: {
          gold: '#a68a64',
          success: 'var(--success)',
          info: 'var(--info)',
          metric: 'var(--metric)',
          warning: 'var(--warning)',
        },
      },
      borderColor: {
        subtle: 'var(--border-subtle)',
        elevated: 'var(--border-elevated)',
        strong: 'var(--border-strong)',
      },
      borderRadius: {
        none: '0px',
      },
      boxShadow: {
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        xl: 'var(--shadow-xl)',
        gold: 'var(--shadow-gold)',
        'gold-lg': 'var(--shadow-gold-lg)',
        navy: 'var(--shadow-navy)',
      },
    },
  },
  plugins: [],
};
