import Link from 'next/link';
import { headers } from 'next/headers';
import { defaultLocale, isLocale, localePath } from '@/i18n/config';

// The middleware supplies the validated route locale, so both 404 boundaries stay localized.
export async function NotFoundView() {
  const requested = (await headers()).get('x-matosdev-locale');
  const locale = isLocale(requested) ? requested : defaultLocale;
  return <section className="not-found-view" aria-labelledby="not-found-title">
    <span className="system-label">BUILD ERROR</span>
    <h1 id="not-found-title">404</h1>
    <code>route_not_found()</code>
    <Link className="button button--primary" href={localePath(locale)}>{locale === 'es' ? 'Volver al inicio' : 'Return home'} <span aria-hidden="true">→</span></Link>
  </section>;
}
