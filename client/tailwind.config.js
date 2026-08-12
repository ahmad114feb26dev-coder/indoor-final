/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        arenaBlack: "rgb(var(--color-arena-black) / <alpha-value>)",
        arenaDarkGrey: "rgb(var(--color-arena-dark-grey) / <alpha-value>)",
        arenaMediumGrey: "rgb(var(--color-arena-medium-grey) / <alpha-value>)",
        arenaLightGrey: "rgb(var(--color-arena-light-grey) / <alpha-value>)",
        neonGreen: "rgb(var(--color-neon-green) / <alpha-value>)",
      },
      fontFamily: {
        display: ["Outfit", "Plus Jakarta Sans", "sans-serif"],
        body: ["Plus Jakarta Sans", "Outfit", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 16px var(--glow-color)",
        "glow-lg": "0 0 30px var(--glow-color)",
        "glow-card": "0 0 20px var(--glow-color)",
      },
      backgroundImage: {
        "floodlight-radial": "radial-gradient(circle at center, rgba(var(--color-neon-green), 0.22) 0%, rgba(var(--color-arena-black), 0) 70%)",
      },
    },
  },
  plugins: [],
};
