import { notFound } from "next/navigation";
import { Hero } from "@/components/home/Hero";
import { HeroBackground } from "@/components/home/HeroBackground";
import { SelectedWork } from "@/components/home/SelectedWork";
import { WhatWeDo } from "@/components/home/WhatWeDo";
import { WhatWereBuilding } from "@/components/home/WhatWereBuilding";
import { HowWeWork } from "@/components/home/HowWeWork";
import { FinalCTA } from "@/components/home/FinalCTA";
import { ChristmasLanding } from "@/components/christmas/Landing";
import { christmasCopy } from "@/data/christmas-campaign";
import { isLocale, type Locale } from "@/i18n/config";
import { localizedMetadata } from "@/i18n/metadata";
import { siteSeason } from "@/lib/season";
import { homeStructuredData } from "@/lib/structured-data";
import { getMessages } from "@/messages";

type Props = { params: Promise<{ locale: string }> };
export const dynamic = "force-static";

const christmas = siteSeason === "christmas";
const homeSeo = (locale: Locale) => christmas ? christmasCopy(locale).seo : getMessages(locale).seo;

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return localizedMetadata(locale, "/", homeSeo(locale), { christmas });
}
export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const servicesSection = christmas ? "services" : "what-we-do";
  const jsonLd = JSON.stringify(homeStructuredData(locale, homeSeo(locale), servicesSection)).replace(/</g, "\\u003c");
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    {christmas ? <ChristmasLanding locale={locale} /> : <PermanentLanding locale={locale} />}
  </>;
}

function PermanentLanding({ locale }: { locale: Locale }) {
  const messages = getMessages(locale);
  const props = { locale, messages };
  return <><HeroBackground /><Hero locale={locale} content={messages.hero} /><SelectedWork {...props} /><WhatWeDo {...props} /><WhatWereBuilding {...props} /><HowWeWork {...props} /><FinalCTA {...props} /></>;
}
