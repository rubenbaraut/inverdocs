import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq, gte, lte, type SQL } from 'drizzle-orm';
import { createDb, calendarOccurrences, calendarSeries } from '@inverdocs/database';
import { effectiveStatus, type OccurrenceStatus } from '@inverdocs/calendar';
import { requireSession, isSession, jsonResponse } from '../../../../../lib/api';
import { todayISO } from '../../../../../lib/calendar';

export const prerender = false;

/** Lista de ocurrencias para las vistas (mes/semana/agenda/año/timeline), con filtros. */
export const GET: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  const url = new URL(request.url);
  const from = url.searchParams.get('from');
  const to = url.searchParams.get('to');
  const assetId = url.searchParams.get('assetId');
  const category = url.searchParams.get('category');
  const status = url.searchParams.get('status');

  const db = createDb(env.DB);
  const conditions: SQL[] = [eq(calendarOccurrences.userId, session.userId)];
  if (from) conditions.push(gte(calendarOccurrences.date, from));
  if (to) conditions.push(lte(calendarOccurrences.date, to));

  const rows = await db
    .select({
      id: calendarOccurrences.id,
      seriesId: calendarOccurrences.seriesId,
      date: calendarOccurrences.date,
      originalDate: calendarOccurrences.originalDate,
      amountCents: calendarOccurrences.amountCents,
      status: calendarOccurrences.status,
      isException: calendarOccurrences.isException,
      movementId: calendarOccurrences.movementId,
      note: calendarOccurrences.note,
      title: calendarSeries.title,
      category: calendarSeries.category,
      cashflowKind: calendarSeries.cashflowKind,
      assetId: calendarSeries.assetId,
      liabilityId: calendarSeries.liabilityId,
      amountCertain: calendarSeries.amountCertain,
      dateCertain: calendarSeries.dateCertain,
      defaultAmountCents: calendarSeries.amountCents,
    })
    .from(calendarOccurrences)
    .innerJoin(calendarSeries, eq(calendarOccurrences.seriesId, calendarSeries.id))
    .where(and(...conditions));

  const today = todayISO();
  const filtered = rows
    .filter((r) => !assetId || r.assetId === assetId)
    .filter((r) => !category || r.category === category)
    .map((r) => ({ ...r, effectiveStatus: effectiveStatus(r.status as OccurrenceStatus, r.date, today) }))
    .filter((r) => !status || r.effectiveStatus === status);

  return jsonResponse({ ok: true, occurrences: filtered }, 200);
};
