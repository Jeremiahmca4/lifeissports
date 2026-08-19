import type { BrandConfig } from "@lis/ui";

/**
 * PLACEHOLDER BRAND IDENTITY — Life Is Golf has no locked colors/logo/type
 * yet (per project scope: "blank slate"). Everything below is a reasonable
 * starting point (fairway green + cream, editorial serif display face) that
 * lets the storefront render end-to-end. Swap these values — and drop a real
 * logo into /public — once the brand identity is designed. Nothing else in
 * the app needs to change; every shared component reads from this file.
 */
export const golfBrand: BrandConfig = {
  id: "life-is-golf",
  name: "Life Is Golf",
  tagline: "Golf isn't just a game. It's a lifestyle.",
  domain: "lifeisgolf.com",
  colors: {
    primary: "#1F3A2E",
    primaryForeground: "#F7F3EA",
    secondary: "#F7F3EA",
    secondaryForeground: "#1F3A2E",
    accent: "#C9A24B",
    background: "#FFFFFF",
    foreground: "#16241C",
    muted: "#F1EFE8",
    mutedForeground: "#6B6558",
    border: "#E4E0D4",
  },
  fonts: {
    display: '"Georgia", "Iowan Old Style", serif',
    body: '"Helvetica Neue", Arial, sans-serif',
  },
  radius: "0.375rem",
  logo: {
    src: "/logo.svg",
    alt: "Life Is Golf",
  },
  social: {
    instagram: "https://instagram.com/lifeisgolf",
  },
};

export const NAV_LINKS = [
  { label: "Shop", href: "/products" },
  { label: "Life Is Sports", href: "https://lifeissports.com" },
];
