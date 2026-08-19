export type RosterBrand = {
  name: string;
  tagline: string;
  /**
   * Live brand sites are external links (own domain); brands still in
   * development link to an internal "coming soon" state instead.
   */
  href: string;
  status: "live" | "building" | "planned";
  accent: string;
};

/**
 * TODO: replace the Life Is Hockey href with its real production domain once
 * decided (currently on Fourthwall — see project notes on the Fourthwall ->
 * owned-storefront migration).
 */
export const BRAND_ROSTER: RosterBrand[] = [
  {
    name: "Life Is Hockey",
    tagline: "Hockey isn't just a game. It's a lifestyle.",
    href: "https://lifeishockey.com",
    status: "live",
    accent: "#1D4ED8",
  },
  {
    name: "Life Is Golf",
    tagline: "Golf isn't just a game. It's a lifestyle.",
    href: "https://lifeisgolf.com",
    status: "building",
    accent: "#1F3A2E",
  },
  {
    name: "Life Is Football",
    tagline: "Football isn't just a game. It's a lifestyle.",
    href: "#",
    status: "planned",
    accent: "#7C2D12",
  },
  {
    name: "Life Is Baseball",
    tagline: "Baseball isn't just a game. It's a lifestyle.",
    href: "#",
    status: "planned",
    accent: "#991B1B",
  },
  {
    name: "Life Is Basketball",
    tagline: "Basketball isn't just a game. It's a lifestyle.",
    href: "#",
    status: "planned",
    accent: "#C2410C",
  },
];
