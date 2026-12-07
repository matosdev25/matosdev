"use client";

import { themeCookie } from "@/lib/theme";

export function ThemeSwitcher({ label }: { label: string }) {
  function toggleTheme() {
    const theme = document.documentElement.dataset.theme === "night" ? "light" : "night";
    document.documentElement.dataset.theme = theme;
    document.cookie = `${themeCookie}=${theme}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
  }
  return (
    <button className="theme-switch" type="button" aria-label={label} title={label} onClick={toggleTheme}>
      <svg className="theme-sun" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></svg>
      <svg className="theme-moon" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z" /></svg>
    </button>
  );
}
