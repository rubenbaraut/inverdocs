import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { createDb, leads, leadAttributions, verificationTokens, emailDeliveries } from '@inverdocs/database';
import { createLeadSchema } from '@inverdocs/validation';
import { verifyTurnstileToken, checkRateLimit, generateOpaqueToken, hashToken } from '@inverdocs/security';
import { createEmailProvider, renderVerificationEmail, renderAdminNotificationEmail } from '@inverdocs/email';
import type { Locale } from '@inverdocs/i18n';

export const prerender = false;

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;

function jsonResponse(body: unknown, status: number) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export const POST: APIRoute = async ({ request }) => {
  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  const db = createDb(env.DB);

  // Límite de tasa (hipótesis, TECHNICAL_SPEC.md): 5/min/IP en alta de leads.
  const rate = await checkRateLimit(db, { scope: 'leads:ip', key: ip, limit: 5, windowMs: MINUTE });
  if (!rate.allowed) {
    return jsonResponse({ ok: false, error: 'rate_limited' }, 429);
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const parsed = createLeadSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const input = parsed.data;

  // Turnstile server-side, fail closed: sin secreto configurado, no se acepta
  // ningún lead (ver docs/known-issues.md — pendiente de producción).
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

  const leadId = crypto.randomUUID();
  const now = new Date();

  const insertResult = await db
    .insert(leads)
    .values({
      id: leadId,
      email: input.email,
      // Ya no hay sectores B2B (pivote 2026-12-11): valor fijo para no
      // forzar una migración de la columna NOT NULL `sector`.
      sector: 'personal',
      locale: input.locale,
      status: 'new',
      createdAt: now,
      updatedAt: now,
    })
    .onConflictDoNothing({ target: leads.email });

  const wasInserted = (insertResult.meta?.changes ?? 0) > 0;

  // Respuesta genérica ante duplicado: no se revela si el email ya existía
  // (TECHNICAL_SPEC.md). Solo en alta real se registra atribución, se emite
  // token de verificación y se envía el correo.
  if (wasInserted) {
    if (input.attribution && Object.values(input.attribution).some((v) => v)) {
      await db.insert(leadAttributions).values({
        id: crypto.randomUUID(),
        leadId,
        touchType: 'first',
        utmSource: input.attribution.utmSource,
        utmMedium: input.attribution.utmMedium,
        utmCampaign: input.attribution.utmCampaign,
        utmContent: input.attribution.utmContent,
        utmTerm: input.attribution.utmTerm,
        landing: input.attribution.landing,
        gclid: input.attribution.gclid,
      });
    }

    const token = generateOpaqueToken();
    const tokenHash = await hashToken(token);
    await db.insert(verificationTokens).values({
      id: crypto.randomUUID(),
      leadId,
      tokenHash,
      purpose: 'email_verification',
      expiresAt: new Date(now.getTime() + DAY),
    });

    const siteUrl = env.SITE_URL ?? 'https://inverdocs.com';
    const verifyUrl = `${siteUrl}/${input.locale}/verify/${token}`;
    const emailContent = renderVerificationEmail(input.locale as Locale, verifyUrl);
    const provider = createEmailProvider(env);

    const deliveryId = crypto.randomUUID();
    try {
      const sendResult = await provider.send({ to: input.email, ...emailContent });
      await db.insert(emailDeliveries).values({
        id: deliveryId,
        leadId,
        kind: 'verification',
        status: sendResult.ok ? 'sent' : 'failed',
        providerMessageId: sendResult.ok ? sendResult.providerMessageId : undefined,
        error: sendResult.ok ? undefined : sendResult.error,
      });
    } catch (err) {
      // El lead ya está persistido aunque el envío falle (TECHNICAL_SPEC.md:
      // "Persistir lead aunque email falle").
      await db.insert(emailDeliveries).values({
        id: deliveryId,
        leadId,
        kind: 'verification',
        status: 'failed',
        error: err instanceof Error ? err.message : 'unknown_error',
      });
    }

    // Aviso al propietario (Fase 7): best-effort, nunca bloquea ni revierte
    // el alta del lead si falla o si no hay email de aviso configurado.
    if (env.ADMIN_NOTIFY_EMAIL) {
      const notificationId = crypto.randomUUID();
      const adminUrl = 'https://admin.inverdocs.com/';
      const notifyContent = renderAdminNotificationEmail({
        email: input.email,
        sector: 'personal',
        locale: input.locale,
        adminUrl,
      });
      try {
        const notifyResult = await provider.send({ to: env.ADMIN_NOTIFY_EMAIL, ...notifyContent });
        await db.insert(emailDeliveries).values({
          id: notificationId,
          leadId,
          kind: 'admin_notification',
          status: notifyResult.ok ? 'sent' : 'failed',
          providerMessageId: notifyResult.ok ? notifyResult.providerMessageId : undefined,
          error: notifyResult.ok ? undefined : notifyResult.error,
        });
      } catch (err) {
        await db.insert(emailDeliveries).values({
          id: notificationId,
          leadId,
          kind: 'admin_notification',
          status: 'failed',
          error: err instanceof Error ? err.message : 'unknown_error',
        });
      }
    }
  }

  return jsonResponse({ ok: true }, 200);
};
