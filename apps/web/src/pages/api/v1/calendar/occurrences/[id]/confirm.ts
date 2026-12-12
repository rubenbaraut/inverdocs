import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq, isNull } from 'drizzle-orm';
import { createDb, calendarOccurrences, calendarSeries, movements } from '@inverdocs/database';
import { confirmCalendarOccurrenceSchema } from '@inverdocs/validation';
import { requireSession, isSession, jsonResponse } from '../../../../../../lib/api';

export const prerender = false;

/**
 * Confirmación explícita: convierte una ocurrencia prevista en un movimiento
 * real, o la concilia con uno ya existente. `movementId` tiene un índice
 * único en D1 (ver schema.ts), así que una ocurrencia no puede conciliarse
 * dos veces aunque la petición se repita (unicidad transaccional).
 */
export const POST: APIRoute = async ({ request, params }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;
  const id = params.id;
  if (!id) return jsonResponse({ ok: false, error: 'not_found' }, 404);

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    rawBody = {};
  }
  const parsed = confirmCalendarOccurrenceSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body', details: parsed.error.issues.map((i) => i.message) }, 400);
  }
  const data = parsed.data;

  const db = createDb(env.DB);
  const rows = await db
    .select({ occ: calendarOccurrences, series: calendarSeries })
    .from(calendarOccurrences)
    .innerJoin(calendarSeries, eq(calendarOccurrences.seriesId, calendarSeries.id))
    .where(and(eq(calendarOccurrences.id, id), eq(calendarOccurrences.userId, session.userId)))
    .limit(1);
  if (rows.length === 0) return jsonResponse({ ok: false, error: 'not_found' }, 404);
  const { occ, series } = rows[0];

  if (occ.movementId) {
    return jsonResponse({ ok: false, error: 'already_confirmed' }, 409);
  }

  let movementId: string;
  let insertedNewMovement = false;

  if (data.reconcileMovementId) {
    const owned = await db
      .select({ id: movements.id })
      .from(movements)
      .where(and(eq(movements.id, data.reconcileMovementId), eq(movements.userId, session.userId)))
      .limit(1);
    if (owned.length === 0) return jsonResponse({ ok: false, error: 'movement_not_found' }, 400);
    movementId = data.reconcileMovementId;
  } else {
    if (series.cashflowKind === 'none') {
      return jsonResponse({ ok: false, error: 'no_cashflow_effect' }, 400);
    }
    const amountCents = data.amountCents ?? occ.amountCents ?? series.amountCents;
    if (amountCents == null) return jsonResponse({ ok: false, error: 'amount_required' }, 400);
    const date = data.date ?? occ.date;

    const isMortgage = series.category === 'hipoteca' && (data.principalCents != null || data.interestCents != null);
    if (isMortgage) {
      if (data.principalCents == null || data.interestCents == null || data.principalCents + data.interestCents !== amountCents) {
        return jsonResponse({ ok: false, error: 'invalid_body', details: ['principalCents + interestCents debe igualar amountCents'] }, 400);
      }
    }

    // La FK de calendar_occurrences.movement_id exige que el movimiento ya
    // exista antes de poder enlazarlo, así que se inserta primero. Si la
    // reclama (más abajo) pierde la carrera, se borra este movimiento huérfano
    // justo después: nunca queda un movimiento sin ocurrencia que lo generó.
    movementId = crypto.randomUUID();
    insertedNewMovement = true;
    await db.insert(movements).values({
      id: movementId,
      userId: session.userId,
      type: isMortgage ? 'mortgage_payment' : (series.cashflowKind as 'income' | 'expense' | 'contribution'),
      date,
      amountCents,
      assetId: series.assetId,
      liabilityId: series.liabilityId,
      principalCents: isMortgage ? data.principalCents : null,
      interestCents: isMortgage ? data.interestCents : null,
      category: series.category,
      note: `Calendario: ${series.title}`,
    });
  }

  // Reclama la ocurrencia de forma atómica: solo tiene efecto si sigue sin
  // conciliar (movementId IS NULL). Es la unicidad transaccional real: si dos
  // peticiones llegan a la vez, como mucho una actualiza esta fila.
  const claimed = await db
    .update(calendarOccurrences)
    .set({ movementId, status: 'completado', updatedAt: new Date() })
    .where(and(eq(calendarOccurrences.id, id), eq(calendarOccurrences.userId, session.userId), isNull(calendarOccurrences.movementId)))
    .returning({ id: calendarOccurrences.id });

  if (claimed.length === 0) {
    if (insertedNewMovement) {
      await db.delete(movements).where(eq(movements.id, movementId)); // deshace el movimiento huérfano de la carrera perdida
    }
    return jsonResponse({ ok: false, error: 'already_confirmed' }, 409);
  }

  return jsonResponse({ ok: true, movementId }, 200);
};
