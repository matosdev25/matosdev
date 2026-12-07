import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { languageAlternates, localizedUrl } from "@/i18n/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = languageAlternates();
  return locales.map(locale => ({
    url: localizedUrl(locale),
    alternates: { languages },
  }));
}
