import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        papaya: {
          green: '#00ff00',
          'green-hover': '#00dd00',
          yellow: '#FFD93D',
        },
        dark: {
          base: '#0A0A0A',
          surface: '#141414',
          elevated: '#1C1C1C',
          border: '#252525',
          'border-light': '#2F2F2F',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'card': '0 2px 20px -4px rgba(0,0,0,0.3)',
        'card-hover': '0 8px 30px -4px rgba(0,255,0,0.12)',
        'glow': '0 0 20px -4px rgba(0,255,0,0.4)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s cubic-bezier(0.16,1,0.3,1) forwards',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16,1,0.3,1) forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
