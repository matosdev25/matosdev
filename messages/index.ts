import type { Locale } from "@/i18n/config";
import { en } from "./en";
import { es } from "./es";

export type Messages = typeof en;
const messages: Record<Locale, Messages> = { es, en };
export function getMessages(locale: Locale): Messages { return messages[locale]; }
