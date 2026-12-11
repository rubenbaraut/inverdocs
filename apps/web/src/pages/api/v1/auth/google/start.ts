import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { generatePkcePair, buildGoogleAuthUrl } from '@inverdocs/auth';

export const prerender = false;

const OAUTH_STATE_COOKIE = '__oauth_state';
const OAUTH_VERIFIER_COOKIE = '__oauth_verifier';

export const GET: APIRoute = async ({ request, redirect }) => {
  if (!env.GOOGLE_CLIENT_ID || !env.GOOGLE_CLIENT_SECRET) {
    return new Response('Google OAuth no está configurado todavía.', { status: 503 });
  }

  const url = new URL(request.url);
  const redirectUri = `${url.origin}/api/v1/auth/google/callback`;
  const locale = url.searchParams.get('locale') ?? 'ca';
  // El state lleva el locale de vuelta (no es secreto; el CSRF lo protege
  // la parte aleatoria, comprobada contra la cookie en el callback).
  const state = `${crypto.randomUUID()}:${locale}`;
  const { verifier, challenge } = generatePkcePair();
  const codeChallenge = await challenge;

  const authUrl = await buildGoogleAuthUrl(
    { clientId: env.GOOGLE_CLIENT_ID, clientSecret: env.GOOGLE_CLIENT_SECRET, redirectUri },
    state,
    codeChallenge,
  );

  const response = redirect(authUrl, 302);
  // Cookies efímeras (5 min) solo para sobrevivir la ida y vuelta a Google;
  // no son la cookie de sesión.
  response.headers.append('Set-Cookie', `${OAUTH_STATE_COOKIE}=${state}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=300`);
  response.headers.append('Set-Cookie', `${OAUTH_VERIFIER_COOKIE}=${verifier}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=300`);
  return response;
};
