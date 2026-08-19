"use client";

import { clsx } from "clsx";
import { cartItemCount } from "@lis/commerce";
import { useCartStore } from "../cart-context";

export type NavLink = { label: string; href: string };

export function Header({
  brandName,
  logoSrc,
  navLinks,
  LinkComponent = "a",
  className,
}: {
  brandName: string;
  logoSrc?: string;
  navLinks: NavLink[];
  LinkComponent?: any;
  className?: string;
}) {
  const Link = LinkComponent;
  const items = useCartStore((s) => s.items);
  const toggleCart = useCartStore((s) => s.toggle);
  const count = cartItemCount(items);

  return (
    <header
      className={clsx(
        "sticky top-0 z-40 w-full border-b border-brand-border bg-brand-background/95 backdrop-blur",
        className
      )}
    >
      <div className="mx-auto flex h-16 max-w-container items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          {logoSrc ? (
            <img src={logoSrc} alt={brandName} className="h-8 w-auto" />
          ) : (
            <span className="font-display text-lg uppercase tracking-widest text-brand-foreground">
              {brandName}
            </span>
          )}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-sm font-medium text-brand-foreground/80 transition-colors hover:text-brand-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          onClick={toggleCart}
          aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
          className="relative flex h-10 w-10 items-center justify-center rounded-brand text-brand-foreground hover:bg-brand-muted"
        >
          <CartIcon />
          {count > 0 ? (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-accent px-1 text-[11px] font-bold text-brand-primary-foreground">
              {count}
            </span>
          ) : null}
        </button>
      </div>
    </header>
  );
}

function CartIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}
