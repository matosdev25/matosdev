import { redirect } from "next/navigation";
import { localePath } from "@/i18n/config";
import { resolveRequestLocale } from "./resolve-locale";

export default async function EntryPage() {
  redirect(localePath(await resolveRequestLocale()));
}
