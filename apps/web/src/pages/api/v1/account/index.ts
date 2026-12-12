import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { createDb, users, authEvents } from '@inverdocs/database';
import { deleteAccountSchema } from '@inverdocs/validation';
import { verifyPassword, revokeAllUserSessions, clearSessionCookieHeader } from '@inverdocs/auth';
import { getCurrentSession } from '../../../../lib/auth';
import { logAudit } from '../../../../lib/audit';
import { purgeUserData } from '../../../../lib/account';

export const prerender = false;

function jsonResponse(body: unknown, status: number, headers?: Record<string, string>) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...headers } });
}

/** Borrado definitivo inmediato ("opción anticipada", DECISIONES.md bloque 7): sin esperar los 30 días de recuperación, a petición explícita y reconfirmada con la contraseña. Irreversible. */
export const DELETE: APIRoute = async ({ request }) => {
  const session = await getCurrentSession(request);
  if (!session) {
    return jsonResponse({ ok: false, error: 'unauthenticated' }, 401);
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const parsed = deleteAccountSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const db = createDb(env.DB);
  const rows = await db.select().from(users).where(eq(users.id, session.userId)).limit(1);
  const user = rows[0];
  if (!user || !user.passwordHash || !(await verifyPassword(parsed.data.password, user.passwordHash))) {
    return jsonResponse({ ok: false, error: 'invalid_credentials' }, 401);
  }

  await revokeAllUserSessions(env.SESSION, session.userId);
  await db.insert(authEvents).values({ id: crypto.randomUUID(), userId: session.userId, email: session.email, event: 'account_deleted' });
  await logAudit(db, { actorEmail: session.email, action: 'account_deleted', targetType: 'user', targetId: session.userId });
  await purgeUserData(db, env.DOCUMENTS, session.userId);

  return jsonResponse({ ok: true }, 200, { 'Set-Cookie': clearSessionCookieHeader() });
};
