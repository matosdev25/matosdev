import { SeasonalImage } from "./SeasonalImage";
import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import { christmasCampaign, christmasCopy, christmasWhatsApp } from "@/data/christmas-campaign";
import { LanguageSwitcher } from "@/components/system/LanguageSwitcher";
import { ArrowIcon, WhatsAppIcon } from "./Icons";
import { MobileMenu } from "./MobileMenu";

const headerSections = [
  { key: "home", hash: "home" },
  { key: "promotion", hash: "promotion" },
  { key: "services", hash: "services" },
  { key: "portfolio", hash: "portfolio" },
  { key: "contact", hash: "contact" },
] as const;
const footerSections = [
  ...headerSections.slice(0, 4),
  { key: "studio", hash: "studio" },
  { key: "process", hash: "process" },
  { key: "faq", hash: "faq" },
  headerSections[4],
] as const;

export function ChristmasWhatsApp({ locale, className = "" }: { locale: Locale; className?: string }) {
  const copy = christmasCopy(locale);
  return <a className={`xmas-whatsapp ${className}`} href={christmasWhatsApp(locale)} data-whatsapp-service="general" target="_blank" rel="noopener noreferrer" aria-label={`${copy.whatsapp}, ${christmasCampaign.phoneDisplay}`}><WhatsAppIcon /><span>{copy.whatsapp}</span><ArrowIcon /></a>;
}

function Navigation({ locale }: { locale: Locale }) {
  const copy = christmasCopy(locale);
  return <nav className="xmas-nav" aria-label={locale === "es" ? "Navegación principal" : "Main navigation"}>{headerSections.map(({ key, hash }) => <a key={key} href={`${localePath(locale)}#${hash}`} className={key === "home" ? "is-active" : ""}>{copy.navigation[key]}</a>)}</nav>;
}

export function ChristmasHeader({ locale }: { locale: Locale }) {
  const copy = christmasCopy(locale);
  return <header className="xmas-header"><div className="xmas-wrap xmas-header-inner">
    <a className="xmas-brand" href={localePath(locale)} aria-label={locale === "es" ? "Inicio de MatosDev" : "MatosDev home"}><SeasonalImage src={christmasCampaign.images.officialLogo} alt="" width={112} height={94} unoptimized loading="eager" /><span><strong>MATOSDEV<sup>®</sup></strong><small>EST. 2026 · PANAMÁ 🇵🇦</small></span></a>
    <Navigation locale={locale} />
    <div className="xmas-header-actions"><LanguageSwitcher locale={locale} label={locale === "es" ? "Idioma" : "Language"} /><ChristmasWhatsApp locale={locale} className="xmas-header-whatsapp" /></div>
    <MobileMenu openLabel={locale === "es" ? "Abrir menú" : "Open menu"} closeLabel={locale === "es" ? "Cerrar menú" : "Close menu"}>
      <nav className="xmas-nav" aria-label={locale === "es" ? "Navegación móvil" : "Mobile navigation"}>{footerSections.map(({ key, hash }) => <a key={key} href={`${localePath(locale)}#${hash}`}>{copy.navigation[key]}</a>)}</nav>
      <a href={christmasWhatsApp(locale)} data-whatsapp-service="general" target="_blank" rel="noopener noreferrer">{copy.whatsapp} ↗</a>
    </MobileMenu>
  </div></header>;
}

export function ChristmasFooter({ locale }: { locale: Locale }) {
  const copy = christmasCopy(locale);
  return <footer className="xmas-footer"><div className="xmas-wrap"><div className="xmas-footer-main">
    <div className="xmas-footer-brand"><a href={localePath(locale)} aria-label={locale === "es" ? "Inicio de MatosDev" : "MatosDev home"}><SeasonalImage src={christmasCampaign.images.officialLogo} alt="" width={112} height={94} unoptimized /></a><strong>MATOSDEV<sup>®</sup></strong><p>{copy.footer.tagline}</p><small>EST. JAN 2026 — {copy.footer.place.toUpperCase()} 🇵🇦</small></div>
    <nav className="xmas-footer-nav" aria-label={copy.footer.navigation}><h2>{copy.footer.navigation}</h2><div>{footerSections.map(({ key, hash }) => <a key={key} href={`${localePath(locale)}#${hash}`}>{copy.navigation[key]}</a>)}</div></nav>
    <div className="xmas-footer-contact"><h2>{copy.footer.contact}</h2><a href={`mailto:${christmasCampaign.email}`}>{christmasCampaign.email}</a><a href={christmasWhatsApp(locale)} data-whatsapp-service="general" target="_blank" rel="noopener noreferrer">{copy.footer.whatsapp} · {christmasCampaign.phoneDisplay} ↗</a><h2>{copy.footer.social}</h2><div>{christmasCampaign.socials.map(social => <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer">{social.name} ↗</a>)}</div></div>
  </div><div className="xmas-footer-bottom"><span>MATOSDEV — EST. 2026 — {copy.footer.place.toUpperCase()}</span><nav aria-label={copy.footer.legal}><a href={localePath(locale, "/legal/privacy")}>{locale === "es" ? "Privacidad" : "Privacy"}</a><a href={localePath(locale, "/legal/terms")}>{locale === "es" ? "Términos" : "Terms"}</a><a href={localePath(locale, "/legal/cookies")}>Cookies</a><a href={localePath(locale, "/legal/services")}>{locale === "es" ? "Servicios" : "Services"}</a></nav></div></div></footer>;
}
