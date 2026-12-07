import { SeasonalImage } from "./SeasonalImage";
import type { Locale } from "@/i18n/config";
import { christmasCampaign, christmasCopy, christmasOfferWhatsApp, christmasWhatsApp } from "@/data/christmas-campaign";
import { ArrowIcon, BenefitIcon, OfferIcon, WhatsAppIcon } from "./Icons";
import { ChristmasWhatsApp } from "./Shell";
import { Faq, Process, SectionLabel, Services, Studio } from "./ExperienceSections";
import { Portfolio } from "./Portfolio";
import { ChristmasMotion } from "./Motion";

type Copy = ReturnType<typeof christmasCopy>;

function Hero({ locale, copy }: { locale: Locale; copy: Copy }) {
  const { images } = christmasCampaign;
  return <section className="xmas-hero" id="home" aria-labelledby="xmas-title"><div className="xmas-snowfall xmas-snowfall--far" aria-hidden="true" /><div className="xmas-snowfall xmas-snowfall--near" aria-hidden="true" /><div className="xmas-wrap xmas-hero-inner">
    <div className="xmas-hero-copy">
      <SectionLabel>{copy.drop}</SectionLabel>
      <h1 id="xmas-title"><span>{copy.hero.first}</span>{" "}<span>{copy.hero.second}</span>{" "}<span>{copy.hero.third}</span>{" "}<mark>{copy.hero.highlight}</mark></h1>
      <p>{copy.hero.description}</p>
      <div className="xmas-hero-actions"><a className="xmas-primary" href={christmasWhatsApp(locale)} data-whatsapp-service="general" data-whatsapp-promotion={christmasCampaign.id} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />{copy.hero.primary}<ArrowIcon /></a><a className="xmas-secondary" href="#portfolio"><span aria-hidden="true">▶</span>{copy.hero.secondary}</a></div>
    </div>
    <div className="xmas-hero-art"><div className="xmas-red-aura" aria-hidden="true" /><SeasonalImage className="xmas-monogram" src={images.neonMonogram} alt="" width={1448} height={1086} sizes="(max-width: 700px) calc(100vw - 36px), (max-width: 900px) 65vw, min(57vw, 812px)" loading="eager" fetchPriority="high" /><SeasonalImage className="xmas-mascot" src={images.mascot} alt={locale === "es" ? "Oso MatosDev con gorro navideño y sudadera roja" : "MatosDev bear wearing a Santa hat and red hoodie"} width={1086} height={1448} sizes="(max-width: 700px) min(59vw, 260px), min(43vw, 540px)" loading="eager" fetchPriority="high" /><SeasonalImage className="xmas-hero-gift" src={images.giftBox} alt="" width={1254} height={1254} sizes="(max-width: 700px) 25vw, min(17vw, 240px)" /></div>
    <SeasonalImage className="xmas-snow xmas-hero-snow" src={images.snowDecoration} alt="" width={2172} height={724} sizes="(max-width: 700px) 100vw, 64vw" fetchPriority="low" aria-hidden="true" />
  </div></section>;
}

function Promotion({ locale, copy }: { locale: Locale; copy: Copy }) {
  return <section className="xmas-promotion xmas-section" id="promotion" aria-labelledby="xmas-promotion-title"><div className="xmas-wrap"><div className="xmas-section-heading xmas-promotion-heading"><div><SectionLabel>{copy.promotionLabel}</SectionLabel><h2 id="xmas-promotion-title">{copy.promotionTitle}</h2></div><div className="xmas-promotion-side"><p>{copy.promotionIntro}</p><time dateTime={christmasCampaign.endsAt}>{copy.promotionEnds}</time></div></div><div className="xmas-offers">{christmasCampaign.offers.map((offer) => {
    const content = copy.offers[offer.id];
    return <article className="xmas-offer" key={offer.id}><div className="xmas-offer-top"><div className="xmas-offer-icon"><OfferIcon kind={offer.icon} /></div><div className="xmas-offer-price"><span className="xmas-price-tag">CHRISTMAS DROP</span><strong>{offer.price}</strong></div></div><div className="xmas-offer-copy"><h3>{content.title}</h3><p>{content.description}</p></div><ul className="xmas-offer-includes">{content.includes.map(item => <li key={item}>{item}</li>)}</ul><div className="xmas-offer-bottom"><small>{content.note}</small><a className="xmas-primary" aria-label={`${copy.offerButton}: ${content.title}`} href={christmasOfferWhatsApp(locale, offer.id)} data-whatsapp-service={offer.service} data-whatsapp-promotion={`${christmasCampaign.id}_${offer.id}`} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />{copy.offerButton}<ArrowIcon /></a></div></article>;
  })}</div><p className="xmas-offer-scope">{copy.offerScope}</p></div></section>;
}

function Benefits({ copy }: { copy: Copy }) {
  return <section className="xmas-benefits xmas-wrap" id="benefits" aria-labelledby="xmas-benefits-title"><h2 id="xmas-benefits-title" className="sr-only">{copy.navigation.benefits}</h2>{copy.benefits.map((benefit, index) => <div className="xmas-benefit" key={benefit.title}><BenefitIcon index={index} /><div><h3>{benefit.title}</h3><p>{benefit.description}</p></div></div>)}</section>;
}

function FinalCall({ locale, copy }: { locale: Locale; copy: Copy }) {
  const { images } = christmasCampaign;
  return <section className="xmas-final" id="contact" aria-labelledby="xmas-final-title"><div className="xmas-wrap xmas-final-inner"><SeasonalImage className="xmas-final-gift" src={images.giftBox} alt="" width={1254} height={1254} sizes="(max-width: 700px) 45vw, 26vw" /><div className="xmas-final-copy"><span>{copy.final.eyebrow}</span><h2 id="xmas-final-title">{copy.final.first}<br />{copy.final.second} <em>{copy.final.accent}</em></h2></div><ChristmasWhatsApp locale={locale} className="xmas-final-whatsapp" /><SeasonalImage className="xmas-snow xmas-final-snow" src={images.snowDecoration} alt="" width={2172} height={724} sizes="(max-width: 700px) 100vw, 64vw" fetchPriority="low" aria-hidden="true" /></div></section>;
}

export function ChristmasLanding({ locale }: { locale: Locale }) {
  const copy = christmasCopy(locale);
  return <div className="xmas-landing"><ChristmasMotion /><Hero locale={locale} copy={copy} /><Promotion locale={locale} copy={copy} /><Benefits copy={copy} /><Services locale={locale} copy={copy} /><Portfolio locale={locale} copy={copy} /><Studio copy={copy} /><Process copy={copy} /><Faq copy={copy} /><FinalCall locale={locale} copy={copy} /><ChristmasWhatsApp locale={locale} className="xmas-floating-whatsapp" /></div>;
}
