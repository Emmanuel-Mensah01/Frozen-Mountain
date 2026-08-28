module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#08090C',
          light: '#15171F',
          muted: '#262A35',
        },
        // Heritage Wine — the primary accent, not the dominant colour
        red: {
          DEFAULT: '#6E1220',
          light: '#95202F',
          dark: '#420A13',
          pale: '#F7E9EA',
          glow: 'rgba(110,18,32,0.26)',
        },
        // Founders Navy
        blue: {
          DEFAULT: '#0A1830',
          light: '#1B2E52',
          dark: '#060E1E',
          pale: '#E7EAF2',
          glow: 'rgba(10,24,48,0.32)',
        },
        // Antique Brass — used sparingly as a metallic accent
        gold: {
          DEFAULT: '#B8923D',
          light: '#E4C878',
          dark: '#83651F',
          pale: '#F8EFD9',
          glow: 'rgba(184,146,61,0.30)',
        },
        // Deep Pine — a third accent so the palette isn't just red/navy/gold
        pine: {
          DEFAULT: '#1F4B3F',
          light: '#2E6B58',
          dark: '#123028',
          pale: '#E7F0EB',
        },
        cream: {
          DEFAULT: '#F8F3E9',
          dark: '#EDE4D1',
          card: '#FFFDF7',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '20px',
        '4xl': '28px',
      },
      boxShadow: {
        gold: '0 8px 32px rgba(184,146,61,0.28)',
        'gold-sm': '0 4px 16px rgba(184,146,61,0.20)',
        crimson: '0 8px 32px rgba(110,18,32,0.28)',
        'crimson-sm': '0 4px 16px rgba(110,18,32,0.18)',
        premium: '0 20px 60px -10px rgba(0,0,0,0.12)',
        'premium-lg': '0 32px 80px -12px rgba(0,0,0,0.18)',
        card: '0 2px 8px rgba(0,0,0,0.06)',
        'card-hover': '0 12px 40px rgba(0,0,0,0.12)',
      },
      transitionDuration: {
        400: '400ms',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideInUp: { '0%': { opacity: '0', transform: 'translateY(40px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        pulseGlow: { '0%,100%': { boxShadow: '0 0 0 0 rgba(110,18,32,0.4)' }, '50%': { boxShadow: '0 0 0 12px rgba(110,18,32,0)' } },
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-in-up': 'slideInUp 0.85s cubic-bezier(0.16,1,0.3,1) forwards',
        'pulse-glow': 'pulseGlow 2.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};