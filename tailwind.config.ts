import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#111111",
          black: "#0A0A0A",
          surface: "#18181A",
          charcoal: "#1F2121",
          white: "#FFFFFF",
          bg: "#F7F7F5",
          sand: "#EFEFEA",
          border: "#E5E5DF",
          muted: "#71717A",
          teal: {
            DEFAULT: "#075C60",
            hover: "#0A757B",
            dark: "#043E41",
            light: "#E6F1F2",
          },
          gold: {
            DEFAULT: "#B89B5E",
            hover: "#C9AC6F",
            light: "#F7F3EB",
          },
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
      },
      letterSpacing: {
        editorial: "0.25em",
        wide: "0.15em",
      },
      maxWidth: {
        container: "1320px",
      },
      boxShadow: {
        subtle: "0 2px 10px rgba(0, 0, 0, 0.03)",
        card: "0 10px 30px -10px rgba(0, 0, 0, 0.06)",
        dropdown: "0 20px 40px -15px rgba(0, 0, 0, 0.1)",
        darkCard: "0 10px 30px -10px rgba(0, 0, 0, 0.4)",
      },
    },
  },
  plugins: [],
};
export default config;
