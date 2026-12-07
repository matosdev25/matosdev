import { notFound } from 'next/navigation';
import { isLocale, locales } from '@/i18n/config';
import { LegalPage, legalSlugs, legalTitle, type LegalSlug } from '@/components/site/LegalPage';
import { localizedMetadata } from '@/i18n/metadata';

type Props = { params: Promise<{ locale: string; slug: string }> };
const isLegalSlug = (slug: string): slug is LegalSlug => legalSlugs.includes(slug as LegalSlug);

export function generateStaticParams() { return locales.flatMap(locale => legalSlugs.map(slug => ({ locale, slug }))); }
export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isLegalSlug(slug)) notFound();
  const title = legalTitle(locale, slug);
  return localizedMetadata(locale, `/legal/${slug}`, {
    title: `${title} | MatosDev`,
    description: locale === 'es' ? `${title}: consulta la información de MatosDev.` : `${title}: read MatosDev’s policy information.`,
  }, { index: false });
}
export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isLegalSlug(slug)) notFound();
  return <LegalPage locale={locale} slug={slug} />;
}
