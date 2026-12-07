import { notFound } from "next/navigation";
import { isLocale, localePath } from "@/i18n/config";
import { localizedMetadata } from "@/i18n/metadata";
import { legalSlugs, legalTitle } from "@/components/site/LegalPage";
import { PageHero, PageSection } from "@/components/site/PagePrimitives";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return localizedMetadata(locale, "/legal", {
    title: locale === "es" ? "Políticas legales | MatosDev" : "Legal Policies | MatosDev",
    description: locale === "es"
      ? "Consulta la información sobre privacidad, términos, cookies y política de servicios de MatosDev."
      : "Read MatosDev’s privacy information, terms, cookies policy and service policy.",
  }, { index: false });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <>
    <PageHero label="/ LEGAL" title={locale === "es" ? "POLÍTICAS LEGALES" : "LEGAL / POLICIES"} />
    <PageSection>
      <div className="route-index">
        {legalSlugs.map(slug => (
          <a key={slug} href={localePath(locale, `/legal/${slug}`)}>
            <strong>{legalTitle(locale, slug)}</strong><i aria-hidden="true">→</i>
          </a>
        ))}
      </div>
    </PageSection>
  </>;
}
