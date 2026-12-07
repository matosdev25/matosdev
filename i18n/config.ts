export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const localeCookie = "matosdev-locale";

// The shared root renders before it has localized route params.
export const documentLocaleScript = `(function(){var locale=location.pathname.split('/')[1];if(${JSON.stringify(locales)}.includes(locale))document.documentElement.lang=locale})();`;

export function isLocale(value: unknown): value is Locale {
  return value === "es" || value === "en";
}

export function localePath(locale: Locale, path = "/") {
  const unlocalized = path.replace(/^\/(es|en)(?=\/|$)/, "");
  return `/${locale}${unlocalized === "/" ? "" : unlocalized}`;
}

export function preferredLocale(acceptLanguage: string | null): Locale {
  const languages = (acceptLanguage ?? "").split(",").map((entry) => {
    const [language, weight] = entry.trim().toLowerCase().split(";");
    return { language: language.split("-")[0], quality: weight ? Number(weight.trim().replace(/^q=/, "")) : 1 };
  }).filter(({ quality }) => Number.isFinite(quality) && quality > 0)
    .sort((a, b) => b.quality - a.quality);
  return languages[0]?.language === "es" ? "es" : defaultLocale;
}
