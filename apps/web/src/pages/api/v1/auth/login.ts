import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { createDb, users, authEvents, type UserRole } from '@inverdocs/database';
import { loginSchema } from '@inverdocs/validation';
import { checkRateLimit } from '@inverdocs/security';
import { verifyPassword, verifyTotpCode, decryptField, importFieldKey, createSession, sessionCookieHeader, isPastRecoveryWindow } from '@inverdocs/auth';
import { purgeUserData } from '../../../../lib/account';
import { logAudit } from '../../../../lib/audit';

export const prerender = false;

const MINUTE = 60_000;

function jsonResponse(body: unknown, status: number, headers?: Record<string, string>) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...headers } });
}

export const POST: APIRoute = async ({ request }) => {
  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  const db = createDb(env.DB);

  // Fuerza bruta: límite por IP y por email (DECISIONES.md bloque 7).
  const rateIp = await checkRateLimit(db, { scope: 'auth-login:ip', key: ip, limit: 10, windowMs: MINUTE });
  if (!rateIp.allowed) {
    return jsonResponse({ ok: false, error: 'rate_limited' }, 429);
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const parsed = loginSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const { email, password, mfaCode } = parsed.data;

  const rateEmail = await checkRateLimit(db, { scope: 'auth-login:email', key: email, limit: 10, windowMs: MINUTE });
  if (!rateEmail.allowed) {
    return jsonResponse({ ok: false, error: 'rate_limited' }, 429);
  }

  const rows = await db.select().from(users).where(eq(users.email, email)).limit(1);
  const user = rows[0];

  const genericFail = async () => {
    await db.insert(authEvents).values({ id: crypto.randomUUID(), userId: user?.id, email, event: 'login_failed', ip });
    // Mismo error para "no existe" y "contraseña incorrecta": no se revela cuál.
    return jsonResponse({ ok: false, error: 'invalid_credentials' }, 401);
  };

  if (!user || !user.passwordHash) {
    return genericFail();
  }

  const passwordOk = await verifyPassword(password, user.passwordHash);
  if (!passwordOk) {
    return genericFail();
  }

  // Baja de cuenta con recuperación de 30 días (DECISIONES.md bloque 7): la
  // contraseña correcta ya se ha comprobado, así que reactivar o purgar
  // aquí es seguro — un intento ajeno nunca llega hasta este punto.
  if (user.disabledAt) {
    if (isPastRecoveryWindow(user.disabledAt, new Date())) {
      await purgeUserData(db, env.DOCUMENTS, user.id);
      await db.insert(authEvents).values({ id: crypto.randomUUID(), email, event: 'account_purged_past_recovery' });
      return genericFail();
    }
    await db.update(users).set({ disabledAt: null, updatedAt: new Date() }).where(eq(users.id, user.id));
    await logAudit(db, { actorUserId: user.id, actorEmail: user.email, action: 'account_reactivated', targetType: 'user', targetId: user.id });
  }

  if (user.mfaEnabledAt && user.mfaSecretEncrypted) {
    if (!env.MFA_ENCRYPTION_KEY) {
      return jsonResponse({ ok: false, error: 'mfa_not_configured' }, 503);
    }
    if (!mfaCode) {
      return jsonResponse({ ok: false, error: 'mfa_required' }, 401);
    }
    const key = await importFieldKey(env.MFA_ENCRYPTION_KEY);
    const secret = await decryptField(key, user.mfaSecretEncrypted);
    const mfaOk = await verifyTotpCode(secret, mfaCode);
    if (!mfaOk) {
      await db.insert(authEvents).values({ id: crypto.randomUUID(), userId: user.id, email, event: 'mfa_failed', ip });
      return jsonResponse({ ok: false, error: 'mfa_invalid' }, 401);
    }
  }

  if (!user.emailVerifiedAt) {
    return jsonResponse({ ok: false, error: 'email_not_verified' }, 403);
  }

  const token = await createSession(env.SESSION, {
    userId: user.id,
    email: user.email,
    role: user.role as UserRole,
    createdAt: Date.now(),
  });
  await db.insert(authEvents).values({ id: crypto.randomUUID(), userId: user.id, email, event: 'login_success', ip });

  return jsonResponse({ ok: true, role: user.role }, 200, { 'Set-Cookie': sessionCookieHeader(token) });
};
