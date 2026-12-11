import type { APIRoute } from 'astro';
import { generateTotpSecret, totpAuthUrl } from '@inverdocs/auth';
import { getCurrentSession } from '../../../../../lib/auth';

export const prerender = false;

function jsonResponse(body: unknown, status: number) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

// Genera un secreto nuevo sin persistirlo: solo se guarda (cifrado) cuando
// el usuario confirma con un código válido en /mfa/enable. Ver ese archivo
// para por qué devolver el secreto al cliente aquí es seguro.
export const POST: APIRoute = async ({ request }) => {
  const session = await getCurrentSession(request);
  if (!session) {
    return jsonResponse({ ok: false, error: 'unauthenticated' }, 401);
  }

  const secret = generateTotpSecret();
  return jsonResponse({ ok: true, secret, otpauthUrl: totpAuthUrl(secret, session.email) }, 200);
};
