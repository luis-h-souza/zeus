import { site } from "../config/site";
import { DEFAULT_LOCALE, type Locale } from "../i18n/config";
import { siteUrl } from "./seo";
import { ui } from "../i18n/ui";
import { getServicesData, type ServiceDetail } from "../data/services";

type Json = Record<string, unknown>;

function postalAddress(): Json | undefined {
  const a = site.address;
  if (!a) return undefined;
  const address: Json = {};
  if (a.streetAddress) address.streetAddress = a.streetAddress;
  if (a.addressLocality) address.addressLocality = a.addressLocality;
  if (a.addressRegion) address.addressRegion = a.addressRegion;
  if (a.postalCode) address.postalCode = a.postalCode;
  if (a.addressCountry) address.addressCountry = a.addressCountry;
  return Object.keys(address).length > 0 ? address : undefined;
}

function areaServed(): Json[] | undefined {
  if (site.serviceAreas.length === 0) return undefined;
  return site.serviceAreas.map((name) => ({
    "@type": "AdministrativeArea",
    name,
  }));
}

/**
 * Nomes e descrições dos serviços na língua do utilizador, para o
 * OfferCatalog do LocalBusiness.
 */
function serviceCatalog(locale: Locale): { name: string; summary: string }[] {
  return getServicesData(locale).map((s) => ({
    name: s.name,
    summary: s.summary,
  }));
}

/**
 * Schema principal do negócio — o que habilita rich results locais
 * (horário, telefone, morada, área de serviço).
 */
export function localBusinessSchema(locale: Locale = DEFAULT_LOCALE): Json {
  const t = ui[locale];
  const schema: Json = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "GeneralContractor"],
    "@id": `${siteUrl("/")}#business`,
    name: site.name,
    alternateName: site.shortName,
    description: t.site.description,
    url: siteUrl("/"),
    slogan: t.site.slogan,
    knowsLanguage: ["pt-PT", "en", "es", "fr"],
    logo: siteUrl(site.logo),
    image: siteUrl(site.logo),
  };

  if (site.phone) schema.telephone = site.phone;
  if (site.email) schema.email = site.email;
  if (site.priceRange) schema.priceRange = site.priceRange;
  if (site.nif) {
    schema.taxID = site.nif;
    schema.vatID = site.nif;
  }

  const address = postalAddress();
  if (address) schema.address = address;
  if (site.geo) {
    schema.geo = {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    };
  }
  const served = areaServed();
  if (served) schema.areaServed = served;
  if (site.openingHours && site.openingHours.length > 0) {
    schema.openingHoursSpecification = site.openingHours.map((slot) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: slot.dayOfWeek,
      opens: slot.opens,
      closes: slot.closes,
    }));
  }
  if (site.sameAs && site.sameAs.length > 0) schema.sameAs = site.sameAs;

  schema.hasOfferCatalog = {
    "@type": "OfferCatalog",
    name: t.nav.services,
    itemListElement: serviceCatalog(locale).map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.name,
        description: service.summary,
      },
    })),
  };

  return schema;
}

/**
 * Schema do website (permite mostrar o nome do site nos resultados).
 */
export function websiteSchema(locale: Locale = DEFAULT_LOCALE): Json {
  const t = ui[locale];
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl("/")}#website`,
    url: siteUrl("/"),
    name: site.name,
    description: t.site.description,
    inLanguage: locale === DEFAULT_LOCALE ? "pt-PT" : locale,
    publisher: { "@id": `${siteUrl("/")}#business` },
  };
}

export interface BreadcrumbEntry {
  readonly label: string;
  readonly href?: string;
}

/**
 * BreadcrumbList — mostra o caminho da página nos resultados do Google.
 */
export function breadcrumbSchema(entries: readonly BreadcrumbEntry[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: entries.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.label,
      ...(entry.href ? { item: entry.href } : {}),
    })),
  };
}

/**
 * Service — descreve um serviço concreto (página de detalhe).
 */
export function serviceSchema(
  service: ServiceDetail,
  locale: Locale = DEFAULT_LOCALE
): Json {
  const schema: Json = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteUrl("/")}#service-${service.slug}`,
    name: service.name,
    description: service.heroIntro,
    serviceType: service.name,
    provider: { "@id": `${siteUrl("/")}#business` },
    areaServed: areaServed() ?? { "@type": "Country", name: "Portugal" },
    url: siteUrl(`/servicos/${service.slug}`),
    inLanguage: locale === DEFAULT_LOCALE ? "pt-PT" : locale,
  };
  if (service.image) schema.image = siteUrl(service.image);
  return schema;
}

/**
 * FAQPage — FAQ structured data.
 */
export function faqSchema(
  faqs: readonly { question: string; answer: string }[]
): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * WebPage genérica (páginas sem schema mais específico).
 */
export function webPageSchema(
  title: string,
  description: string,
  url: string,
  locale: Locale = DEFAULT_LOCALE
): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url,
    inLanguage: locale === DEFAULT_LOCALE ? "pt-PT" : locale,
    isPartOf: { "@id": `${siteUrl("/")}#website` },
    about: { "@id": `${siteUrl("/")}#business` },
  };
}
