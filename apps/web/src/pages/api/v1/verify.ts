import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { createDb, leads, verificationTokens } from '@inverdocs/database';
import { verifyEmailSchema } from '@inverdocs/validation';
import { hashToken } from '@inverdocs/security';

export const prerender = false;

function jsonResponse(body: unknown, status: number) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

export const POST: APIRoute = async ({ request }) => {
  const db = createDb(env.DB);

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const parsed = verifyEmailSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const tokenHash = await hashToken(parsed.data.token);
  const rows = await db
    .select()
    .from(verificationTokens)
    .where(eq(verificationTokens.tokenHash, tokenHash))
    .limit(1);
  const tokenRow = rows[0];

  if (!tokenRow || tokenRow.purpose !== 'email_verification') {
    return jsonResponse({ ok: false, error: 'invalid_or_expired' }, 400);
  }

  // Uso único, pero POST idempotente: si ya estaba usado (reintento de red),
  // se responde éxito sin volver a comprobar expiración — la acción ya ocurrió.
  const now = new Date();
  if (!tokenRow.usedAt && tokenRow.expiresAt.getTime() < now.getTime()) {
    return jsonResponse({ ok: false, error: 'invalid_or_expired' }, 400);
  }

  await db.update(leads).set({ emailVerifiedAt: now, updatedAt: now }).where(eq(leads.id, tokenRow.leadId));
  if (!tokenRow.usedAt) {
    await db.update(verificationTokens).set({ usedAt: now }).where(eq(verificationTokens.id, tokenRow.id));
  }

  return jsonResponse({ ok: true }, 200);
};
