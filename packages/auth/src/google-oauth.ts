import { createRemoteJWKSet, jwtVerify } from 'jose';

/**
 * Google OAuth con Authorization Code + PKCE (sin cliente secreto expuesto
 * al navegador) y verificación del `id_token` (OIDC) mediante JWKS remoto
 * de Google — evita una llamada aparte al endpoint de userinfo, mismo
 * patrón que ya usa @inverdocs/security para los JWT de Cloudflare Access.
 * Solo se activa si `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET` están
 * configurados (ver docs/known-issues.md — pendiente de credenciales
 * reales del propietario); mientras no lo estén, las páginas ocultan el
 * botón "Continuar con Google".
 */
export interface GoogleOAuthConfig {
  clientId: string;
  clientSecret: string;
  redirectUri: string;
}

const GOOGLE_AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth';
const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token';
const GOOGLE_JWKS_URL = 'https://www.googleapis.com/oauth2/v3/certs';

let jwks: ReturnType<typeof createRemoteJWKSet> | undefined;
function getGoogleJwks() {
  if (!jwks) jwks = createRemoteJWKSet(new URL(GOOGLE_JWKS_URL));
  return jwks;
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function generatePkcePair(): { verifier: string; challenge: Promise<string> } {
  const verifier = toBase64Url(crypto.getRandomValues(new Uint8Array(32)));
  const challenge = crypto.subtle
    .digest('SHA-256', new TextEncoder().encode(verifier))
    .then((digest) => toBase64Url(new Uint8Array(digest)));
  return { verifier, challenge };
}

export async function buildGoogleAuthUrl(
  config: GoogleOAuthConfig,
  state: string,
  codeChallenge: string,
): Promise<string> {
  const params = new URLSearchParams({
    client_id: config.clientId,
    redirect_uri: config.redirectUri,
    response_type: 'code',
    scope: 'openid email',
    state,
    code_challenge: codeChallenge,
    code_challenge_method: 'S256',
  });
  return `${GOOGLE_AUTH_URL}?${params.toString()}`;
}

export interface GoogleIdentity {
  sub: string;
  email: string;
  emailVerified: boolean;
}

export async function exchangeGoogleCode(
  config: GoogleOAuthConfig,
  code: string,
  codeVerifier: string,
): Promise<GoogleIdentity | null> {
  try {
    const response = await fetch(GOOGLE_TOKEN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: config.clientId,
        client_secret: config.clientSecret,
        code,
        code_verifier: codeVerifier,
        grant_type: 'authorization_code',
        redirect_uri: config.redirectUri,
      }),
    });
    if (!response.ok) return null;
    const body = (await response.json()) as { id_token?: string };
    if (!body.id_token) return null;

    const { payload } = await jwtVerify(body.id_token, getGoogleJwks(), {
      issuer: ['https://accounts.google.com', 'accounts.google.com'],
      audience: config.clientId,
    });
    const sub = typeof payload.sub === 'string' ? payload.sub : undefined;
    const email = typeof payload.email === 'string' ? payload.email : undefined;
    if (!sub || !email) return null;
    return { sub, email, emailVerified: payload.email_verified === true };
  } catch {
    return null;
  }
}
