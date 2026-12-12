import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { createDb, dashboardPreferences } from '@inverdocs/database';
import { dashboardPreferencesSchema } from '@inverdocs/validation';
import { requireSession, isSession, jsonResponse } from '../../../../../lib/api';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const parsed = dashboardPreferencesSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const db = createDb(env.DB);
  const existing = await db.select({ userId: dashboardPreferences.userId }).from(dashboardPreferences).where(eq(dashboardPreferences.userId, session.userId)).limit(1);

  if (existing.length === 0) {
    await db.insert(dashboardPreferences).values({ userId: session.userId, privacyMode: parsed.data.privacyMode });
  } else {
    await db
      .update(dashboardPreferences)
      .set({ privacyMode: parsed.data.privacyMode, updatedAt: new Date() })
      .where(eq(dashboardPreferences.userId, session.userId));
  }

  return jsonResponse({ ok: true }, 200);
};
