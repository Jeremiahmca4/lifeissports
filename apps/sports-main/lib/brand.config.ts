import type { BrandConfig } from "@lis/ui";

/**
 * PLACEHOLDER BRAND IDENTITY for the Life Is Sports parent site — no
 * colors/logo/type locked yet. Swap these once the parent brand identity is
 * designed; every shared component picks it up automatically.
 */
export const sportsBrand: BrandConfig = {
  id: "life-is-sports",
  name: "Life Is Sports",
  tagline: "It's not just a game. It's a lifestyle.",
  domain: "lifeissports.com",
  colors: {
    primary: "#111318",
    primaryForeground: "#FFFFFF",
    secondary: "#F4F4F2",
    secondaryForeground: "#111318",
    accent: "#E8482C",
    background: "#FFFFFF",
    foreground: "#111318",
    muted: "#F4F4F2",
    mutedForeground: "#63666E",
    border: "#E5E5E2",
  },
  fonts: {
    display: '"Helvetica Neue", Arial, sans-serif',
    body: '"Helvetica Neue", Arial, sans-serif',
  },
  radius: "0.375rem",
  logo: {
    src: "/logo.svg",
    alt: "Life Is Sports",
  },
  social: {
    instagram: "https://instagram.com/lifeissports",
  },
};
