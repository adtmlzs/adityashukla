/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Blueprint paper, not pure black — geometry in cyan, live signals in amber
        void: '#070B12',
        carbon: '#0B1220',
        panel: '#0D1626',
        line: '#1B2A3F',
        steel: '#8DA1B6',
        chalk: '#E9EFF6',
        trace: '#57B8FF',
        signal: '#FFAB2E',
      },
      fontFamily: {
        display: ['Rajdhani', 'sans-serif'],
        body: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
