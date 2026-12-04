import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq, isNull } from 'drizzle-orm';
import { createDb, leads, verificationTokens } from '@inverdocs/database';
import { resendVerificationSchema } from '@inverdocs/validation';
import { checkRateLimit, generateOpaqueToken, hashToken } from '@inverdocs/security';
import { createEmailProvider, renderVerificationEmail } from '@inverdocs/email';
import type { Locale } from '@inverdocs/i18n';

export const prerender = false;

const HOUR = 60 * 60_000;
const DAY = 24 * HOUR;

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

  const parsed = resendVerificationSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const email = parsed.data.email;

  // 3/h/email (hipótesis, TECHNICAL_SPEC.md). Clave por email, no por IP: es
  // el propio destinatario el que se protege de spam de reenvíos.
  const rate = await checkRateLimit(db, { scope: 'verify-resend:email', key: email, limit: 3, windowMs: HOUR });
  if (!rate.allowed) {
    return jsonResponse({ ok: true }, 200); // genérico: no revela si el email existe ni el límite
  }

  const rows = await db.select().from(leads).where(eq(leads.email, email)).limit(1);
  const lead = rows[0];

  if (lead && !lead.emailVerifiedAt) {
    // Reenvío invalida anteriores (TECHNICAL_SPEC.md).
    await db
      .update(verificationTokens)
      .set({ usedAt: new Date() })
      .where(
        and(
          eq(verificationTokens.leadId, lead.id),
          eq(verificationTokens.purpose, 'email_verification'),
          isNull(verificationTokens.usedAt),
        ),
      );

    const token = generateOpaqueToken();
    const tokenHash = await hashToken(token);
    await db.insert(verificationTokens).values({
      id: crypto.randomUUID(),
      leadId: lead.id,
      tokenHash,
      purpose: 'email_verification',
      expiresAt: new Date(Date.now() + DAY),
    });

    const siteUrl = env.SITE_URL ?? 'https://inverdocs.com';
    const verifyUrl = `${siteUrl}/${lead.locale}/verify/${token}`;
    const emailContent = renderVerificationEmail(lead.locale as Locale, verifyUrl);
    const provider = createEmailProvider(env);
    try {
      await provider.send({ to: email, ...emailContent });
    } catch {
      // No bloquea la respuesta genérica; el lead sigue existiendo.
    }
  }

  // Siempre la misma respuesta: no se revela si el email existe, ya estaba
  // verificado, o se ha reenviado de verdad.
  return jsonResponse({ ok: true }, 200);
};
