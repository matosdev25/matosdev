import { SeasonalImage } from "./SeasonalImage";
import type { Locale } from "@/i18n/config";
import { christmasCampaign, christmasCopy, christmasServiceWhatsApp } from "@/data/christmas-campaign";
import { ArrowIcon, ServiceIcon } from "./Icons";

type Copy = ReturnType<typeof christmasCopy>;

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return <span className="xmas-eyebrow"><span aria-hidden="true">{"///"}</span>{children}</span>;
}

function ServiceSculpture({ index }: { index: number }) {
  return <div className={`xmas-service-sculpture xmas-service-sculpture--${index + 1}`} aria-hidden="true"><div className="xmas-sculpture-back" /><div className="xmas-sculpture-face"><ServiceIcon index={index} /><span>MD<span className="xmas-sculpture-slash">/</span></span></div><div className="xmas-sculpture-edge" /><div className="xmas-sculpture-reflection" /></div>;
}

export function Services({ locale, copy }: { locale: Locale; copy: Copy }) {
  const content = copy.services;
  return <section className="xmas-services xmas-section" id="services" aria-labelledby="xmas-services-title"><div className="xmas-wrap">
    <div className="xmas-section-heading"><div><SectionLabel>{content.label}</SectionLabel><h2 id="xmas-services-title">{content.title}</h2></div><p>{content.intro}</p></div>
    <div className="xmas-service-grid">{content.items.map((service, index) => <article className={`xmas-service xmas-service--${index + 1}`} key={service.title}>
      <span className="xmas-service-index">0{index + 1} / 04</span><ServiceSculpture index={index} /><div className="xmas-service-content"><h3>{service.title}</h3><p>{service.text}</p><small>{service.meta}</small></div><a href={christmasServiceWhatsApp(locale, index)} data-whatsapp-service={service.id} target="_blank" rel="noopener noreferrer" aria-label={`${content.action}: ${service.title}`}><span>{content.action}</span><ArrowIcon /></a>
    </article>)}</div>
  </div></section>;
}

export function Studio({ copy }: { copy: Copy }) {
  const content = copy.studio;
  return <section className="xmas-studio xmas-section" id="studio" aria-labelledby="xmas-studio-title"><div className="xmas-wrap xmas-studio-grid">
    <div className="xmas-studio-art" aria-hidden="true"><span className="xmas-studio-coordinate">PANAMÁ / EST. 2026</span><SeasonalImage src={christmasCampaign.images.neonMonogram} alt="" width={1448} height={1086} sizes="(max-width: 700px) 90vw, 42vw" /><strong>EST.<br />2026</strong><span className="xmas-studio-art-label">MATOSDEV / PANAMÁ</span></div>
    <div className="xmas-studio-copy"><SectionLabel>{content.label}</SectionLabel><h2 id="xmas-studio-title">{content.titleFirst}<br /><em>{content.titleSecond}</em></h2><p className="xmas-studio-lead">{content.lead}</p><p>{content.detail}</p><div className="xmas-studio-meta"><span>{content.mark}</span><span>{content.place}</span></div></div>
  </div></section>;
}

export function Process({ copy }: { copy: Copy }) {
  const content = copy.process;
  return <section className="xmas-process xmas-section" id="process" aria-labelledby="xmas-process-title"><div className="xmas-wrap"><div className="xmas-section-heading"><div><SectionLabel>{content.label}</SectionLabel><h2 id="xmas-process-title">{content.title}</h2></div><p>{content.intro}</p></div>
    <div className="xmas-process-track"><span className="xmas-process-progress" aria-hidden="true" />{content.steps.map((step, index) => <details className="xmas-process-step" name="xmas-process" key={step.title} open={index === 0}><summary><span className="xmas-process-node" aria-hidden="true" /><span className="xmas-process-number">0{index + 1}</span><h3>{step.title}</h3><span className="xmas-process-plus" aria-hidden="true">+</span></summary><div className="xmas-process-answer"><p>{step.text}</p></div></details>)}</div>
  </div></section>;
}

export function Faq({ copy }: { copy: Copy }) {
  const content = copy.faq;
  return <section className="xmas-faq xmas-section" id="faq" aria-labelledby="xmas-faq-title"><div className="xmas-wrap xmas-faq-grid"><div className="xmas-faq-heading"><SectionLabel>{content.label}</SectionLabel><h2 id="xmas-faq-title">{content.title}</h2><p>{content.intro}</p></div><div className="xmas-faq-list">{content.items.map((item, index) => <details name="xmas-faq" key={item.question}><summary><span>0{index + 1}</span><strong>{item.question}</strong><i aria-hidden="true">+</i></summary><div className="xmas-faq-answer"><p>{item.answer}</p></div></details>)}</div></div></section>;
}
