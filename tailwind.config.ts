import type { Config } from 'tailwindcss'
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { obsidian: '#080F1C', midnight: '#14243A', ink: '#050505', platinum: '#C1CBD8', titanium: '#8996A8', teal: '#087E7D', ember: '#F05232', line: 'rgba(255,255,255,0.09)' },
    fontFamily: { serif: ['"Cormorant Garamond"', 'Georgia', 'serif'], sans: ['Inter', 'system-ui', 'sans-serif'] },
    letterSpacing: { wider2: '0.28em' },
  } },
} satisfies Config
