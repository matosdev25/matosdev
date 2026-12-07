import { siteEmail, siteName, siteUrl } from "@/data/site";
import type { Locale } from "@/i18n/config";
import { localizedUrl, type MetadataCopy } from "@/i18n/metadata";

const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;
const panama = { "@type": "Country", name: "Panama", identifier: "PA" };

export function homeStructuredData(locale: Locale, copy: MetadataCopy, servicesSection: string) {
  const url = localizedUrl(locale);
  const servicesUrl = `${url}#${servicesSection}`;
  const serviceTypes = locale === "es"
    ? ["Diseño web", "Desarrollo web", "Servicios creativos"]
    : ["Web design", "Web development", "Creative services"];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: siteName,
        url: siteUrl,
        logo: `${siteUrl}/assets/matosdev/logos/matosdev-mdv-original.png`,
        foundingDate: "2026-01",
        email: siteEmail,
        address: { "@type": "PostalAddress", addressCountry: "PA" },
        areaServed: panama,
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: siteName,
        inLanguage: ["es", "en"],
        publisher: { "@id": organizationId },
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: copy.title,
        description: copy.description,
        inLanguage: locale,
        isPartOf: { "@id": websiteId },
        about: [{ "@id": organizationId }, { "@id": servicesUrl }],
      },
      {
        "@type": "Service",
        "@id": servicesUrl,
        url: servicesUrl,
        serviceType: serviceTypes,
        provider: { "@id": organizationId },
        areaServed: panama,
      },
    ],
  };
}
