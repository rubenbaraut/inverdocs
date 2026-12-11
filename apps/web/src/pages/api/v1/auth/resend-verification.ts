import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq, isNull } from 'drizzle-orm';
import { createDb, users, userTokens } from '@inverdocs/database';
import { resendUserVerificationSchema } from '@inverdocs/validation';
import { checkRateLimit, generateOpaqueToken, hashToken } from '@inverdocs/security';
import { createEmailProvider, renderUserVerificationEmail } from '@inverdocs/email';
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

  const parsed = resendUserVerificationSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const { email, locale } = parsed.data;

  const rate = await checkRateLimit(db, { scope: 'auth-verify-resend:email', key: email, limit: 3, windowMs: HOUR });
  if (!rate.allowed) {
    return jsonResponse({ ok: true }, 200); // genérico: no revela si el email existe ni el límite
  }

  const rows = await db.select().from(users).where(eq(users.email, email)).limit(1);
  const user = rows[0];

  if (user && !user.emailVerifiedAt) {
    await db
      .update(userTokens)
      .set({ usedAt: new Date() })
      .where(and(eq(userTokens.userId, user.id), eq(userTokens.purpose, 'email_verification'), isNull(userTokens.usedAt)));

    const token = generateOpaqueToken();
    const tokenHash = await hashToken(token);
    await db.insert(userTokens).values({
      id: crypto.randomUUID(),
      userId: user.id,
      tokenHash,
      purpose: 'email_verification',
      expiresAt: new Date(Date.now() + DAY),
    });

    const siteUrl = env.SITE_URL ?? 'https://inverdocs.com';
    const verifyUrl = `${siteUrl}/${locale}/verify-account/${token}`;
    const emailContent = renderUserVerificationEmail(locale as Locale, verifyUrl);
    const provider = createEmailProvider(env);
    try {
      await provider.send({ to: email, ...emailContent });
    } catch {
      // No bloquea la respuesta genérica.
    }
  }

  return jsonResponse({ ok: true }, 200);
};
