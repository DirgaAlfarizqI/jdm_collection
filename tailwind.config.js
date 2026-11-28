/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        racing: ['"Big Shoulders Display"', 'sans-serif'],
        jp: ['"Noto Sans JP"', 'sans-serif'],
        heading: ['"Big Shoulders Display"', 'sans-serif'],
        sans: ['"Barlow"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        blood: {
          bg: '#0A0405',        // 60% Primary Dark Background
          surface: '#120708',   // 30% Secondary Card / Section Surface
          border: '#261012',    // Subtle Crimson-Dark Border
          accent: '#8A0303',    // 10% Core Blood Red Accent
          hover: '#B30B0B',     // Hover state primary
          bright: '#E11D2E',    // Highlight / Active glow
          text: '#F5F0F0',      // Primary Text
          muted: '#B8A9A9',     // Secondary Text
        }
      },
      animation: {
        'marquee': 'marquee 28s linear infinite',
        'marquee-reverse': 'marquee-reverse 28s linear infinite',
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        }
      }
    },
  },
  plugins: [],
}
