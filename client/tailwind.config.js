/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        base: {
          950: "#05050a",
          900: "#0a0a14",
          850: "#0d0d1a",
          800: "#12121f",
          700: "#1a1a2c",
          600: "#26263f",
        },
        brand: {
          purple: "#8b5cf6",
          violet: "#a855f7",
          blue: "#3b82f6",
          cyan: "#22d3ee",
        },
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(139, 92, 246, 0.55)",
        "glow-sm": "0 0 20px -6px rgba(139, 92, 246, 0.5)",
        card: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 8px 30px -12px rgba(0,0,0,0.6)",
      },
      backgroundImage: {
        "grid-glow":
          "radial-gradient(circle at 20% 0%, rgba(139,92,246,0.18), transparent 45%), radial-gradient(circle at 85% 15%, rgba(59,130,246,0.14), transparent 40%)",
        "brand-gradient": "linear-gradient(135deg, #8b5cf6 0%, #6366f1 50%, #3b82f6 100%)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "float-delay": "float 7s ease-in-out infinite 1.5s",
        glow: "glow 3s ease-in-out infinite",
        "spin-slow": "spin 14s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        glow: {
          "0%, 100%": { opacity: 0.6 },
          "50%": { opacity: 1 },
        },
      },
    },
  },
  plugins: [],
};
