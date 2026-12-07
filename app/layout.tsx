import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { defaultLocale, documentLocaleScript } from "@/i18n/config";
import { siteName, siteUrl } from "@/data/site";
import { themeScript } from "@/lib/theme";
import { siteSeason } from "@/lib/season";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteName,
  icons: {
    icon: [
      { url: "/assets/matosdev/logos/matosdev-mdv-favicon-black.png", sizes: "48x48", type: "image/png", media: "(prefers-color-scheme: light)" },
      { url: "/assets/matosdev/logos/matosdev-mdv-favicon-white.png", sizes: "48x48", type: "image/png", media: "(prefers-color-scheme: dark)" },
    ],
    apple: { url: "/assets/matosdev/logos/matosdev-mdv-apple-touch.png", sizes: "180x180" },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={defaultLocale} data-theme="night" data-season={siteSeason} suppressHydrationWarning className={`${sans.variable} ${mono.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: documentLocaleScript + themeScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
