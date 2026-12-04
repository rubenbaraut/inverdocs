import { LOCALES, LOCALE_NAMES, ROUTES, dictionaries, localeUrl, type RouteId } from '@inverdocs/i18n';

// TECHNICAL_SPEC.md: "Generar llms.txt y llms-full.txt desde configuración y
// contenido real, enlaces absolutos válidos; no prometer efecto en IA."
// Catalán como idioma editorial por defecto (PRODUCT_SPEC.md), con enlaces a
// las 6 traducciones de cada página.
const DEFAULT_LOCALE = 'ca' as const;

function pageLabel(routeId: RouteId): string {
  const dict = dictionaries[DEFAULT_LOCALE];
  const labels: Record<RouteId, string> = {
    home: 'Inici',
    solutions: dict.solutions.title,
    'sector-real-estate': dict.sectors.realEstate.name,
    'sector-mortgage': dict.sectors.mortgage.name,
    'sector-property': dict.sectors.property.name,
    'sector-accounting': dict.sectors.accounting.name,
    'sector-landlord': dict.sectors.landlord.name,
    pricing: dict.pricing.title,
    'early-access': dict.earlyAccess.title,
    features: dict.features.title,
    'how-it-works': dict.howItWorks.title,
    integrations: dict.integrationsPage.title,
    security: dict.security.title,
    about: dict.about.title,
    contact: dict.contact.title,
    demo: dict.demo.title,
    'legal-notice': dict.legalNotice.title,
    privacy: dict.privacyPolicy.title,
  };
  return labels[routeId];
}

function pageDescription(routeId: RouteId): string {
  const dict = dictionaries[DEFAULT_LOCALE];
  const descriptions: Record<RouteId, string> = {
    home: dict.home.heroSubtitle,
    solutions: dict.solutions.intro,
    'sector-real-estate': dict.sectors.realEstate.intro,
    'sector-mortgage': dict.sectors.mortgage.intro,
    'sector-property': dict.sectors.property.intro,
    'sector-accounting': dict.sectors.accounting.intro,
    'sector-landlord': dict.sectors.landlord.intro,
    pricing: dict.pricing.intro,
    'early-access': dict.earlyAccess.intro,
    features: dict.features.intro,
    'how-it-works': dict.howItWorks.intro,
    integrations: dict.integrationsPage.intro,
    security: dict.security.intro,
    about: dict.about.body,
    contact: dict.contact.intro,
    demo: dict.demo.intro,
    'legal-notice': dict.legalNotice.sections[0]?.body ?? dict.legalNotice.title,
    privacy: dict.privacyPolicy.sections[0]?.body ?? dict.privacyPolicy.title,
  };
  return descriptions[routeId];
}

// Las páginas legales quedan fuera a propósito: no son contenido de
// producto, son avisos legales (y hoy, además, borradores sin identidad
// confirmada — ver packages/i18n/src/legal.ts).
const EXCLUDED_FROM_LLMS: RouteId[] = ['legal-notice', 'privacy'];
const ROUTE_IDS = (Object.keys(ROUTES) as RouteId[]).filter((id) => !EXCLUDED_FROM_LLMS.includes(id));

export function buildLlmsTxt(): string {
  const dict = dictionaries[DEFAULT_LOCALE];
  const lines = [
    '# inverdocs',
    '',
    `> ${dict.home.heroSubtitle}`,
    '',
    '## Pàgines',
    '',
    ...ROUTE_IDS.map((id) => `- [${pageLabel(id)}](${localeUrl(DEFAULT_LOCALE, id)}): ${pageDescription(id)}`),
    '',
    '## Idiomes',
    '',
    `Contingut disponible en ${LOCALES.length} idiomes: ${LOCALES.map((l) => LOCALE_NAMES[l]).join(', ')}. Cada pàgina enllaçada declara les seves equivalències mitjançant hreflang.`,
  ];
  return lines.join('\n') + '\n';
}

export function buildLlmsFullTxt(): string {
  const dict = dictionaries[DEFAULT_LOCALE];
  const sections = ROUTE_IDS.map((id) => `## ${pageLabel(id)}\n\n${pageDescription(id)}\n\nURL: ${localeUrl(DEFAULT_LOCALE, id)}`);
  const lines = [
    '# inverdocs',
    '',
    dict.home.heroSubtitle,
    '',
    ...sections,
  ];
  return lines.join('\n') + '\n';
}
