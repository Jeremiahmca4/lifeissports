# Life Is Sports

Monorepo for the Life Is Sports family of brands. This is the platform Life Is Golf launches on
first, and the one Life Is Hockey will eventually migrate onto once it's proven out.

> "It's not just a game. It's a lifestyle."

## Structure

This is a pnpm + Turborepo monorepo. Two kinds of workspace projects live here:

```
apps/
  sports-main/     Life Is Sports parent site — brand intro + directory of every sport brand
  golf/            Life Is Golf storefront — the first brand built on the new stack

packages/
  ui/              Shared, themeable React components (Header, Footer, ProductCard,
                    CartDrawer, AddToCartButton, Button, ...). Every brand app renders the
                    SAME components — only the BrandConfig (colors/fonts/logo) differs.
  commerce/        Brand-agnostic domain types (Product, CartItem, Order, Money) + the
                    cart store (Zustand, persisted to localStorage per-brand).
  printful/        Server-only Printful API client + a mapper that translates Printful's
                    "sync product" shape into our own Product type. Printful is fulfillment
                    infrastructure ONLY — nothing here is customer-facing.
  stripe/          Server-only Stripe client, checkout session creation from cart contents,
                    and webhook verification.
  seo/             Shared Next.js metadata builders, JSON-LD helpers, sitemap builder.
  config/          Shared tsconfig base, Tailwind preset (maps to brand CSS variables),
                    ESLint preset.
```

### Why this shape

The whole point is that launching Life Is Football, Life Is Baseball, Life Is Basketball, etc.
later should mean **copying `apps/golf` to `apps/football` and swapping a brand config** — not
building another ecommerce company from scratch. Every brand app is a thin shell that:

1. Defines a `brand.config.ts` (colors, fonts, logo, tagline, domain) — a `BrandConfig` from
   `@lis/ui`.
2. Wires up its own Printful store credentials and Stripe keys via brand-prefixed env vars
   (e.g. `GOLF_PRINTFUL_API_KEY`, `GOLF_STRIPE_SECRET_KEY`).
3. Renders the shared `@lis/ui` components, which pick up that brand's look via CSS variables
   set by `<ThemeStyle brand={...} />` in the root layout.

Nothing about checkout, cart behavior, product data shape, or SEO plumbing gets rebuilt per
brand — only the visual identity and the storefront's editorial content changes.

## How checkout actually works

1. Customer adds items to cart (`@lis/commerce` cart store, held client-side + persisted to
   localStorage under a brand-specific key so brands never share a cart).
2. Customer clicks Checkout → `POST /api/checkout` (in the brand app) re-prices the cart
   server-side from the brand's live Printful catalog (never trusts client-sent prices) and
   creates a Stripe Checkout Session (`@lis/stripe`).
3. Customer pays on Stripe's hosted Checkout page. **This is the one moment Stripe's own UI is
   shown** — it's PCI scope you don't want to own, and it's normal for a custom storefront to
   hand off to Stripe here. Everything before and after it (browsing, cart, order confirmation)
   is fully ours.
4. Stripe webhook (`/api/webhooks/stripe`, `checkout.session.completed`) fires → the app places
   the matching order with Printful (`@lis/printful`) for manufacturing + fulfillment.
5. Printful webhook (`/api/webhooks/printful`) reports shipping status back — currently just
   logged; wire this up to a real orders table + customer notification email when there's a
   database.

## Getting started

```bash
pnpm install
cp apps/golf/.env.example apps/golf/.env.local        # fill in Printful + Stripe keys
cp apps/sports-main/.env.example apps/sports-main/.env.local
pnpm dev:golf      # http://localhost:3001
pnpm dev:sports    # http://localhost:3000
```

Golf's product pages will render an empty "no products yet" state until
`GOLF_PRINTFUL_API_KEY` is set to a real Printful private token for the Life Is Golf store.

## Adding a new brand (e.g. Life Is Football)

1. `cp -r apps/golf apps/football`
2. In `apps/football/package.json`, rename to `"football"`, change the dev port
   (`next dev -p 3002`).
3. Rewrite `apps/football/lib/brand.config.ts` with Football's real colors/fonts/logo/domain.
4. Set up a Printful store for Life Is Football, get its API key, add
   `FOOTBALL_PRINTFUL_API_KEY` / `FOOTBALL_PRINTFUL_STORE_ID` to `.env.local`, and use
   `getPrintfulClientForBrand("FOOTBALL")` in `lib/printful.ts`.
5. Set up Stripe keys the same way (`FOOTBALL_STRIPE_SECRET_KEY`, etc.), pass
   `brandEnvPrefix: "FOOTBALL"` to `createCheckoutSession`.
6. Update `apps/sports-main/lib/brands-roster.ts` to point at the new brand's real domain and
   flip its status from `planned` to `building`/`live`.
7. Deploy as its own Vercel project pointed at `apps/football`, with `football.com` (or
   whatever domain) attached.

That's the entire playbook — no changes needed in `packages/*`.

## Deploying

Each app in `apps/*` deploys as its **own Vercel project**, and each project's `apps/<app>/vercel.json`
already pins the correct install/build/output commands for that app (they run `pnpm install` and
`turbo run build --filter=<app>` from the repo root, then output to `apps/<app>/.next` — matching
exactly what Vercel expects for this Turborepo setup). That means, per project, there is exactly
**one setting you have to make by hand in the Vercel dashboard** — everything else is baked into
the repo:

1. New Vercel project → import this GitHub repo.
2. Settings → General → **Root Directory** → set to `apps/golf` (for the Life Is Golf project) or
   `apps/sports-main` (for the Life Is Sports parent site project). This field can't live in a
   config file — it's literally "which folder is this Vercel project for," and Vercel needs a
   separate project per app either way, so it's unavoidable.
3. In that same Root Directory settings panel, make sure **Include files outside the Root
   Directory** is enabled (Vercel usually turns this on automatically once it detects the
   monorepo, but double check) — it needs to see `pnpm-workspace.yaml` and `packages/*` at the
   true repo root to resolve the shared `@lis/*` packages.
4. Build & Development Settings — leave Install Command / Build Command / Output Directory on
   **Framework Default** (Override switched OFF). `apps/<app>/vercel.json` supplies the right
   values automatically; a manual override here takes priority over the file and is the most
   common way this gets broken.
5. Add the app's env vars (from its `.env.example`) in Settings → Environment Variables.
6. Redeploy.

Repeat for the second app as its own separate project. That gives you `lifeisgolf.com` → the
`golf` Vercel project, `lifeissports.com` → the `sports-main` Vercel project, both built from this
one GitHub repo.

## Pushing this to GitHub

This workspace was scaffolded locally and hasn't been pushed anywhere yet. From inside this
folder:

```bash
git init
git add .
git commit -m "Scaffold Life Is Sports monorepo"
gh repo create life-is-sports --private --source=. --remote=origin
git push -u origin main
```

(Or create the empty repo on github.com first, then `git remote add origin <url>` and push.)

Then in Vercel: "Add New Project" → import the repo → set Root Directory to `apps/golf` for the
Life Is Golf project, repeat with `apps/sports-main` for the parent site. Add each app's env vars
(from its `.env.example`) in the Vercel project settings.

## What's real vs. placeholder right now

- **Real and working**: monorepo architecture, shared component system, cart, Printful client +
  product mapping, Stripe Checkout session creation, webhook skeletons, SEO/metadata/sitemap
  plumbing. `pnpm turbo run build` passes for both apps.
- **Placeholder, by design**: Life Is Sports and Life Is Golf brand identity (colors/fonts/logo
  in each `brand.config.ts` — this project intentionally started as a "blank slate" on branding),
  the Life Is Hockey link in `brands-roster.ts` (points at a placeholder domain until the real
  one is confirmed), and the product detail page's variant picker (currently just renders the
  first variant — add a size/color selector once there's real product data to test against).
- **Not started**: actually migrating Life Is Hockey off Fourthwall. Per the project plan, Life
  Is Hockey stays on Fourthwall, untouched, until this platform is proven out on Life Is Golf
  first.
