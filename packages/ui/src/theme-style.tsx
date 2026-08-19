import { brandConfigToCssVariables, type BrandConfig } from "./brand";

/**
 * Server component — put this once near the top of the app's root layout
 * (inside <head> or immediately inside <body>) to theme every shared
 * packages/ui component for that brand. No client JS required.
 */
export function ThemeStyle({ brand }: { brand: BrandConfig }) {
  return <style id="lis-theme" dangerouslySetInnerHTML={{ __html: brandConfigToCssVariables(brand) }} />;
}
