import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "dusty-pink": "#DFA6B8",
        blush: "#F6DCE5",
        burgundy: "#642B45",
        midnight: "#21172C",
        "midnight-deep": "#150E1E",
        "midnight-soft": "#2E203E",
        cream: "#FFF7ED",
        "cream-warm": "#F5E9DA",
        lavender: "#C8B8E8",
        gold: "#E8C995",
        "gold-deep": "#C9A163",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "Georgia", "serif"],
        display: ["var(--font-playfair)", "Playfair Display", "Georgia", "serif"],
        hand: ["var(--font-caveat)", "Caveat", "cursive"],
        sans: ["var(--font-dm-sans)", "DM Sans", "system-ui", "sans-serif"],
      },
      boxShadow: {
        polaroid: "0 12px 30px -10px rgba(33, 23, 44, 0.28), 0 4px 10px -4px rgba(100, 43, 69, 0.14)",
        "polaroid-hover": "0 22px 45px -12px rgba(33, 23, 44, 0.36), 0 8px 18px -6px rgba(100, 43, 69, 0.2)",
        paper: "0 18px 40px -15px rgba(33, 23, 44, 0.25), 0 2px 6px rgba(100, 43, 69, 0.08)",
        glow: "0 0 28px rgba(232, 201, 149, 0.45), 0 0 60px rgba(200, 184, 232, 0.22)",
        "glow-pink": "0 0 28px rgba(223, 166, 184, 0.5), 0 0 65px rgba(246, 220, 229, 0.25)",
      },
      animation: {
        "float-slow": "floatSlow 7s ease-in-out infinite",
        "float-medium": "floatMedium 5s ease-in-out infinite",
        "twinkle": "twinkle 3.5s ease-in-out infinite",
        "shimmer": "shimmer 3s linear infinite",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-12px) rotate(1.5deg)" },
        },
        floatMedium: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.35", transform: "scale(0.85)" },
          "50%": { opacity: "1", transform: "scale(1.15)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
