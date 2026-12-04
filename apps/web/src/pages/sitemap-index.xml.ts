import type { APIRoute } from 'astro';
import { LOCALES, SITE_URL } from '@inverdocs/i18n';

export const prerender = true;

export const GET: APIRoute = () => {
  const entries = LOCALES.map(
    (locale) => `  <sitemap><loc>${SITE_URL}/sitemap-${locale}.xml</loc></sitemap>`,
  ).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</sitemapindex>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
