import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#FDF9F1",
          50: "#FEFCF8",
          100: "#FBF6EC",
          200: "#F5EDDC",
        },
        ink: {
          DEFAULT: "#241F1A",
          soft: "#3A332B",
          muted: "#8B8275",
          faint: "#A89E8F",
        },
        brand: {
          DEFAULT: "#F0930E",
          50: "#FEF6E9",
          100: "#FDE9C7",
          200: "#FAD08A",
          300: "#F6B44D",
          400: "#F39B22",
          500: "#F0930E",
          600: "#D77A06",
          700: "#B25F08",
          800: "#8F4B0E",
          900: "#763F10",
        },
        line: "#EFE6D6",
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(36,31,26,0.04), 0 8px 24px -12px rgba(36,31,26,0.10)",
        soft: "0 1px 3px rgba(36,31,26,0.05)",
        glow: "0 18px 50px -20px rgba(240,147,14,0.45)",
        float: "0 30px 80px -30px rgba(36,31,26,0.22)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      maxWidth: {
        content: "1120px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) both",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
