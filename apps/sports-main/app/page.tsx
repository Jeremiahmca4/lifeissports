import { Container } from "@lis/ui";
import { BRAND_ROSTER } from "@/lib/brands-roster";
import { sportsBrand } from "@/lib/brand.config";

const STATUS_LABEL: Record<string, string> = {
  live: "Shop Now",
  building: "In Development",
  planned: "Coming Later",
};

export default function HomePage() {
  return (
    <main>
      <section className="border-b border-brand-border bg-brand-secondary">
        <Container className="flex flex-col items-start gap-6 py-24 sm:py-32">
          <h1 className="max-w-3xl font-display text-4xl leading-tight text-brand-secondary-foreground sm:text-6xl">
            {sportsBrand.tagline}
          </h1>
          <p className="max-w-2xl font-body text-base text-brand-secondary-foreground/80">
            Some people play a sport. Others live it. Life Is Sports is a family of brands built
            for the second kind of person — apparel and gear designed around the idea that the
            game you love becomes part of who you are.
          </p>
        </Container>
      </section>

      <section id="brands" className="py-20">
        <Container>
          <h2 className="mb-10 font-display text-2xl text-brand-foreground">Our Brands</h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BRAND_ROSTER.map((brand) => (
              <a
                key={brand.name}
                href={brand.href}
                target={brand.status === "live" ? "_blank" : undefined}
                rel={brand.status === "live" ? "noreferrer" : undefined}
                className="group flex flex-col justify-between rounded-brand border border-brand-border p-6 transition-shadow hover:shadow-md"
              >
                <div>
                  <div
                    className="mb-4 h-1.5 w-10 rounded-full"
                    style={{ backgroundColor: brand.accent }}
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-xl text-brand-foreground">{brand.name}</h3>
                  <p className="mt-2 font-body text-sm text-brand-muted-foreground">{brand.tagline}</p>
                </div>
                <span className="mt-6 font-body text-xs font-semibold uppercase tracking-wide text-brand-muted-foreground group-hover:text-brand-foreground">
                  {STATUS_LABEL[brand.status]}
                </span>
              </a>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
