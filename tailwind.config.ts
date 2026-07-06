import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#050816",
        violetGlow: "#8b5cf6",
        blueGlow: "#38bdf8",
        mintGlow: "#34d399",
      },
      boxShadow: {
        glow: "0 0 44px rgba(139, 92, 246, 0.34)",
        blue: "0 0 38px rgba(56, 189, 248, 0.24)",
      },
      backgroundImage: {
        "radial-grid":
          "radial-gradient(circle at top left, rgba(139, 92, 246, 0.28), transparent 30%), radial-gradient(circle at 85% 15%, rgba(56, 189, 248, 0.18), transparent 28%), linear-gradient(135deg, #050816 0%, #090b1f 48%, #07111f 100%)",
      },
      animation: {
        "float-slow": "float 7s ease-in-out infinite",
        "pulse-glow": "pulseGlow 4s ease-in-out infinite",
        "slide-up": "slideUp 0.8s ease both",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "0.95", transform: "scale(1.04)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
