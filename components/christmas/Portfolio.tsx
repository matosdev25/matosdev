import { SeasonalImage } from "./SeasonalImage";
import type { Locale } from "@/i18n/config";
import { christmasCampaign, christmasCopy } from "@/data/christmas-campaign";
import { ArrowIcon } from "./Icons";
import { SectionLabel } from "./ExperienceSections";

export function Portfolio({ locale, copy }: { locale: Locale; copy: ReturnType<typeof christmasCopy> }) {
  const content = copy.portfolio;
  const desktopWidths = ["54vw", "38vw"];
  return <section className="xmas-portfolio xmas-section" id="portfolio" aria-labelledby="xmas-portfolio-title"><div className="xmas-wrap">
    <div className="xmas-portfolio-heading"><div><SectionLabel>{content.label}</SectionLabel><h2 id="xmas-portfolio-title">{content.titleFirst} <em>{content.titleAccent}</em></h2></div><p>{content.description}</p></div>
    <div className="xmas-projects">{christmasCampaign.projects.map((project, index) => <a className={`xmas-project xmas-project--${index + 1}`} key={project.name} href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`${content.link}: ${project.name}`}><div className="xmas-project-media"><SeasonalImage src={project.image} alt={locale === "es" ? `Vista del sitio de ${project.name}` : `Screenshot of the ${project.name} website`} fill sizes={`(max-width: 700px) calc(100vw - 38px), (max-width: 1050px) 46vw, ${desktopWidths[index] ?? "23vw"}`} /><span className="xmas-project-preview" aria-hidden="true"><span>{locale === "es" ? "Mueve para explorar" : "Move to explore"}</span><span>{locale === "es" ? "Toca para visitar" : "Tap to visit"}</span></span></div><div className="xmas-project-caption"><div><span>0{index + 1} / 0{christmasCampaign.projects.length}</span><strong>{project.name}</strong><small>{project.type[locale]}</small></div><span className="xmas-project-link">{content.link}<ArrowIcon /></span></div></a>)}</div>
  </div></section>;
}
