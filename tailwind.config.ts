import type { Config } from "tailwindcss";
import tailwindRtl from "tailwindcss-rtl";

export default {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        azadi: {
          primary: "#0E5E44",
          accent: "#C9A227",
          sand: "#F5EEE6",
        },
      },
    },
  },
  plugins: [tailwindRtl],
} satisfies Config;


