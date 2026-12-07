const c = (v) => `rgb(var(--${v}) / <alpha-value>)`
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { ink: c('bg'), deep: c('bg2'), fg: c('fg'), mute: c('mute'), card: c('card'), lav: c('lav'),
        violet: '#8B5CF6', neon: '#F59E0B' },
      fontFamily: { display: ['Syne', '"DM Sans"', 'sans-serif'], sans: ['"DM Sans"', 'Inter', '"Segoe UI"', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
}
