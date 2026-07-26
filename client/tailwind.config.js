/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        arenaBlack: "#0A0A0C",
        arenaDarkGrey: "#121316",
        arenaMediumGrey: "#202227",
        arenaLightGrey: "#F4F4F5",
        neonGreen: "#3AE57F",
      },
      fontFamily: {
        display: ["Outfit", "Plus Jakarta Sans", "sans-serif"],
        body: ["Plus Jakarta Sans", "Outfit", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 16px rgba(58, 229, 127, 0.4)",
        "glow-lg": "0 0 30px rgba(58, 229, 127, 0.6)",
        "glow-card": "0 0 20px rgba(58, 229, 127, 0.3)",
      },
      backgroundImage: {
        "floodlight-radial": "radial-gradient(circle at center, rgba(58, 229, 127, 0.22) 0%, rgba(10, 10, 12, 0) 70%)",
      },
    },
  },
  plugins: [],
};
