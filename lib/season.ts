export const siteSeasons = ["usual", "christmas"] as const;
export type SiteSeason = (typeof siteSeasons)[number];

// The 2026 Christmas Drop is active by default. Set MATOSDEV_SEASON=usual to restore the regular site.
export const siteSeason: SiteSeason = process.env.MATOSDEV_SEASON === "usual" ? "usual" : "christmas";

export const christmasImages = {
  officialLogo: "/images/christmas/official-logo.webp",
  mascot: "/images/christmas/mascot.webp",
  giftBox: "/images/christmas/gift-box.webp",
  snowDecoration: "/images/christmas/snow-decoration.webp",
  neonMonogram: "/images/christmas/neon-monogram.webp",
} as const;
