import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        coffee: "#4B2222",
        cocoa: "#6F272A",
        amber: "#F79633",
        paper: "#FAF9F6",
      },
      fontFamily: { sans: ["Instrument Sans", "Arial", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
