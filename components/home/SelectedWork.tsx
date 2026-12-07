import Image from 'next/image';
import { featuredProjects } from '@/data/featured-projects';
import { HomeSection, type HomeProps } from './HomeSection';

// Composition from docs/references/selected-work-reference.png: one dominant stage, an asymmetric pair below.
const variants = ['work-feature', 'work-secondary', 'work-tertiary'] as const;
const mediaSizes: Record<(typeof variants)[number], string> = {
  'work-feature': '(max-width: 1440px) 92vw, 1312px',
  'work-secondary': '(max-width: 700px) 120vw, (max-width: 1000px) 60vw, 52vw',
  'work-tertiary': '(max-width: 700px) 92vw, (max-width: 1000px) 46vw, 56vw',
};

// Home-only media, kept apart from shared project data so /work stays unchanged.
// 'cover' fills the stage (screenshots, previews); 'mark' oversizes a square mark so its transparent margins fall outside the stage; 'bleed' crops an oversized mark off the edge.
// 'mono' renders dark brand artwork in white so it reads on the black stage.
// CTRLB has no real asset in the project yet: add `ctrlb: { src: '/assets/projects/ctrlb/<file>', fit: 'cover' }` and its slot fills without layout changes.
type Media = { src: string; fit: 'cover' | 'mark' | 'bleed'; mono?: boolean };
const homeMedia: Partial<Record<string, Media>> = {
  'teddy-barber-studio': { src: '/assets/projects/teddy-barber-studio/logo.png', fit: 'mark' },
  grafik2: { src: '/assets/projects/grafik2/logo.png', fit: 'bleed', mono: true },
};
const pad = (value: number) => String(value).padStart(3, '0');

export function SelectedWork({ messages }: HomeProps) {
  const c = messages.home.work;
  return <HomeSection id="selected-work" number="001" label={c.label} title={c.title} className="work-section">
    <div className="work-editorial">{featuredProjects.map((project, i) => {
      const item = c.items.find((candidate) => candidate.slug === project.slug);
      const variant = variants[i] ?? 'work-secondary';
      const media: Media | undefined = homeMedia[project.slug] ?? ('cover' in project ? { src: project.cover, fit: 'mark' } : undefined);
      return <article className={`work-entry ${variant}`} data-media={media?.fit ?? 'pending'} key={project.slug}>
        <div className="work-media" aria-hidden="true">
          {media && <Image src={media.src} alt="" fill sizes={mediaSizes[variant]} className={`work-image work-image--${media.fit}${media.mono ? ' work-image--mono' : ''}`} />}
        </div>
        <div className="work-overlay">
          <div className="work-top system-label">
            <span className="work-index">[{String(i + 1).padStart(2, '0')}]</span>
            <span>{item?.category ?? project.category}</span>
            {i === 0 && <span className="work-flag"><i aria-hidden="true" />{c.featured}</span>}
          </div>
          <div className="work-bottom">
            <div className="work-id">
              <h3><a className="work-link" href={project.externalUrl} target="_blank" rel="noopener noreferrer" aria-label={`${c.view}: ${project.title}`}>{project.title}</a></h3>
              <span className="work-year system-label">{project.year}</span>
            </div>
            <span className="work-cta system-label" aria-hidden="true">{c.view}<i><svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.25"><path d="M3 9 9 3M4 3h5v5" /></svg></i></span>
          </div>
        </div>
      </article>;
    })}</div>
    <div className="work-footer">
      <span className="system-label" aria-hidden="true">[ {pad(1)} – {pad(featuredProjects.length)} ]</span>
    </div>
  </HomeSection>;
}
