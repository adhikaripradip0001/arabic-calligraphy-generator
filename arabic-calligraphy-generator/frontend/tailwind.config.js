/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        gold: {
          100: "#fef3c9",
          300: "#f3d27f",
          500: "#d9ae4c",
          700: "#9d7420",
        },
        noir: {
          900: "#050505",
          800: "#101010",
          700: "#191919",
        },
      },
      fontFamily: {
        display: ['"Cinzel"', "serif"],
        sans: ['"Lato"', "sans-serif"],
        arabic: ['"Amiri"', '"Scheherazade New"', '"Noto Naskh Arabic"', "Arial", "serif"],
      },
      boxShadow: {
        gold: "0 0 30px rgba(217, 174, 76, 0.35)",
      },
      backgroundImage: {
        aura:
          "radial-gradient(circle at 15% 20%, rgba(217,174,76,0.12) 0%, rgba(0,0,0,0) 40%), radial-gradient(circle at 80% 10%, rgba(217,174,76,0.08) 0%, rgba(0,0,0,0) 35%), linear-gradient(160deg, #050505 0%, #0f0b05 45%, #050505 100%)",
      },
    },
  },
  plugins: [],
};
