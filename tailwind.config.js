/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Oswald', 'sans-serif'],
        mono: ['Plus Jakarta Sans', 'sans-serif'],
      },
      colors: {
        canvas: '#0e0e10',
        surface1: '#16161a',
        surface2: '#1e1e24',
        surface3: '#26262e',
        accent: '#c8f13a',
        'accent-dim': '#a8cc2a',
        'text-primary': '#e8e8e2',
        'text-secondary': '#9090a0',
        'text-muted': '#5a5a6a',
        'border-subtle': 'rgba(255,255,255,0.07)',
      },
      letterSpacing: {
        'hero': '-0.03em',
        'section': '-0.02em',
        'heading': '-0.01em',
        'label': '0.04em',
        'technical': '0.01em',
      },
      spacing: {
        '1': '4px',    /* sds-size-space-100 */
        '2': '8px',    /* sds-size-space-200 */
        '3': '12px',   /* sds-size-space-300 */
        '4': '16px',   /* sds-size-space-400 */
        '6': '24px',   /* sds-size-space-600 */
        '8': '32px',   /* sds-size-space-800 */
        '12': '48px',  /* sds-size-space-1200 */
        '16': '64px',  /* sds-size-space-1600 */
        '24': '96px',  /* sds-size-space-2400 */
      },
    },
  },
  plugins: [],
}
