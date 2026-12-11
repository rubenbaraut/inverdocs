import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { createDb, users, authEvents } from '@inverdocs/database';
import { mfaDisableSchema } from '@inverdocs/validation';
import { verifyPassword } from '@inverdocs/auth';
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
  // MFA obligatorio para el propietario (DECISIONES.md bloque 1): no se
  // puede desactivar desde este endpoint, solo el propio código TOTP
  // demuestra que sigue teniéndolo configurado correctamente.
  if (session.role === 'owner') {
    return jsonResponse({ ok: false, error: 'mfa_required_for_role' }, 403);
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const parsed = mfaDisableSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const db = createDb(env.DB);
  const rows = await db.select().from(users).where(eq(users.id, session.userId)).limit(1);
  const user = rows[0];
  if (!user || !user.passwordHash || !(await verifyPassword(parsed.data.password, user.passwordHash))) {
    return jsonResponse({ ok: false, error: 'invalid_credentials' }, 401);
  }

  const now = new Date();
  await db.update(users).set({ mfaSecretEncrypted: null, mfaEnabledAt: null, updatedAt: now }).where(eq(users.id, session.userId));
  await db.insert(authEvents).values({ id: crypto.randomUUID(), userId: session.userId, email: session.email, event: 'mfa_disabled' });

  return jsonResponse({ ok: true }, 200);
};
