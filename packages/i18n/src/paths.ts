import { LOCALES, DEFAULT_LOCALE, type Locale } from './locales';
import { ROUTES, type RouteId } from './routes';

// TODO(fase futura): si surge más configuración compartida real (precios,
// sectores...), valorar extraerla junto con esto a un packages/config — por
// ahora una sola constante no justifica crear un paquete nuevo.
export const SITE_URL = 'https://inverdocs.com';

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
