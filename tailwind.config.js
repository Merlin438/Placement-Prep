/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0a",
        surface: "#121212",
        primary: "#8b5cf6", // Neon Purple
        secondary: "#ec4899", // Neon Pink
        accent: "#06b6d4", // Cyan
        success: "#10b981", // Emerald
        warning: "#f59e0b", // Amber
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'neon-primary': '0 0 5px #8b5cf6, 0 0 20px rgba(139, 92, 246, 0.3)',
        'neon-secondary': '0 0 5px #ec4899, 0 0 20px rgba(236, 72, 153, 0.3)',
      }
    },
  },
  plugins: [],
}
