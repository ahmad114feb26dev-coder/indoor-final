/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        arenaBlack: "#0D0D0D",
        arenaDarkGrey: "#1A1A1A",
        arenaMediumGrey: "#262626",
        arenaLightGrey: "#F4F4F5",
        neonGreen: "#39FF14",
      },
      fontFamily: {
        display: ["Anton", "Archivo Black", "sans-serif"],
        body: ["Inter", "Manrope", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 16px rgba(57, 255, 20, 0.4)",
        "glow-lg": "0 0 30px rgba(57, 255, 20, 0.6)",
        "glow-card": "0 0 20px rgba(57, 255, 20, 0.3)",
      },
      backgroundImage: {
        "floodlight-radial": "radial-gradient(circle at center, rgba(57, 255, 20, 0.25) 0%, rgba(13, 13, 13, 0) 70%)",
      },
    },
  },
  plugins: [],
};
