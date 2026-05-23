import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0A0C10',
        bg2: '#0F1219',
        bg3: '#161B26',
        surface: '#1C2333',
        surface2: '#232B3E',
        ink: '#F0F4FF',
        ink2: '#8892AA',
        ink3: '#5A6478',
        accent: '#5B7FFF',
        accent2: '#FF5F7E',
        accent3: '#00D4AA',
        gold: '#F5A623',
      },
      fontFamily: {
        display: ['var(--font-syne)', 'sans-serif'],
        body: ['var(--font-dm-sans)', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      borderRadius: {
        'r': '14px',
        'r-sm': '8px',
      },
      animation: {
        'marquee': 'marquee 25s linear infinite',
        'pulse-glow': 'pulseGlow 8s ease-in-out infinite',
        'pulse-glow-delayed': 'pulseGlow 10s ease-in-out infinite 2s',
        'grid-pan': 'gridPan 30s linear infinite',
        'blink': 'blink 2s ease-in-out infinite',
        'bar-fill': 'barFill 1.2s 0.5s ease both',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseGlow: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.8' },
          '50%': { transform: 'scale(1.15)', opacity: '1' },
        },
        gridPan: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '60px 60px' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.2' },
        },
        barFill: {
          from: { transform: 'scaleX(0)' },
          to: { transform: 'scaleX(1)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
