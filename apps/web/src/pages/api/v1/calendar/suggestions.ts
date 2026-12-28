import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq, isNull } from 'drizzle-orm';
import { createDb, assets, liabilities, calendarSeries } from '@inverdocs/database';
import { acceptCalendarSuggestionSchema } from '@inverdocs/validation';
import { requireSession, isSession, jsonResponse } from '../../../../lib/api';
import { createSeriesWithOccurrences, todayISO } from '../../../../lib/calendar';

export const prerender = false;

type Suggestion = {
  templateKey: string;
  category: string;
  title: string;
  cashflowKind: string;
  assetId?: string;
  liabilityId?: string;
  amountCents?: number;
  amountCertain: boolean;
  dateCertain: boolean;
  startDate: string;
  freq: 'none' | 'daily' | 'weekly' | 'monthly' | 'yearly';
  intervalCount: number;
  endMode: 'never' | 'count' | 'until';
};

/**
 * Sugerencias automáticas editables (fases/04-calendario.md): por cada
 * hipoteca/préstamo sin una serie de calendario ya enlazada, se propone una
 * cuota mensual. Nunca inventa importes: usa siempre el propio pasivo como
 * única fuente, y el usuario debe confirmar (crear) o descartar
 * explícitamente. El alquiler de un inmueble y las pólizas de seguro NO usan
 * este mecanismo: sus entradas de calendario se crean directamente al
 * guardarlos (ver syncRentalCalendarEntries/createInsuranceCalendarEntries
 * en lib/calendar.ts) porque el propietario pidió que no hiciera falta
 * confirmarlas aparte.
 */
export const GET: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  const db = createDb(env.DB);
  const today = todayISO();

  const suggestions: Suggestion[] = [];

  // Hipotecas/préstamos: cuota mensual (dedup por liabilityId enlazado).
  const linked = await db
    .select({ liabilityId: calendarSeries.liabilityId })
    .from(calendarSeries)
    .where(and(eq(calendarSeries.userId, session.userId), isNull(calendarSeries.archivedAt)));
  const linkedLiabilityIds = new Set(linked.map((l) => l.liabilityId).filter((v): v is string => Boolean(v)));
  const activeLiabilities = await db
    .select({ id: liabilities.id, name: liabilities.name, type: liabilities.type })
    .from(liabilities)
    .where(and(eq(liabilities.userId, session.userId), isNull(liabilities.archivedAt)));
  for (const l of activeLiabilities) {
    if ((l.type === 'hipoteca' || l.type === 'prestamo') && !linkedLiabilityIds.has(l.id)) {
      suggestions.push({
        templateKey: `cuota_recurrente_${l.id}`,
        liabilityId: l.id,
        category: 'hipoteca',
        title: `Cuota de ${l.name}`,
        cashflowKind: 'expense',
        amountCertain: false,
        dateCertain: true,
        startDate: today,
        freq: 'monthly',
        intervalCount: 1,
        endMode: 'never',
      });
    }
  }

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
  const parsed = acceptCalendarSuggestionSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const body = parsed.data;

  const db = createDb(env.DB);
  if (body.assetId) {
    const owned = await db.select({ id: assets.id }).from(assets).where(and(eq(assets.id, body.assetId), eq(assets.userId, session.userId))).limit(1);
    if (owned.length === 0) return jsonResponse({ ok: false, error: 'asset_not_found' }, 400);
  }
  if (body.liabilityId) {
    const owned = await db
      .select({ id: liabilities.id })
      .from(liabilities)
      .where(and(eq(liabilities.id, body.liabilityId), eq(liabilities.userId, session.userId)))
      .limit(1);
    if (owned.length === 0) return jsonResponse({ ok: false, error: 'liability_not_found' }, 400);
  }

  // Evita duplicar si ya se aceptó antes (misma templateKey todavía activa).
  const already = await db
    .select({ id: calendarSeries.id })
    .from(calendarSeries)
    .where(and(eq(calendarSeries.userId, session.userId), eq(calendarSeries.templateKey, body.templateKey), isNull(calendarSeries.archivedAt)))
    .limit(1);
  if (already.length > 0) {
    return jsonResponse({ ok: false, error: 'already_accepted' }, 409);
  }

  const id = await createSeriesWithOccurrences(db, session.userId, {
    title: body.title,
    category: body.category,
    cashflowKind: body.cashflowKind,
    assetId: body.assetId,
    liabilityId: body.liabilityId,
    amountCents: body.amountCents,
    amountCertain: body.amountCertain,
    dateCertain: body.dateCertain,
    startDate: body.startDate,
    freq: body.freq,
    intervalCount: body.intervalCount,
    endMode: body.endMode,
    endCount: body.endMode === 'count' ? 1 : undefined,
    source: 'suggested',
    templateKey: body.templateKey,
  });

  return jsonResponse({ ok: true, id }, 201);
};
