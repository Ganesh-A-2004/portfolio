/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: '#0a0a0a',
        surface: '#111111',
        accent: '#4f8cff',
        accentSoft: '#8bb4ff',
      },
      boxShadow: {
        glow: '0 0 24px rgba(79, 140, 255, 0.25)',
        soft: '0 10px 30px rgba(0, 0, 0, 0.35)'
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui'],
        body: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui']
      },
      backgroundImage: {
        'radial-fade': 'radial-gradient(circle at top, rgba(79,140,255,0.25), transparent 55%)',
      }
    },
  },
  plugins: [],
};
