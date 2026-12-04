/**
 * Protección CSRF mínima para los endpoints mutadores del panel: la sesión
 * de Cloudflare Access vive en una cookie, que el navegador adjuntaría
 * igualmente en una petición cross-site maliciosa. Se exige que `Origin`
 * (presente en toda petición same-site moderna) coincida con el host de la
 * petición — fail closed: si falta o no coincide, se rechaza.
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
