/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'abc-bg': 'var(--abc-bg)',
        'abc-fg': 'var(--abc-fg)',
        'abc-green': 'var(--abc-green)',
        'abc-green-dark': 'var(--abc-green-dark)',
        'abc-muted': 'var(--abc-muted)',
        'abc-border': 'var(--abc-border)',
      },
      fontFamily: {
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
}

