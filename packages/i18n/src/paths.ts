import { LOCALES, DEFAULT_LOCALE, type Locale } from './locales';
import { ROUTES, type RouteId } from './routes';

// TODO(fase futura): si surge más configuración compartida real (precios,
// sectores...), valorar extraerla junto con esto a un packages/config — por
// ahora una sola constante no justifica crear un paquete nuevo.
export const SITE_URL = 'https://inverdocs.com';

// Interruptor único de indexabilidad (Fase 7 / TECHNICAL_SPEC.md "SEO y
// GEO"). Mientras sea `false`, cada página fuerza `noindex,nofollow` y
// `robots.txt` deniega todo rastreo, sin importar que sitemap/JSON-LD/llms.txt
// ya existan y sean correctos: son infraestructura lista para el lanzamiento,
// no un anuncio de que el sitio ya es indexable. Según
// IMPLEMENTATION_PLAN.md ("Gate de producción"), solo se pone a `true` tras
// aprobación legal y técnica explícita del propietario — nunca por
// iniciativa propia.
export const SITE_INDEXABLE = false;

export function localePath(locale: Locale, routeId: RouteId): string {
  const slug = ROUTES[routeId][locale];
  return slug ? `/${locale}/${slug}/` : `/${locale}/`;
}

export function localeUrl(locale: Locale, routeId: RouteId): string {
  return `${SITE_URL}${localePath(locale, routeId)}`;
}

export interface Alternate {
  locale: Locale;
  href: string;
}

// Para hreflang recíproco + canonical autorreferencial (TECHNICAL_SPEC.md).
export function getAlternates(routeId: RouteId): Alternate[] {
  return LOCALES.map((locale) => ({ locale, href: localeUrl(locale, routeId) }));
}

export function getCanonical(locale: Locale, routeId: RouteId): string {
  return localeUrl(locale, routeId);
}

export function getXDefault(routeId: RouteId): string {
  return localeUrl(DEFAULT_LOCALE, routeId);
}
