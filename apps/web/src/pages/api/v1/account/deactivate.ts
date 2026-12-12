import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { createDb, users, authEvents } from '@inverdocs/database';
import { deactivateAccountSchema } from '@inverdocs/validation';
import { verifyPassword, revokeAllUserSessions } from '@inverdocs/auth';
import { getCurrentSession } from '../../../../lib/auth';
import { logAudit } from '../../../../lib/audit';

export const prerender = false;

function jsonResponse(body: unknown, status: number) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

/**
 * Baja de cuenta con recuperación de 30 días (DECISIONES.md bloque 7):
 * marca `disabledAt` y revoca toda sesión activa, pero no borra ningún
 * dato todavía — la reactivación ocurre sola si el usuario vuelve a
 * iniciar sesión con su contraseña dentro de la ventana (ver
 * `apps/web/src/pages/api/v1/auth/login.ts`).
 */
export const POST: APIRoute = async ({ request }) => {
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
  const parsed = deactivateAccountSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const db = createDb(env.DB);
  const rows = await db.select().from(users).where(eq(users.id, session.userId)).limit(1);
  const user = rows[0];
  if (!user || !user.passwordHash || !(await verifyPassword(parsed.data.password, user.passwordHash))) {
    return jsonResponse({ ok: false, error: 'invalid_credentials' }, 401);
  }

  await db.update(users).set({ disabledAt: new Date(), updatedAt: new Date() }).where(eq(users.id, session.userId));
  await revokeAllUserSessions(env.SESSION, session.userId);
  await db.insert(authEvents).values({ id: crypto.randomUUID(), userId: session.userId, email: session.email, event: 'account_deactivated' });
  await logAudit(db, { actorUserId: session.userId, actorEmail: session.email, action: 'account_deactivated', targetType: 'user', targetId: session.userId });

  return jsonResponse({ ok: true }, 200);
};
