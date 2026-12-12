import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { createDb, calendarOccurrences, calendarSeries, movements } from '@inverdocs/database';
import { computeForecastWindows, type ForecastMovement, type ForecastOccurrence } from '@inverdocs/calendar';
import { requireSession, isSession, jsonResponse } from '../../../../lib/api';
import { todayISO } from '../../../../lib/calendar';

export const prerender = false;

/** Previsión 1/3/6/12 meses vs real, agregada (fases/04-calendario.md). */
export const GET: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  const db = createDb(env.DB);
  const occRows = await db
    .select({
      date: calendarOccurrences.date,
      status: calendarOccurrences.status,
      amountCents: calendarOccurrences.amountCents,
      cashflowKind: calendarSeries.cashflowKind,
      defaultAmountCents: calendarSeries.amountCents,
    })
    .from(calendarOccurrences)
    .innerJoin(calendarSeries, eq(calendarOccurrences.seriesId, calendarSeries.id))
    .where(eq(calendarOccurrences.userId, session.userId));

  const occurrences: ForecastOccurrence[] = occRows.map((r) => ({
    date: r.date,
    cashflowKind: r.cashflowKind as ForecastOccurrence['cashflowKind'],
    amountCents: r.amountCents ?? r.defaultAmountCents,
    status: r.status,
  }));

  const movementRows = await db
    .select({ date: movements.date, type: movements.type, amountCents: movements.amountCents, interestCents: movements.interestCents })
    .from(movements)
    .where(eq(movements.userId, session.userId));
  const movementsIn: ForecastMovement[] = movementRows.map((m) => ({
    date: m.date,
    type: m.type as ForecastMovement['type'],
    amountCents: m.amountCents,
    interestCents: m.interestCents,
  }));

  const windows = computeForecastWindows(occurrences, movementsIn, todayISO());

  return jsonResponse({ ok: true, windows }, 200);
};
