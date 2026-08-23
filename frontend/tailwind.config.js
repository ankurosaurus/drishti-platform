/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        command: {
          bg: "#090D16",
          card: "#0F172A",
          surface: "#182238",
          border: "#243252",
          hover: "#1E2A47"
        },
        defense: {
          red: "#C81B1C",
          redDark: "#941213",
          amber: "#F59E0B",
          cyan: "#06B6D4",
          emerald: "#10B981"
        }
      },
      fontFamily: {
        sans: ["'Inter'", "-apple-system", "BlinkMacSystemFont", "'Segoe UI'", "Roboto", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
        sg: ["'Inter'", "sans-serif"],
        jb: ["'JetBrains Mono'", "monospace"]
      }
    },
  },
  plugins: [],
}
