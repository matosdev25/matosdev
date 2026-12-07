import { Container } from '@/components/layout/Container';
import { ButtonLink } from '@/components/ui/Button';
import { contact } from '@/data/site';
import type { HomeProps } from './HomeSection';

export function FinalCTA({ messages }: HomeProps) {
  return <section className="final-cta" aria-labelledby="final-title"><Container><h2 id="final-title">{messages.home.final.title}</h2><p>{messages.home.final.line}</p><div className="final-actions"><ButtonLink href={contact.project}>{messages.hero.start} →</ButtonLink><a className="call-link" href={contact.call}>{messages.navigation.call}</a></div></Container></section>;
}
