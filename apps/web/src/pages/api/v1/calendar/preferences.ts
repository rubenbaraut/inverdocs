import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { createDb, calendarPreferences } from '@inverdocs/database';
import { calendarPreferencesSchema } from '@inverdocs/validation';
import { requireSession, isSession, jsonResponse } from '../../../../lib/api';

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
  const parsed = calendarPreferencesSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const db = createDb(env.DB);
  const existing = await db.select({ userId: calendarPreferences.userId }).from(calendarPreferences).where(eq(calendarPreferences.userId, session.userId)).limit(1);
  if (existing.length === 0) {
    await db.insert(calendarPreferences).values({ userId: session.userId, ...parsed.data });
  } else {
    await db
      .update(calendarPreferences)
      .set({ ...parsed.data, updatedAt: new Date() })
      .where(eq(calendarPreferences.userId, session.userId));
  }

  return jsonResponse({ ok: true }, 200);
};
