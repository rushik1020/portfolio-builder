import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        background: '#020617',
        foreground: '#f8fafc',
        primary: '#8b5cf6',
        secondary: '#22d3ee'
      },
      boxShadow: {
        glow: '0 0 40px rgba(139, 92, 246, 0.35)'
      }
    }
  },
  plugins: []
};

export default config;