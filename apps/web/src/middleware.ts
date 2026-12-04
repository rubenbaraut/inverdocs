import { defineMiddleware } from 'astro/middleware';

// Cabeceras de seguridad básicas (TECHNICAL_SPEC.md / known-issues.md:
// pendiente desde Fase 5, imprescindible antes de lanzamiento real).
//
// CSP permite 'unsafe-inline' en script/style a propósito: varias páginas
// (acceso anticipado, verificación) usan <script define:vars> inline de
// Astro; pasar a nonces es más infraestructura de la necesaria para esta
// fase de validación comercial. challenges.cloudflare.com se permite porque
// el widget real de Turnstile lo necesita.
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-src https://challenges.cloudflare.com",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
].join('; ');

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  response.headers.set('Content-Security-Policy', CSP);
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  response.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  return response;
});
