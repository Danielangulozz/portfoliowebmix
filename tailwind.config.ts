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
      keyframes: {
        // Empieza casi invisible (no en 0) para que el navegador cuente el título desde el primer cuadro
        rise: {
          from: { opacity: "0.01", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "none" },
        },
      },
      animation: {
        rise: "rise 0.8s cubic-bezier(0.16, 1, 0.3, 1) both",
      },
    },
  },
  plugins: [],
};
export default config;
