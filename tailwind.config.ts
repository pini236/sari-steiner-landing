import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F8F6F1',
          dark: '#F0EDE6',
          light: '#FDFCFA',
        },
        charcoal: {
          DEFAULT: '#2D2D2D',
          light: '#4A4A4A',
          muted: '#6B6B6B',
        },
        warm: {
          DEFAULT: '#8B7355',
          light: '#A89070',
        },
        text: {
          primary: '#2D2D2D',
          secondary: '#4A4A4A',
          muted: '#7A7A7A',
          light: '#F8F6F1',
        },
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['var(--font-dm-sans)', 'DM Sans', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        elegant: '0.25em',
        'wide-elegant': '0.12em',
      },
      lineHeight: {
        elegant: '1.2',
        'relaxed-elegant': '1.9',
      },
      transitionDuration: {
        '1200': '1200ms',
        '1500': '1500ms',
        '2000': '2000ms',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'draw': 'drawLine 2.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'breathe': 'breathe 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
