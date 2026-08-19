import type { NavLink } from "./Header";

export type SocialLinks = {
  instagram?: string;
  tiktok?: string;
  youtube?: string;
  x?: string;
};

export function Footer({
  brandName,
  tagline,
  navLinks,
  social,
  LinkComponent = "a",
}: {
  brandName: string;
  tagline: string;
  navLinks: NavLink[];
  social?: SocialLinks;
  LinkComponent?: any;
}) {
  const Link = LinkComponent;
  return (
    <footer className="border-t border-brand-border bg-brand-background">
      <div className="mx-auto max-w-container px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-lg uppercase tracking-widest text-brand-foreground">
              {brandName}
            </p>
            <p className="mt-2 max-w-sm font-body text-sm text-brand-muted-foreground">{tagline}</p>
          </div>

          <nav className="flex flex-wrap gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-body text-sm text-brand-muted-foreground hover:text-brand-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {social ? (
            <div className="flex gap-4">
              {social.instagram ? (
                <a href={social.instagram} className="text-sm text-brand-muted-foreground hover:text-brand-foreground">
                  Instagram
                </a>
              ) : null}
              {social.tiktok ? (
                <a href={social.tiktok} className="text-sm text-brand-muted-foreground hover:text-brand-foreground">
                  TikTok
                </a>
              ) : null}
              {social.youtube ? (
                <a href={social.youtube} className="text-sm text-brand-muted-foreground hover:text-brand-foreground">
                  YouTube
                </a>
              ) : null}
              {social.x ? (
                <a href={social.x} className="text-sm text-brand-muted-foreground hover:text-brand-foreground">
                  X
                </a>
              ) : null}
            </div>
          ) : null}
        </div>

        <p className="mt-10 font-body text-xs text-brand-muted-foreground">
          © {new Date().getFullYear()} {brandName}. Part of the Life Is Sports family of brands.
        </p>
      </div>
    </footer>
  );
}
