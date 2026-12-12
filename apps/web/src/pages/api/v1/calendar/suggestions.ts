import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq, isNull } from 'drizzle-orm';
import { createDb, liabilities, calendarSeries } from '@inverdocs/database';
import { requireSession, isSession, jsonResponse } from '../../../../lib/api';
import { createSeriesWithOccurrences } from '../../../../lib/calendar';

export const prerender = false;

/**
 * Sugerencias automáticas editables (fases/04-calendario.md): por cada
 * hipoteca/préstamo activo sin una serie de calendario ya enlazada, propone
 * una cuota mensual. Nunca inventa importes: usa el propio pasivo como única
 * fuente, y el usuario debe confirmar (crear) o descartar explícitamente.
 * No incluye obligaciones fiscales/legales (IBI, plazos oficiales): esas
 * plantillas requieren fuentes oficiales verificadas por país/municipio y
 * quedan pendientes (ver docs/known-issues.md).
 */
export const GET: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  const db = createDb(env.DB);
  const activeLiabilities = await db
    .select({ id: liabilities.id, name: liabilities.name, type: liabilities.type })
    .from(liabilities)
    .where(and(eq(liabilities.userId, session.userId), isNull(liabilities.archivedAt)));

  const linked = await db
    .select({ liabilityId: calendarSeries.liabilityId })
    .from(calendarSeries)
    .where(and(eq(calendarSeries.userId, session.userId), isNull(calendarSeries.archivedAt)));
  const linkedIds = new Set(linked.map((l) => l.liabilityId).filter((v): v is string => Boolean(v)));

  const suggestions = activeLiabilities
    .filter((l) => (l.type === 'hipoteca' || l.type === 'prestamo') && !linkedIds.has(l.id))
    .map((l) => ({
      templateKey: 'cuota_recurrente',
      liabilityId: l.id,
      liabilityName: l.name,
      category: 'hipoteca' as const,
      suggestedTitle: `Cuota de ${l.name}`,
    }));

  return jsonResponse({ ok: true, suggestions }, 200);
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
  const body = rawBody as { liabilityId?: string; title?: string; amountCents?: number; startDate?: string };
  if (!body.liabilityId || !body.amountCents || !body.startDate) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const db = createDb(env.DB);
  const owned = await db
    .select({ id: liabilities.id, name: liabilities.name })
    .from(liabilities)
    .where(and(eq(liabilities.id, body.liabilityId), eq(liabilities.userId, session.userId)))
    .limit(1);
  if (owned.length === 0) return jsonResponse({ ok: false, error: 'liability_not_found' }, 400);

  const id = await createSeriesWithOccurrences(db, session.userId, {
    title: body.title ?? `Cuota de ${owned[0].name}`,
    category: 'hipoteca',
    cashflowKind: 'expense',
    liabilityId: body.liabilityId,
    amountCents: body.amountCents,
    amountCertain: true,
    dateCertain: true,
    startDate: body.startDate,
    freq: 'monthly',
    intervalCount: 1,
    endMode: 'never',
    source: 'suggested',
    templateKey: 'cuota_recurrente',
  });

  return jsonResponse({ ok: true, id }, 201);
};
