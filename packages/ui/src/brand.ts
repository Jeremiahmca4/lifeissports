/**
 * Every Life Is Sports brand app defines exactly one of these (see
 * apps/golf/brand.config.ts). It's the single source of truth for how that
 * brand looks — packages/ui components render identically everywhere, they
 * just pick up different CSS variables depending on which BrandConfig the
 * app's root layout renders through <ThemeStyle>.
 */
export type BrandConfig = {
  id: string;
  name: string;
  tagline: string;
  domain: string;
  colors: {
    primary: string;
    primaryForeground: string;
    secondary: string;
    secondaryForeground: string;
    accent: string;
    background: string;
    foreground: string;
    muted: string;
    mutedForeground: string;
    border: string;
  };
  fonts: {
    /** Headline/display font stack, e.g. '"Anton", sans-serif'. */
    display: string;
    /** Body copy font stack. */
    body: string;
  };
  /** Base border radius for buttons/cards, e.g. "0.5rem". */
  radius: string;
  logo: {
    /** Path under /public, e.g. "/logo.svg". */
    src: string;
    alt: string;
  };
  social?: {
    instagram?: string;
    tiktok?: string;
    youtube?: string;
    x?: string;
  };
};

/**
 * Renders the BrandConfig as CSS custom properties. Drop the result inside a
 * <style> tag in the app's root layout — see apps/golf/app/layout.tsx.
 */
export function brandConfigToCssVariables(brand: BrandConfig): string {
  const c = brand.colors;
  return `:root {
  --lis-color-primary: ${c.primary};
  --lis-color-primary-foreground: ${c.primaryForeground};
  --lis-color-secondary: ${c.secondary};
  --lis-color-secondary-foreground: ${c.secondaryForeground};
  --lis-color-accent: ${c.accent};
  --lis-color-background: ${c.background};
  --lis-color-foreground: ${c.foreground};
  --lis-color-muted: ${c.muted};
  --lis-color-muted-foreground: ${c.mutedForeground};
  --lis-color-border: ${c.border};
  --lis-font-display: ${brand.fonts.display};
  --lis-font-body: ${brand.fonts.body};
  --lis-radius: ${brand.radius};
}`;
}
