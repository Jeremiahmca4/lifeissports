import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ThemeStyle } from "@lis/ui";
import { buildBaseMetadata } from "@lis/seo";
import { golfBrand, NAV_LINKS } from "@/lib/brand.config";
import { AppProviders } from "./providers";
import "./globals.css";

export const metadata: Metadata = buildBaseMetadata({
  name: golfBrand.name,
  tagline: golfBrand.tagline,
  description:
    "Golf isn't just a game. It's a lifestyle. Shop Life Is Golf apparel and gear, made to order and shipped worldwide.",
  url: `https://${golfBrand.domain}`,
  ogImage: `https://${golfBrand.domain}/og.png`,
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <ThemeStyle brand={golfBrand} />
      </head>
      <body>
        <AppProviders brand={golfBrand} navLinks={NAV_LINKS}>
          {children}
        </AppProviders>
      </body>
    </html>
  );
}
