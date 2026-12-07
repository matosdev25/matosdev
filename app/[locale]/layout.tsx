import { notFound } from "next/navigation";
import Script from "next/script";
import { isLocale, locales } from "@/i18n/config";
import { getMessages } from "@/messages";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChristmasHeader, ChristmasFooter } from "@/components/christmas/Shell";
import { siteSeason } from "@/lib/season";
import { analyticsContainer, analyticsPreferenceEvent, analyticsPreferenceKey } from "@/lib/analytics";
import "../home.css";
import "../site.css";
import "../christmas.css";

export function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = getMessages(locale);
  return <div lang={locale}>
    <a className="skip-link" href="#main-content">{messages.controls.skip}</a>
    {siteSeason === "christmas" ? <ChristmasHeader locale={locale} /> : <Navbar locale={locale} messages={{ navigation: messages.navigation, controls: messages.controls }} />}
    <main id="main-content" tabIndex={-1} className="page-enter">{children}</main>
    {siteSeason === "christmas" ? <ChristmasFooter locale={locale} /> : <Footer locale={locale} messages={messages} />}
    <Script id="matosdev-analytics" src="/scripts/analytics.js" strategy="lazyOnload"
      data-container-id={analyticsContainer} data-preference-key={analyticsPreferenceKey}
      data-preference-event={analyticsPreferenceEvent} />
  </div>;
}
