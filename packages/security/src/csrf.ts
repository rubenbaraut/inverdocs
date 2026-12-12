/**
 * Protección CSRF mínima para peticiones mutadoras autenticadas por cookie:
 * `Origin` está presente en toda petición same-site moderna, así que se
 * exige que coincida con el host de la petición — fail closed, si falta o
 * no coincide se rechaza. Compartida entre `apps/admin` (sesión de
 * Cloudflare Access) y `apps/web` (sesión propia), misma cookie, mismo
 * riesgo.
 */
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get('Origin');
  if (!origin) return false;
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}
