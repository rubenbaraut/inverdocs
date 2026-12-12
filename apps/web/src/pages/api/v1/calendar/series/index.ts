import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq, isNull } from 'drizzle-orm';
import { createDb, calendarSeries, assets, liabilities } from '@inverdocs/database';
import { createCalendarSeriesSchema } from '@inverdocs/validation';
import { requireSession, isSession, jsonResponse } from '../../../../../lib/api';
import { createSeriesWithOccurrences } from '../../../../../lib/calendar';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  const db = createDb(env.DB);
  const rows = await db
    .select()
    .from(calendarSeries)
    .where(and(eq(calendarSeries.userId, session.userId), isNull(calendarSeries.archivedAt)));

  return jsonResponse({ ok: true, series: rows }, 200);
};

export const POST: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const parsed = createCalendarSeriesSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body', details: parsed.error.issues.map((i) => i.message) }, 400);
  }
  const data = parsed.data;

  const db = createDb(env.DB);

  // Aislamiento: el activo/pasivo enlazado (si se indica) debe ser del mismo usuario.
  if (data.assetId) {
    const owned = await db.select({ id: assets.id }).from(assets).where(and(eq(assets.id, data.assetId), eq(assets.userId, session.userId))).limit(1);
    if (owned.length === 0) return jsonResponse({ ok: false, error: 'asset_not_found' }, 400);
  }
  if (data.liabilityId) {
    const owned = await db
      .select({ id: liabilities.id })
      .from(liabilities)
      .where(and(eq(liabilities.id, data.liabilityId), eq(liabilities.userId, session.userId)))
      .limit(1);
    if (owned.length === 0) return jsonResponse({ ok: false, error: 'liability_not_found' }, 400);
  }

  const id = await createSeriesWithOccurrences(db, session.userId, { ...data, source: 'manual' });

  return jsonResponse({ ok: true, id }, 201);
};
