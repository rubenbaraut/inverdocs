import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { createDb, users, userTokens, authEvents } from '@inverdocs/database';
import { resetPasswordSchema } from '@inverdocs/validation';
import { hashToken } from '@inverdocs/security';
import { hashPassword, revokeAllUserSessions } from '@inverdocs/auth';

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

  const parsed = resetPasswordSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const tokenHash = await hashToken(parsed.data.token);
  const rows = await db.select().from(userTokens).where(eq(userTokens.tokenHash, tokenHash)).limit(1);
  const tokenRow = rows[0];

  if (!tokenRow || tokenRow.purpose !== 'password_reset' || tokenRow.usedAt) {
    return jsonResponse({ ok: false, error: 'invalid_or_expired' }, 400);
  }
  const now = new Date();
  if (tokenRow.expiresAt.getTime() < now.getTime()) {
    return jsonResponse({ ok: false, error: 'invalid_or_expired' }, 400);
  }

  const passwordHash = await hashPassword(parsed.data.password);
  await db.update(users).set({ passwordHash, updatedAt: now }).where(eq(users.id, tokenRow.userId));
  await db.update(userTokens).set({ usedAt: now }).where(eq(userTokens.id, tokenRow.id));

  // Cambiar la contraseña revoca todas las sesiones activas (un atacante
  // con una sesión robada pierde el acceso en el momento del cambio).
  await revokeAllUserSessions(env.SESSION, tokenRow.userId);

  const userRows = await db.select().from(users).where(eq(users.id, tokenRow.userId)).limit(1);
  if (userRows[0]) {
    await db.insert(authEvents).values({
      id: crypto.randomUUID(),
      userId: tokenRow.userId,
      email: userRows[0].email,
      event: 'password_reset',
    });
  }

  return jsonResponse({ ok: true }, 200);
};
