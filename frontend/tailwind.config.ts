import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './lib/**/*.{js,ts,jsx,tsx}',
    './hooks/**/*.{js,ts,jsx,tsx}',
    './utils/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        surface: '#080a0e',
        glow: '#f8b067',
        accent: '#33d6ff',
        card: 'rgba(255,255,255,0.06)',
        border: 'rgba(255,255,255,0.08)'
      },
      boxShadow: {
        halo: '0 40px 120px rgba(0,0,0,0.35)',
        glow: '0 0 60px rgba(255, 184, 112, 0.18)'
      },
      backgroundImage: {
        vignette: 'radial-gradient(circle at center, rgba(255,255,255,0.04), transparent 45%)'
      }
    }
  },
  plugins: []
};

export default config;
