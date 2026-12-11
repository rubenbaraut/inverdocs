import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { createDb, users, authEvents } from '@inverdocs/database';
import { mfaEnableSchema } from '@inverdocs/validation';
import { verifyTotpCode, encryptField, importFieldKey } from '@inverdocs/auth';
import { getCurrentSession } from '../../../../../lib/auth';

export const prerender = false;

function jsonResponse(body: unknown, status: number) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

export const POST: APIRoute = async ({ request }) => {
  const session = await getCurrentSession(request);
  if (!session) {
    return jsonResponse({ ok: false, error: 'unauthenticated' }, 401);
  }
  if (!env.MFA_ENCRYPTION_KEY) {
    return jsonResponse({ ok: false, error: 'mfa_not_configured' }, 503);
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const parsed = mfaEnableSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const codeOk = await verifyTotpCode(parsed.data.secret, parsed.data.code);
  if (!codeOk) {
    return jsonResponse({ ok: false, error: 'invalid_code' }, 400);
  }

  const key = await importFieldKey(env.MFA_ENCRYPTION_KEY);
  const encrypted = await encryptField(key, parsed.data.secret);
  const db = createDb(env.DB);
  const now = new Date();
  await db
    .update(users)
    .set({ mfaSecretEncrypted: encrypted, mfaEnabledAt: now, updatedAt: now })
    .where(eq(users.id, session.userId));
  await db.insert(authEvents).values({ id: crypto.randomUUID(), userId: session.userId, email: session.email, event: 'mfa_enabled' });

  return jsonResponse({ ok: true }, 200);
};
