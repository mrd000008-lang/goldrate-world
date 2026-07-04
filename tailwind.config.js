/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#07080A",
          900: "#0B0D10",
          800: "#111318",
          700: "#151821",
          600: "#1B1F29",
          500: "#242938",
        },
        gold: {
          DEFAULT: "#D4AF37",
          100: "#F7ECC7",
          300: "#E9CB6E",
          400: "#DEBB4C",
          600: "#B8912A",
          700: "#8F701F",
        },
        silver: {
          DEFAULT: "#C9CED8",
          300: "#E4E7ED",
          400: "#B7BCC7",
          600: "#8A8F9C",
        },
        success: "#3ECF8E",
        danger: "#E5484D",
        muted: "#8A8F98",
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        gold: "0 0 50px -12px rgba(212,175,55,0.45)",
        card: "0 10px 30px -12px rgba(0,0,0,0.6)",
      },
      backgroundImage: {
        "radial-fade": "radial-gradient(circle at 50% 0%, rgba(212,175,55,0.12), transparent 60%)",
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        pulseSlow: "pulseSlow 3s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseSlow: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.5 },
        },
      },
    },
  },
  plugins: [],
};
