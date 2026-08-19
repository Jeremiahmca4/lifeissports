import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";
import { clsx } from "clsx";

const base =
  "inline-flex items-center justify-center gap-2 rounded-brand font-body font-semibold tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent disabled:opacity-50 disabled:pointer-events-none";

const variants = {
  primary: "bg-brand-primary text-brand-primary-foreground hover:opacity-90",
  secondary: "bg-brand-secondary text-brand-secondary-foreground hover:opacity-90",
  outline: "border border-brand-border text-brand-foreground hover:bg-brand-muted",
  ghost: "text-brand-foreground hover:bg-brand-muted",
};

const sizes = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-14 px-8 text-base",
};

type CommonProps = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  children: ReactNode;
  className?: string;
};

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { as?: "button" };
type LinkProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { as: "a" };

export function Button({
  as = "button",
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps | LinkProps) {
  const classes = clsx(base, variants[variant], sizes[size], className);

  if (as === "a") {
    return (
      <a className={classes} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
