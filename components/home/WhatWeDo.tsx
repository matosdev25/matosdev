import { contact } from '@/data/site';
import { HomeSection, type HomeProps } from './HomeSection';

// Capabilities (what the studio knows) and services (what a client can hire) share one index.
export function WhatWeDo({ messages }: HomeProps) {
  const { whatWeDo: c, capabilities, services } = messages.home;
  return <HomeSection id="what-we-do" number="002" label={c.label} title={capabilities.title} className="do-section">
    <div className="do-index">
      <div className="do-column do-capabilities">
        <div className="do-head system-label"><span>{c.capabilities} / 0{capabilities.items.length}</span><span>{c.capabilitiesNote}</span></div>
        {capabilities.items.map((item, i) => <details key={item.name} className="capability-row">
          <summary><span className="system-label">0{i + 1}</span><h3>{item.name}</h3><span className="disclosure-mark" aria-hidden="true">+</span></summary>
          <div className="capability-detail"><p>{item.text}</p><div><span className="system-label">{capabilities.tools}</span><p>{item.tools}</p>{item.related && <><span className="system-label">{capabilities.related}</span><p>{item.related}</p></>}</div></div>
        </details>)}
      </div>
      <div className="do-column do-services">
        <div className="do-head system-label"><span>{c.services} / 0{services.items.length}</span><span>{c.servicesNote}</span></div>
        {services.items.map((item, i) => <details key={item.name} className="service-row">
          <summary><span className="system-label">0{i + 1}</span><h3>{item.name}</h3><span className="service-price system-label">{i === 0 ? services.from : services.custom}</span><span className="disclosure-mark" aria-hidden="true">+</span></summary>
          <div className="service-detail"><p>{item.text}</p><a className="editorial-link" href={contact.project}>{services.discuss} →</a></div>
        </details>)}
        <a className="editorial-link section-cta" href={contact.project}>{services.cta} →</a>
      </div>
    </div>
  </HomeSection>;
}
