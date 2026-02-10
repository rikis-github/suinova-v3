import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B1F3A",
        steel: "#1E2C3D",
        slate: "#E6ECF2",
        mist: "#F7F9FC",
        gold: "#C9A227",
        graphite: "#2C3A4B",
        ocean: "#0F2D4C"
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"]
      },
      boxShadow: {
        soft: "0 24px 60px -40px rgba(11, 31, 58, 0.6)",
        crisp: "0 10px 30px -16px rgba(11, 31, 58, 0.5)",
        gold: "0 20px 50px -30px rgba(201, 162, 39, 0.7)"
      },
      backgroundImage: {
        "hero": "linear-gradient(120deg, rgba(11, 31, 58, 0.92), rgba(11, 31, 58, 0.4)), url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80')",
        "grid": "radial-gradient(circle at 1px 1px, rgba(11, 31, 58, 0.08) 1px, transparent 0)"
      }
    }
  },
  plugins: []
};

export default config;
