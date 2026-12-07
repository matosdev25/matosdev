import type { ReactNode } from 'react';
import { Container } from '@/components/layout/Container';

export function PageHero({ label, title, deck, children }: { label: string; title: string; deck?: string; children?: ReactNode }) {
  return <header className="page-hero"><Container><span className="system-label">{label}</span><h1>{title}</h1>{deck && <p>{deck}</p>}{children}</Container></header>;
}
export function PageSection({ label, title, children, className = '' }: { label?: string; title?: string; children: ReactNode; className?: string }) {
  return <section className={`page-section ${className}`}><Container>{label && <span className="system-label">{label}</span>}{title && <h2>{title}</h2>}{children}</Container></section>;
}
