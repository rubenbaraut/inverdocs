import { getCanonical, localeUrl, SITE_URL, type Locale, type RouteId } from '@inverdocs/i18n';

// JSON-LD mínimo y real (TECHNICAL_SPEC.md: "JSON-LD Organization, WebSite,
// WebPage, BreadcrumbList... sin ofertas contratables, estrellas o datos
// ficticios"). Solo datos ya públicos del propio sitio (nombre, URL, logo);
// nada de identidad legal (razón social, NIF...), que pertenece a las
// páginas legales con datos reales del propietario, no a este schema.

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'inverdocs',
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.svg`,
  };
}

export function websiteJsonLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'inverdocs',
    url: SITE_URL,
    inLanguage: locale,
  };
}

export function webPageJsonLd(locale: Locale, routeId: RouteId, title: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url: getCanonical(locale, routeId),
    inLanguage: locale,
    isPartOf: { '@type': 'WebSite', name: 'inverdocs', url: SITE_URL },
  };
}

export interface BreadcrumbItem {
  name: string;
  routeId: RouteId;
}

export function breadcrumbJsonLd(locale: Locale, items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: localeUrl(locale, item.routeId),
    })),
  };
}

// Reutiliza las mismas FAQ que ya se muestran en la página (nunca preguntas
// inventadas solo para SEO) — PRODUCT_SPEC.md pide FAQPage sin datos ficticios.
export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };
}
