import { createRemoteJWKSet, jwtVerify } from 'jose';

export interface AccessIdentity {
  email: string;
}

export interface AccessVerifyConfig {
  /** Dominio del equipo en Zero Trust, p.ej. "rubenbaraut.cloudflareaccess.com". */
  teamDomain: string;
  /** AUD tag de la aplicación Access (Zero Trust > Access > Applications). */
  audience: string;
}

// Un JWKS remoto por team domain, cacheado por el propio `jose` entre
// peticiones del mismo Worker (fail closed si no se puede resolver).
const jwksCache = new Map<string, ReturnType<typeof createRemoteJWKSet>>();

function getJwks(teamDomain: string) {
  let jwks = jwksCache.get(teamDomain);
  if (!jwks) {
    jwks = createRemoteJWKSet(new URL(`https://${teamDomain}/cdn-cgi/access/certs`));
    jwksCache.set(teamDomain, jwks);
  }
  return jwks;
}

/**
 * Valida el JWT que Cloudflare Access inyecta en `Cf-Access-Jwt-Assertion`
 * (firma, issuer, audience, exp) y devuelve la identidad verificada.
 * Fail closed: cualquier fallo devuelve `null`, nunca una identidad por
 * defecto (TECHNICAL_SPEC.md: "validación JWT firma/issuer/audience/exp/
 * identidad en cada endpoint, fail closed").
 */
export async function verifyAccessRequest(
  request: Request,
  config: AccessVerifyConfig,
): Promise<AccessIdentity | null> {
  const token = request.headers.get('Cf-Access-Jwt-Assertion');
  if (!token) return null;

  try {
    const jwks = getJwks(config.teamDomain);
    const { payload } = await jwtVerify(token, jwks, {
      issuer: `https://${config.teamDomain}`,
      audience: config.audience,
    });
    const email = typeof payload.email === 'string' ? payload.email : undefined;
    if (!email) return null;
    return { email };
  } catch {
    return null;
  }
}
