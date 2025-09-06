// tailwind.config.ts
import { type Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#3b82f6", // blue-500
          foreground: "#ffffff",
        },
        secondary: {
          DEFAULT: "#64748b", // gray-500
          foreground: "#ffffff",
        },
      },
    },
  },
  plugins: [],
};

export default config;
