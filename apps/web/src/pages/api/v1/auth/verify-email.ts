import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { createDb, users, userTokens } from '@inverdocs/database';
import { verifyUserEmailSchema } from '@inverdocs/validation';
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

  const parsed = verifyUserEmailSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const tokenHash = await hashToken(parsed.data.token);
  const rows = await db.select().from(userTokens).where(eq(userTokens.tokenHash, tokenHash)).limit(1);
  const tokenRow = rows[0];

  if (!tokenRow || tokenRow.purpose !== 'email_verification') {
    return jsonResponse({ ok: false, error: 'invalid_or_expired' }, 400);
  }

  const now = new Date();
  if (!tokenRow.usedAt && tokenRow.expiresAt.getTime() < now.getTime()) {
    return jsonResponse({ ok: false, error: 'invalid_or_expired' }, 400);
  }

  await db.update(users).set({ emailVerifiedAt: now, updatedAt: now }).where(eq(users.id, tokenRow.userId));
  if (!tokenRow.usedAt) {
    await db.update(userTokens).set({ usedAt: now }).where(eq(userTokens.id, tokenRow.id));
  }

  return jsonResponse({ ok: true }, 200);
};
