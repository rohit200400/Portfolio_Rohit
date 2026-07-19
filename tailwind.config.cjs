/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f2f7ff",
          100: "#e5efff",
          200: "#bfd8ff",
          300: "#94bcff",
          400: "#6194ff",
          500: "#426df5",
          600: "#2e50d9",
          700: "#243fb0",
          800: "#21388b",
          900: "#1f3370"
        },
        accent: {
          500: "#8b5cf6",
          600: "#7c3aed"
        }
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(66,109,245,0.25), 0 8px 30px rgba(66,109,245,0.2)"
      },
      backgroundImage: {
        mesh:
          "radial-gradient(circle at 20% 20%, rgba(66,109,245,0.25), transparent 45%), radial-gradient(circle at 80% 0%, rgba(139,92,246,0.2), transparent 40%), radial-gradient(circle at 80% 80%, rgba(59,130,246,0.15), transparent 40%)"
      }
    }
  },
  plugins: []
};
