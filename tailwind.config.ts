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
        background: "#000000", // Color de fondo principal (negro puro)
        surface: "#18181b", // Color de las tarjetas/paneles (un gris muy oscuro, tipo zinc-900)
        "surface-light": "#27272a", // Un gris un poco más claro para hover o detalles (zinc-800)
        primary: "#ffffff", // Color principal para textos (blanco puro para mayor contraste)
        secondary: "#a1a1aa", // Color secundario para textos descriptivos (gris claro, zinc-400, más legible)
        accent: "#ffffff", // Color de acento
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
