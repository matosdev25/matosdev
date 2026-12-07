import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale } from "@/i18n/config";

// Supply only validated route metadata. Locale redirects remain in (entry)/page.
export function middleware(request: NextRequest) {
  const segment = request.nextUrl.pathname.split("/")[1];
  const headers = new Headers(request.headers);
  headers.set("x-matosdev-locale", isLocale(segment) ? segment : defaultLocale);
  return NextResponse.next({ request: { headers } });
}

export const config = { runtime: "nodejs", matcher: ["/((?!api|_next|.*\\..*).*)"] };
