import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ThemeStyle, Container, Footer } from "@lis/ui";
import { buildBaseMetadata } from "@lis/seo";
import { sportsBrand } from "@/lib/brand.config";
import "./globals.css";

export const metadata: Metadata = buildBaseMetadata({
  name: sportsBrand.name,
  tagline: sportsBrand.tagline,
  description:
    "Life Is Sports is home to a family of sport-specific lifestyle brands — Life Is Hockey, Life Is Golf, and more — for people who don't just play, they live it.",
  url: `https://${sportsBrand.domain}`,
  ogImage: `https://${sportsBrand.domain}/og.png`,
});

const NAV_LINKS = [{ label: "Our Brands", href: "/#brands" }];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <ThemeStyle brand={sportsBrand} />
      </head>
      <body>
        <header className="sticky top-0 z-40 w-full border-b border-brand-border bg-brand-background/95 backdrop-blur">
          <Container className="flex h-16 items-center justify-between">
            <Link href="/" className="font-display text-lg uppercase tracking-widest text-brand-foreground">
              {sportsBrand.name}
            </Link>
            <nav className="flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-body text-sm font-medium text-brand-foreground/80 hover:text-brand-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </Container>
        </header>

        {children}

        <Footer
          brandName={sportsBrand.name}
          tagline={sportsBrand.tagline}
          navLinks={NAV_LINKS}
          social={sportsBrand.social}
          LinkComponent={Link}
        />
      </body>
    </html>
  );
}
