import type { Metadata } from "next";
import { siteName, siteUrl } from "@/data/site";
import { defaultLocale, localePath, type Locale } from "./config";

export type MetadataCopy = { title: string; description: string };

export function localizedUrl(locale: Locale, path = "/") {
  return siteUrl + localePath(locale, path);
}

export function languageAlternates(path = "/") {
  return {
    es: localizedUrl("es", path),
    en: localizedUrl("en", path),
    "x-default": localizedUrl(defaultLocale, path),
  };
}

export function localizedMetadata(
  locale: Locale,
  path: string,
  { title, description }: MetadataCopy,
  { christmas = false, index = true } = {},
): Metadata {
  const url = localizedUrl(locale, path);
  const image = christmas
    ? {
        url: "/assets/matosdev/social/christmas-drop-2026.jpg",
        alt: locale === "es" ? "Mascota y monograma oficiales de MatosDev Christmas Drop 2026" : "Official MatosDev Christmas Drop 2026 mascot and monogram",
      }
    : {
        url: "/assets/matosdev/social/matosdev.jpg",
        alt: locale === "es" ? "Logotipo oficial de MatosDev" : "Official MatosDev logo",
      };

  return {
    title,
    description,
    alternates: { canonical: url, languages: index ? languageAlternates(path) : undefined },
    robots: index ? undefined : { index: false, follow: true },
    openGraph: {
      type: "website",
      siteName,
      title,
      description,
      url,
      locale: locale === "es" ? "es_PA" : "en_US",
      alternateLocale: locale === "es" ? "en_US" : "es_PA",
      images: [{ ...image, width: 1200, height: 630, type: "image/jpeg" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
