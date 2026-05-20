/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        main: ["Poppins", "sans-serif"],
      },
      colors: {
        primary:       "#2096F3",
        bgMain:        "#16163f",
        bgSoft:        "#1a1a4a",
        card:          "#1e1e4a",
        textPrimary:   "#ffffff",
        textSecondary: "rgba(255,255,255,0.6)",
      },
      animation: {
        fadeUp:      "fadeUp 0.8s ease both",
        fadeUpDelay: "fadeUp 0.9s 0.2s ease both",
        scrollPulse: "scrollPulse 2s ease infinite",
        scroll:      "scroll 10s linear infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        scrollPulse: {
          "0%, 100%": { opacity: "0.25" },
          "50%":      { opacity: "0.7" },
        },
        scroll: {
          "0%":   { transform: "translateY(0)" },
          "100%": { transform: "translateY(-50%)" },
        },
      },
    },
  },
  plugins: [],
};