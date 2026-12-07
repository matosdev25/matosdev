import { cookies, headers } from "next/headers";
import { isLocale, localeCookie, preferredLocale, type Locale } from "@/i18n/config";

// Explicit cookie preference first, then the browser language.
export async function resolveRequestLocale(): Promise<Locale> {
  const [cookieStore, requestHeaders] = await Promise.all([cookies(), headers()]);
  const saved = cookieStore.get(localeCookie)?.value;
  return isLocale(saved) ? saved : preferredLocale(requestHeaders.get("accept-language"));
}
