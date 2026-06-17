/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Core dark surfaces
        midnight: '#070B14',      // page background
        surface: '#0C1322',       // card / section background
        'surface-2': '#101A30',   // slightly raised surface
        line: '#1C2A45',          // hairline borders
        // Brand accents
        cyan: {
          glow: '#22D3EE',
          deep: '#0891B2',
        },
        dragon: {
          DEFAULT: '#C8102E', // Welsh flag red, used sparingly
          muted: '#7A1A2B',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'grid-fade': 'radial-gradient(circle at 50% 0%, rgba(34,211,238,0.12), transparent 60%)',
      },
      boxShadow: {
        glow: '0 0 40px -5px rgba(34, 211, 238, 0.35)',
        'glow-lg': '0 0 80px -10px rgba(34, 211, 238, 0.45)',
        'glow-red': '0 0 40px -8px rgba(200, 16, 46, 0.35)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
        'fade-up': 'fadeUp 0.7s ease-out forwards',
        drift: 'drift 18s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        drift: {
          '0%': { transform: 'translateX(0) translateY(0)' },
          '50%': { transform: 'translateX(-15px) translateY(10px)' },
          '100%': { transform: 'translateX(0) translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
