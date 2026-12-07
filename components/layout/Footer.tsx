import Link from 'next/link';
import { Container } from './Container';
import { contact, navigation } from '@/data/site';
import { localePath } from '@/i18n/config';
import type { HomeProps } from '@/components/home/HomeSection';

const socials = [
  { name: 'Instagram', href: 'https://www.instagram.com/ofmartiin/' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@matosdev25' },
  { name: 'YouTube', href: 'https://www.youtube.com/@ofmartiin' },
];
export function Footer({ locale, messages }: HomeProps) {
  const c = messages.home.footer;
  return <footer className="site-footer"><Container><div className="footer-top"><div><span className="system-label">{c.navigation}</span><nav aria-label={c.navigation}>{navigation.map(({key,hash}) => <Link key={key} href={`${localePath(locale)}#${hash}`}>{messages.navigation[key]}</Link>)}</nav></div>
    <div className="footer-contact"><span className="system-label">{c.connect}</span><a href={contact.project}>{messages.hero.start} ↗</a><a href={contact.call}>{messages.navigation.call} ↗</a><a href="mailto:martin@matosdev.xyz">{c.email} ↗</a></div>
    <div className="footer-socials">{socials.map(social => <a key={social.name} href={social.href} target="_blank" rel="noreferrer">{social.name} ↗</a>)}<span className="social-unlinked">LinkedIn</span></div>
    </div><nav className="footer-legal system-label" aria-label="Legal"><Link href={localePath(locale,'/legal/privacy')}>{locale==='es'?'Privacidad':'Privacy'}</Link><Link href={localePath(locale,'/legal/terms')}>{locale==='es'?'Términos':'Terms'}</Link><Link href={localePath(locale,'/legal/cookies')}>Cookies</Link><Link href={localePath(locale,'/legal/services')}>{locale==='es'?'Servicios':'Services'}</Link></nav><div className="footer-wordmark" aria-hidden="true">MATOSDEV<sup>®</sup></div><div className="footer-bottom system-label"><span>MATOSDEV®</span><span>EST. 2026</span><span>PANAMA</span><span>BUILD 026</span><span className="footer-operational">{c.operational}<i aria-hidden="true" /></span></div></Container></footer>;
}
