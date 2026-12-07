import type { Locale } from '@/i18n/config';
import { PageHero, PageSection } from './PagePrimitives';

type LegalCopy = { title: string; sections: [heading: string, body: string][] };
// Structural base only. The final legal text is pending review (PROJECT.md §44, §60).
const content: Record<'privacy' | 'terms' | 'cookies' | 'services', Record<Locale, LegalCopy>> = {
  privacy: {
    es: { title: 'Privacidad', sections: [['Qué información recibimos', 'Solo recibimos la información que compartes en tus comunicaciones con MatosDev.'], ['Cómo se utiliza', 'Se utiliza para responder solicitudes, preparar proyectos y mantener la relación comercial.'], ['Tus opciones', 'Puedes solicitar acceso, corrección o eliminación escribiendo a martin@matosdev.xyz.']] },
    en: { title: 'Privacy', sections: [['Information we receive', 'We only receive information you share when contacting MatosDev.'], ['How it is used', 'It is used to answer requests, prepare projects and maintain the commercial relationship.'], ['Your choices', 'You may request access, correction or deletion by writing to martin@matosdev.xyz.']] },
  },
  terms: {
    es: { title: 'Términos', sections: [['Uso del sitio', 'Este sitio ofrece información sobre MatosDev, sus servicios y proyectos.'], ['Contenido y enlaces', 'Los materiales pertenecen a sus respectivos titulares. Los enlaces externos se ofrecen como referencia.'], ['Cambios', 'La estructura y el contenido pueden actualizarse a medida que la plataforma crece.']] },
    en: { title: 'Terms', sections: [['Site use', 'This site provides information about MatosDev, its services and projects.'], ['Content and links', 'Materials belong to their respective owners. External links are provided for reference.'], ['Changes', 'Structure and content may be updated as the platform grows.']] },
  },
  cookies: {
    es: { title: 'Cookies', sections: [['Preferencias esenciales', 'MatosDev utiliza cookies para recordar tus preferencias de idioma y tema.'], ['Control', 'Puedes borrar estas preferencias desde tu navegador.'], ['Analítica', 'No hay herramientas de analítica activas. Cualquier herramienta futura se documentará antes de activarse.']] },
    en: { title: 'Cookies', sections: [['Essential preferences', 'MatosDev uses cookies to remember your language and theme preferences.'], ['Control', 'You can clear these preferences from your browser.'], ['Analytics', 'No analytics tools are active. Any future tool will be documented before activation.']] },
  },
  services: {
    es: { title: 'Política de servicios', sections: [['Pagos', 'Los montos y métodos de pago se confirman por escrito antes de comenzar.'], ['Cuotas', 'MatosDev trabaja con reserva y cuotas. Número de cuotas, porcentaje inicial y calendario se definen en cada propuesta.'], ['Revisiones', 'El número de rondas de revisión se acuerda según el alcance contratado.'], ['Entrega', 'Fechas y entregables se confirman por escrito al iniciar el proyecto.'], ['Materiales del cliente', 'El cliente entrega el contenido, permisos y materiales necesarios.'], ['Dominio', 'La titularidad y renovación del dominio se definen en cada propuesta.'], ['Hosting', 'El proveedor, la titularidad y los costos de hosting se definen en cada propuesta.'], ['Cancelaciones', 'Las condiciones de cancelación se acuerdan por escrito según el alcance.'], ['Soporte', 'El soporte posterior a la entrega depende del alcance contratado.']] },
    en: { title: 'Service policy', sections: [['Payments', 'Amounts and payment methods are confirmed in writing before work starts.'], ['Installments', 'MatosDev works with a deposit and installments. Number of installments, initial percentage and schedule are defined in each proposal.'], ['Revisions', 'The number of revision rounds is agreed according to the contracted scope.'], ['Delivery', 'Dates and deliverables are confirmed in writing when the project starts.'], ['Client materials', 'The client supplies the required content, permissions and materials.'], ['Domain', 'Domain ownership and renewal are defined in each proposal.'], ['Hosting', 'Hosting provider, ownership and costs are defined in each proposal.'], ['Cancellations', 'Cancellation conditions are agreed in writing according to scope.'], ['Support', 'Post-delivery support depends on the contracted scope.']] },
  },
};

export type LegalSlug = keyof typeof content;
export const legalSlugs = Object.keys(content) as LegalSlug[];
export function legalTitle(locale: Locale, slug: LegalSlug) { return content[slug][locale].title; }

export function LegalPage({ locale, slug }: { locale: Locale; slug: LegalSlug }) {
  const page = content[slug][locale];
  return <>
    <PageHero label="/ LEGAL" title={page.title} deck={locale === 'es' ? 'Estructura base. El texto jurídico definitivo está pendiente de revisión.' : 'Base structure. The final legal text is pending review.'} />
    <PageSection><div className="legal-copy">{page.sections.map(([heading, body], i) => <section key={heading}><span className="system-label">0{i + 1}</span><h2>{heading}</h2><p>{body}</p></section>)}</div></PageSection>
  </>;
}
