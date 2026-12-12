import { defineMiddleware } from 'astro/middleware';
import { isSameOrigin } from '@inverdocs/security';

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

// Rutas del playground funcional: expedientes de prueba identificados solo
// por un token en la URL — igual trato que verify/[token] (no-store, noindex)
// pero además cubre /d/:token, que vive fuera del prefijo de idioma.
const PLAYGROUND_PATH = /^\/[a-z]{2}\/playground\/|^\/d\//;

// Fase 2 (auth): área privada tras sesión (/app/*) y páginas transaccionales
// con token de un solo uso (verificación de cuenta, restablecer contraseña)
// — mismo trato que el resto de rutas sensibles: sin caché, sin indexar.
const PRIVATE_PATH = /^\/[a-z]{2}\/app(\/|$)|^\/[a-z]{2}\/(verify-account|reset-password)\//;

const SAFE_METHODS = new Set(['GET', 'HEAD']);

export const onRequest = defineMiddleware(async (context, next) => {
  // CSRF (DECISIONES.md bloque 7): la cookie de sesión propia viajaría
  // igual en una petición cross-site; se exige same-origin en toda
  // mutación de la API — mismo criterio que apps/admin, fail closed.
  if (context.url.pathname.startsWith('/api/') && !SAFE_METHODS.has(context.request.method) && !isSameOrigin(context.request)) {
    return new Response(JSON.stringify({ ok: false, error: 'invalid_origin' }), { status: 403, headers: { 'Content-Type': 'application/json' } });
  }

  const response = await next();
  response.headers.set('Content-Security-Policy', CSP);
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  response.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  if (PLAYGROUND_PATH.test(context.url.pathname) || PRIVATE_PATH.test(context.url.pathname)) {
    response.headers.set('Cache-Control', 'no-store');
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }
  return response;
});
