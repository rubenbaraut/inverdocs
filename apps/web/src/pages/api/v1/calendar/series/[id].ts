import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq } from 'drizzle-orm';
import { createDb, calendarSeries, calendarOccurrences } from '@inverdocs/database';
import { updateCalendarSeriesSchema } from '@inverdocs/validation';
import type { RecurrenceRule } from '@inverdocs/calendar';
import { requireSession, isSession, jsonResponse } from '../../../../../lib/api';
import { regenerateSeriesOccurrences, todayISO } from '../../../../../lib/calendar';
import { deleteCalendarSeriesCascade } from '../../../../../lib/hardDelete';

export const prerender = false;

export const PATCH: APIRoute = async ({ request, params }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;
  const id = params.id;
  if (!id) return jsonResponse({ ok: false, error: 'not_found' }, 404);

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const parsed = updateCalendarSeriesSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body', details: parsed.error.issues.map((i) => i.message) }, 400);
  }
  const data = parsed.data;

  const db = createDb(env.DB);
  const existing = await db
    .select()
    .from(calendarSeries)
    .where(and(eq(calendarSeries.id, id), eq(calendarSeries.userId, session.userId)))
    .limit(1);
  if (existing.length === 0) return jsonResponse({ ok: false, error: 'not_found' }, 404);
  const current = existing[0];

  const updated = {
    startDate: data.startDate ?? current.startDate,
    freq: data.freq ?? current.freq,
    intervalCount: data.intervalCount ?? current.intervalCount,
    endMode: data.endMode ?? current.endMode,
    endCount: data.endCount === undefined ? current.endCount : data.endCount,
    endUntil: data.endUntil === undefined ? current.endUntil : data.endUntil,
    amountCents: data.amountCents === undefined ? current.amountCents : data.amountCents,
  };

  await db
    .update(calendarSeries)
    .set({
      ...(data.title !== undefined ? { title: data.title } : {}),
      ...(data.amountCertain !== undefined ? { amountCertain: data.amountCertain } : {}),
      ...(data.dateCertain !== undefined ? { dateCertain: data.dateCertain } : {}),
      ...(data.notes !== undefined ? { notes: data.notes } : {}),
      startDate: updated.startDate,
      freq: updated.freq,
      intervalCount: updated.intervalCount,
      endMode: updated.endMode,
      endCount: updated.endCount,
      endUntil: updated.endUntil,
      amountCents: updated.amountCents,
      updatedAt: new Date(),
    })
    .where(and(eq(calendarSeries.id, id), eq(calendarSeries.userId, session.userId)));

  // La regla pudo cambiar (fecha, frecuencia, fin): regenera solo las
  // ocurrencias futuras normales, sin tocar histórico ni excepciones.
  const rule: RecurrenceRule = {
    startDate: updated.startDate,
    freq: updated.freq as RecurrenceRule['freq'],
    intervalCount: updated.intervalCount,
    endMode: updated.endMode as RecurrenceRule['endMode'],
    endCount: updated.endCount,
    endUntil: updated.endUntil,
  };
  await regenerateSeriesOccurrences(db, id, session.userId, rule, updated.amountCents);

  return jsonResponse({ ok: true }, 200);
};

export const DELETE: APIRoute = async ({ request, params }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;
  const id = params.id;
  if (!id) return jsonResponse({ ok: false, error: 'not_found' }, 404);

  const db = createDb(env.DB);
  const hard = new URL(request.url).searchParams.get('hard') === '1';
  if (hard) {
    const existing = await db.select({ id: calendarSeries.id }).from(calendarSeries).where(and(eq(calendarSeries.id, id), eq(calendarSeries.userId, session.userId))).limit(1);
    if (existing.length === 0) return jsonResponse({ ok: false, error: 'not_found' }, 404);
    await deleteCalendarSeriesCascade(db, session.userId, id);
    return jsonResponse({ ok: true }, 200);
  }

  const result = await db
    .update(calendarSeries)
    .set({ archivedAt: new Date() })
    .where(and(eq(calendarSeries.id, id), eq(calendarSeries.userId, session.userId)))
    .returning({ id: calendarSeries.id });
  if (result.length === 0) return jsonResponse({ ok: false, error: 'not_found' }, 404);

  // Cancela las ocurrencias futuras no resueltas de la serie (nunca toca histórico ni completadas).
  const today = todayISO();
  const allOccurrences = await db
    .select({ id: calendarOccurrences.id, date: calendarOccurrences.date, status: calendarOccurrences.status })
    .from(calendarOccurrences)
    .where(and(eq(calendarOccurrences.seriesId, id), eq(calendarOccurrences.userId, session.userId)));
  const toCancel = allOccurrences.filter((o) => o.date >= today && o.status !== 'completado' && o.status !== 'cancelado');
  for (const occ of toCancel) {
    await db
      .update(calendarOccurrences)
      .set({ status: 'cancelado', updatedAt: new Date() })
      .where(and(eq(calendarOccurrences.id, occ.id), eq(calendarOccurrences.userId, session.userId)));
  }

  return jsonResponse({ ok: true }, 200);
};
