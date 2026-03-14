/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        orbitron: ['Orbitron', 'monospace'],
        rajdhani: ['Rajdhani', 'sans-serif'],
        mono: ['Share Tech Mono', 'monospace'],
      },
      colors: {
        cyan: '#00f5ff',
        neon: '#00ff88',
        purple: '#bf00ff',
        orange: '#ff6b00',
        dark: '#020810',
      },
    },
  },
  plugins: [],
}
