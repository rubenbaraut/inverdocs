import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { sql, eq } from 'drizzle-orm';
import { createDb, users, userTokens, authEvents, collaboratorAttributionCodes } from '@inverdocs/database';
import { registerSchema } from '@inverdocs/validation';
import { verifyTurnstileToken, checkRateLimit, generateOpaqueToken, hashToken } from '@inverdocs/security';
import { hashPassword, isEmailAllowlisted } from '@inverdocs/auth';
import { createEmailProvider, renderUserVerificationEmail } from '@inverdocs/email';
import type { Locale } from '@inverdocs/i18n';

export const prerender = false;

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;

function jsonResponse(body: unknown, status: number) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

export const POST: APIRoute = async ({ request }) => {
  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  const db = createDb(env.DB);

  const rate = await checkRateLimit(db, { scope: 'auth-register:ip', key: ip, limit: 5, windowMs: MINUTE });
  if (!rate.allowed) {
    return jsonResponse({ ok: false, error: 'rate_limited' }, 429);
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const parsed = registerSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const input = parsed.data;

  if (!env.TURNSTILE_SECRET_KEY) {
    return jsonResponse({ ok: false, error: 'turnstile_not_configured' }, 503);
  }
  const turnstile = await verifyTurnstileToken({
    secretKey: env.TURNSTILE_SECRET_KEY,
    token: input.turnstileToken,
    remoteIp: ip,
  });
  if (!turnstile.success) {
    return jsonResponse({ ok: false, error: 'turnstile_failed' }, 403);
  }

  // Registro público cerrado (DECISIONES.md bloque 1): solo allowlist,
  // salvo que el flag temporal REGISTRATION_OPEN esté activo.
  const registrationOpen = env.REGISTRATION_OPEN === 'true';
  if (!registrationOpen && !(await isEmailAllowlisted(db, input.email))) {
    await db.insert(authEvents).values({ id: crypto.randomUUID(), email: input.email, event: 'register_not_allowlisted', ip });
    return jsonResponse({ ok: false, error: 'not_allowlisted' }, 403);
  }

  const userId = crypto.randomUUID();
  const now = new Date();
  const passwordHash = await hashPassword(input.password);

  // El primer usuario creado en todo el sistema es el propietario (app
  // personal de un único propietario en esta primera versión; colaboradores
  // con otros roles llegan en la Fase 8).
  const existingCount = await db.select({ count: sql<number>`count(*)` }).from(users);
  const role = Number(existingCount[0]?.count ?? 0) === 0 ? 'owner' : 'user';

  // Atribución transparente (DECISIONES.md bloque 4): el código solo se
  // guarda si corresponde a un enlace de captación real ya existente, nunca
  // uno inventado por el cliente.
  let referredByCollaboratorCode: string | undefined;
  if (input.referralCode) {
    const codeRows = await db.select({ code: collaboratorAttributionCodes.code }).from(collaboratorAttributionCodes).where(eq(collaboratorAttributionCodes.code, input.referralCode)).limit(1);
    if (codeRows.length > 0) referredByCollaboratorCode = codeRows[0].code;
  }

  const insertResult = await db
    .insert(users)
    .values({ id: userId, email: input.email, passwordHash, role, referredByCollaboratorCode, createdAt: now, updatedAt: now })
    .onConflictDoNothing({ target: users.email });

  const wasInserted = (insertResult.meta?.changes ?? 0) > 0;

  // Respuesta genérica ante duplicado, igual que en el alta de leads: no se
  // revela si el email ya tenía cuenta.
  if (wasInserted) {
    await db.insert(authEvents).values({ id: crypto.randomUUID(), userId, email: input.email, event: 'register', ip });

    const token = generateOpaqueToken();
    const tokenHash = await hashToken(token);
    await db.insert(userTokens).values({
      id: crypto.randomUUID(),
      userId,
      tokenHash,
      purpose: 'email_verification',
      expiresAt: new Date(now.getTime() + DAY),
    });

    const siteUrl = env.SITE_URL ?? 'https://inverdocs.com';
    const verifyUrl = `${siteUrl}/${input.locale}/verify-account/${token}`;
    const emailContent = renderUserVerificationEmail(input.locale as Locale, verifyUrl);
    const provider = createEmailProvider(env);
    try {
      await provider.send({ to: input.email, ...emailContent });
    } catch {
      // El usuario ya está persistido aunque el envío falle; puede pedir
      // reenvío (mismo criterio que el alta de leads).
    }
  }

  return jsonResponse({ ok: true }, 200);
};
