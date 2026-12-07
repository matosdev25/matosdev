import { contact } from '@/data/site';
import { TypeSequence } from './TypeSequence';
import { HomeSection, type HomeProps } from './HomeSection';

const code = 'export default function MatosDev() {\n  return build({\n    idea,\n    design,\n    development,\n    launch\n  });\n}';
// The process and the people behind it.
export function HowWeWork({ messages }: HomeProps) {
  const { howWeWork: c, thinking, studio } = messages.home;
  return <HomeSection id="how-we-work" number="004" label={c.label} title={thinking.title} className="process-section">
    <div className="process-list">{thinking.steps.map((step, i) => <article className="process-step" key={step.name}>
      <div className="process-copy"><span className="system-label">00{i + 1}</span><h3>{step.name}</h3><p>{step.text}</p></div>
      {i === 0 ? <div className="understand-diagram"><span>{thinking.problem}</span><span>↓</span><div><span>{thinking.people}</span><span>{thinking.direction}</span></div></div> : i === 1 ? <div className="build-diagram"><div className="system-label">{thinking.interface} / {thinking.system}</div><div className="wireframe"><i /><i /><i /><i /></div></div> : <div className="process-code"><TypeSequence text={code} label={thinking.code} /></div>}
    </article>)}</div>
    <div className="studio-strip">
      <div><span className="system-label">{studio.label}</span><h3 className="studio-title">{studio.title}</h3></div>
      <div><p className="studio-description">{studio.text}</p><div className="studio-meta system-label"><span>EST. JAN 2026</span><span>PANAMA</span><span>INDEPENDENT</span></div><a className="editorial-link" href={contact.project}>{studio.cta} →</a></div>
    </div>
  </HomeSection>;
}
