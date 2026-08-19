/**
 * Shared Tailwind preset for every Life Is Sports brand.
 *
 * This preset intentionally does NOT hardcode brand colors/fonts. Instead it maps
 * Tailwind's design tokens to CSS custom properties (--lis-color-*, --lis-font-*)
 * that each brand app defines in its own globals.css from its brand.config.ts.
 *
 * This is what lets packages/ui components (Button, Header, ProductCard, etc.)
 * be shared byte-for-byte across Life Is Hockey, Life Is Golf, Life Is Football,
 * etc. while still rendering each brand's own colors and type.
 */

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "../../packages/ui/src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "var(--lis-color-primary)",
          "primary-foreground": "var(--lis-color-primary-foreground)",
          secondary: "var(--lis-color-secondary)",
          "secondary-foreground": "var(--lis-color-secondary-foreground)",
          accent: "var(--lis-color-accent)",
          background: "var(--lis-color-background)",
          foreground: "var(--lis-color-foreground)",
          muted: "var(--lis-color-muted)",
          "muted-foreground": "var(--lis-color-muted-foreground)",
          border: "var(--lis-color-border)",
        },
      },
      fontFamily: {
        display: ["var(--lis-font-display)"],
        body: ["var(--lis-font-body)"],
      },
      borderRadius: {
        brand: "var(--lis-radius)",
      },
      maxWidth: {
        container: "var(--lis-container-width, 1280px)",
      },
    },
  },
  plugins: [],
};
