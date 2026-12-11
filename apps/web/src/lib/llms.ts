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
    'topic-patrimonio': dict.topics.patrimonio.name,
    'topic-calendario': dict.topics.calendario.name,
    'topic-inmobiliario': dict.topics.inmobiliario.name,
    'topic-libertad-financiera': dict.topics.libertadFinanciera.name,
    'topic-documentos': dict.topics.documentos.name,
    'topic-automatizacion': dict.topics.automatizacion.name,
    'early-access': dict.earlyAccess.title,
    security: dict.security.title,
    about: dict.about.title,
    contact: dict.contact.title,
    demo: dict.demo.title,
    'legal-notice': dict.legalNotice.title,
    privacy: dict.privacyPolicy.title,
    // Excluidas de llms.txt (ver EXCLUDED_FROM_LLMS); solo para que el tipo cierre.
    login: '',
    register: '',
    'forgot-password': '',
  };
  return labels[routeId];
}

function pageDescription(routeId: RouteId): string {
  const dict = dictionaries[DEFAULT_LOCALE];
  const descriptions: Record<RouteId, string> = {
    home: dict.home.heroSubtitle,
    'topic-patrimonio': dict.topics.patrimonio.intro,
    'topic-calendario': dict.topics.calendario.intro,
    'topic-inmobiliario': dict.topics.inmobiliario.intro,
    'topic-libertad-financiera': dict.topics.libertadFinanciera.intro,
    'topic-documentos': dict.topics.documentos.intro,
    'topic-automatizacion': dict.topics.automatizacion.intro,
    'early-access': dict.earlyAccess.intro,
    security: dict.security.intro,
    about: dict.about.body,
    contact: dict.contact.intro,
    demo: dict.demo.intro,
    'legal-notice': dict.legalNotice.sections[0]?.body ?? dict.legalNotice.title,
    privacy: dict.privacyPolicy.sections[0]?.body ?? dict.privacyPolicy.title,
    login: '',
    register: '',
    'forgot-password': '',
  };
  return descriptions[routeId];
}

// Las páginas legales quedan fuera a propósito: no son contenido de
// producto, son avisos legales (y hoy, además, borradores sin identidad
// confirmada — ver packages/i18n/src/legal.ts).
const EXCLUDED_FROM_LLMS: RouteId[] = ['legal-notice', 'privacy', 'login', 'register', 'forgot-password'];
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
