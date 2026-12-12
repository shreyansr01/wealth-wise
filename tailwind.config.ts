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
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      boxShadow: {
        "2xs": "0 1px 2px 0 rgba(28, 25, 23, 0.03)",
        xs: "0 1px 3px 0 rgba(28, 25, 23, 0.05), 0 1px 2px -1px rgba(28, 25, 23, 0.04)",
      },
      backdropBlur: {
        xs: "4px",
      },
      scale: {
        98: "0.98",
      },
      fontFamily: {
        sans: ['var(--font-plus-jakarta-sans)', 'var(--font-noto-bengali)', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['var(--font-newsreader)', 'Georgia', 'serif'],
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