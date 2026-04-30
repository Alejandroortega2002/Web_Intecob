import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0E1016',
          surface: '#161920',
          soft: '#21252F',
          mid: '#2E3341',
        },
        steel: {
          DEFAULT: '#94A3B8',
          soft: '#CBD5E1',
          dim: '#475569',
        },
        // alias so all components using "accent" get slate/steel automatically
        accent: {
          DEFAULT: '#94A3B8',
          soft: '#CBD5E1',
          glow: '#E2E8F0',
        },
        hairline: 'rgba(255,255,255,0.07)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(148,163,184,0.3), 0 18px 50px -15px rgba(148,163,184,0.25)',
        hairline: 'inset 0 0 0 1px rgba(255,255,255,0.08)',
      },
      backgroundImage: {
        'grid-fine':
          'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) forwards',
        'pulse-led': 'pulseLed 2.4s ease-in-out infinite',
        shine: 'shine 2.2s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseLed: {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 0 0 rgba(203,213,225,0.5)' },
          '50%': { opacity: '0.5', boxShadow: '0 0 0 6px rgba(203,213,225,0)' },
        },
        shine: {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(120%)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
