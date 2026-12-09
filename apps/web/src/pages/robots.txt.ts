import type { APIRoute } from 'astro';
import { SITE_INDEXABLE, SITE_URL } from '@inverdocs/i18n';

export const prerender = true;

// TECHNICAL_SPEC.md: permitir Googlebot/Bingbot/OAI-SearchBot/ChatGPT-User/
// Claude-SearchBot/Claude-User/PerplexityBot; bloquear GPTBot/ClaudeBot/
// Google-Extended (entrenamiento). Mientras SITE_INDEXABLE sea false
// (prelanzamiento, ver packages/i18n/src/paths.ts), se deniega todo
// rastreo — coherente con el <meta name="robots"> de cada página.
const ALLOWED_CRAWLERS = [
  'Googlebot',
  'Bingbot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
];
const TRAINING_CRAWLERS = ['GPTBot', 'ClaudeBot', 'Google-Extended'];

function body(): string {
  if (!SITE_INDEXABLE) {
    return `User-agent: *\nDisallow: /\n`;
  }
  // /d/ y /*/playground/ son expedientes de prueba identificados solo por
  // token: defensa en profundidad además del noindex/no-store por middleware.
  const lines: string[] = [];
  for (const bot of ALLOWED_CRAWLERS) {
    lines.push(`User-agent: ${bot}`, 'Allow: /', 'Disallow: /api/', 'Disallow: /d/', 'Disallow: /*/playground/', '');
  }
  for (const bot of TRAINING_CRAWLERS) {
    lines.push(`User-agent: ${bot}`, 'Disallow: /', '');
  }
  lines.push(
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    'Disallow: /d/',
    'Disallow: /*/playground/',
    '',
    `Sitemap: ${SITE_URL}/sitemap-index.xml`,
  );
  return lines.join('\n') + '\n';
}

export const GET: APIRoute = () =>
  new Response(body(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
