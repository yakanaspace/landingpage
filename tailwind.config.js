/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./roadmap.html",
    "./404.html",
    "./shared.js"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        cosmic: {
          950: '#07090f',
          900: '#0b101b',
          850: '#101726',
          800: '#162033',
          700: '#24324d',
        },
        starlight: {
          300: '#f3d58d',
          400: '#d4a853',
        }
      }
    }
  },
  plugins: [],
};
