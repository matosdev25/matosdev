"use client";

import { usePathname } from "next/navigation";
import { locales, localeCookie, localePath, type Locale } from "@/i18n/config";

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  return (
    <div className="language-switch system-label" role="group" aria-label={label}>
      {locales.map((nextLocale, index) => (
        <span key={nextLocale}>
          {index > 0 && <span className="language-divider" aria-hidden="true">/</span>}
          <a href={localePath(nextLocale, pathname)} hrefLang={nextLocale} lang={nextLocale}
            aria-current={locale === nextLocale ? "true" : undefined}
            aria-label={nextLocale === "es" ? "Español" : "English"}
            onClick={(event) => {
              document.cookie = `${localeCookie}=${nextLocale}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
              event.currentTarget.href = localePath(nextLocale, pathname) + location.search + location.hash;
            }}>{nextLocale.toUpperCase()}</a>
        </span>
      ))}
    </div>
  );
}
