import Image from 'next/image';
import { BuildConsole } from './BuildConsole';
import { HomeSection, type HomeProps } from './HomeSection';

const monexity = 'https://www.monexity-app.com/';
// Own products and systems, with the build console as the section's signature interaction.
export function WhatWereBuilding({ locale, messages }: HomeProps) {
  const { whatWeBuild: c, building, lab } = messages.home;
  return <HomeSection id="what-we-build" number="003" label={c.label} title={lab.title} className="building-section">
    <div className="building-layout">
      <div className="building-register">{building.items.map((item, i) => <article key={item.name} className="building-row">
        <span className="system-label register-number">0{i + 1}</span>
        <div>
          <span className="system-label">{item.type}</span>
          <h3>{i === 0 ? <a href={monexity} target="_blank" rel="noopener noreferrer">{item.name} <span aria-hidden="true">↗</span></a> : item.name}</h3>
          <p>{item.text}</p>
          {i === 0 && <Image className="building-preview" src="/assets/matosdev/monexity-dashboard-preview.png" alt={locale === "es" ? `Panel de control de ${item.name}` : `${item.name} dashboard`} width={1440} height={900} sizes="(max-width: 1000px) 90vw, 40vw" />}
        </div>
        <span className={`system-label build-status build-status-${i}`}>{item.status}<i aria-hidden="true" /></span>
      </article>)}</div>
      <BuildConsole locale={locale} messages={messages} />
    </div>
  </HomeSection>;
}
