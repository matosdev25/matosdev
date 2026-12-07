import type { ReactNode } from 'react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { SystemLabel } from '@/components/system/SystemLabel';
import type { Locale } from '@/i18n/config';
import type { Messages } from '@/messages';

export type HomeProps = { locale: Locale; messages: Messages };
export function HomeSection({ id, number, label, title, className = '', children }: { id: string; number: string; label: string; title: string; className?: string; children: ReactNode }) {
  return <Section id={id} className={`home-section ${className}`} aria-labelledby={`${id}-title`}><Container>
    <SystemLabel className="section-index">/ {number} {label}</SystemLabel>
    <h2 className="section-title" id={`${id}-title`}>{title}</h2>
    {children}
  </Container></Section>;
}
