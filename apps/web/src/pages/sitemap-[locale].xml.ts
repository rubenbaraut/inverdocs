import type { APIRoute } from 'astro';
import { LOCALES, ROUTES, localeUrl, isLocale, type RouteId } from '@inverdocs/i18n';

export const prerender = true;

export function getStaticPaths() {
  return LOCALES.map((locale) => ({ params: { locale } }));
}

// Páginas transaccionales (/verify/...) y de API quedan fuera a propósito:
// no son contenido indexable, son de un solo uso o dinámicas por diseño.
export const GET: APIRoute = ({ params }) => {
  const { locale } = params as { locale: string };
  if (!isLocale(locale)) {
    return new Response('not found', { status: 404 });
  }
  const routeIds = Object.keys(ROUTES) as RouteId[];
  const urls = routeIds
    .map((routeId) => `  <url><loc>${localeUrl(locale, routeId)}</loc></url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
