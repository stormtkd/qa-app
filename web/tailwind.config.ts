import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#020617',
          elevated: '#020617',
        },
        primary: {
          DEFAULT: '#22c55e',
          soft: '#16a34a33',
        },
        danger: {
          DEFAULT: '#ef4444',
        },
        warning: {
          DEFAULT: '#f97316',
        },
        text: {
          DEFAULT: '#e5e7eb',
          soft: '#9ca3af',
        },
      },
    },
  },
  plugins: [],
};

export default config;

