import type { Config } from "tailwindcss";

const config = {
  darkMode: ["class"],
  content: [
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        green: {
          DEFAULT: "#22c55e",
          foreground: "#ffffff",
        },
      },
      fontFamily: {
        sans: ['var(--font-plus-jakarta-sans)', 'var(--font-noto-bengali)', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['var(--font-playfair-display)', 'Georgia', 'serif'],
        bengali: ['var(--font-noto-bengali)', 'sans-serif'],
      },
      animation: {
        "accordion-down": "accordion-down 150ms cubic-bezier(0.16, 1, 0.3, 1)",
        "accordion-up": "accordion-up 150ms cubic-bezier(0.16, 1, 0.3, 1)",
        "infinite-scroll": "infinite-scroll 25s linear infinite",
        "pulse-slow": "pulse-slow 12s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        "pulse-slow": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.3" },
        },
        "accordion-down": {
          from: { height: "0", opacity: "0" },
          to: { height: "var(--radix-accordion-content-height)", opacity: "1" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)", opacity: "1" },
          to: { height: "0", opacity: "0" },
        },
        "infinite-scroll": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-100%)" },
        }
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config