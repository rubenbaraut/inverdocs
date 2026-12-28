import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq, isNull } from 'drizzle-orm';
import { createDb, assets, liabilities, insurancePolicies, calendarSeries } from '@inverdocs/database';
import { acceptCalendarSuggestionSchema } from '@inverdocs/validation';
import { requireSession, isSession, jsonResponse } from '../../../../lib/api';
import { createSeriesWithOccurrences, todayISO, nextMonthlyDayOnOrAfter, nextRecurrenceOnOrAfter } from '../../../../lib/calendar';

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
 * hipoteca/préstamo, inmueble alquilado o póliza de seguro sin una serie de
 * calendario ya creada para ese concepto, se propone una entrada. Nunca
 * inventa importes: usa siempre el propio activo/pasivo/póliza como única
 * fuente, y el usuario debe confirmar (crear) o descartar explícitamente —
 * nunca se crea nada en el calendario sin esa confirmación.
 */
export const GET: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  const db = createDb(env.DB);
  const today = todayISO();

  const existingSeries = await db
    .select({ templateKey: calendarSeries.templateKey })
    .from(calendarSeries)
    .where(and(eq(calendarSeries.userId, session.userId), isNull(calendarSeries.archivedAt)));
  const existingKeys = new Set(existingSeries.map((s) => s.templateKey).filter((v): v is string => Boolean(v)));

  const suggestions: Suggestion[] = [];

  // Hipotecas/préstamos: cuota mensual (dedup histórico por liabilityId enlazado, no por templateKey).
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

  // Inmuebles alquilados: cobro mensual del alquiler + renovación del contrato.
  const rentedProperties = await db
    .select({
      id: assets.id,
      name: assets.name,
      propertyIsRented: assets.propertyIsRented,
      propertyRentAmountCents: assets.propertyRentAmountCents,
      propertyRentCollectionDay: assets.propertyRentCollectionDay,
      propertyRentalContractDate: assets.propertyRentalContractDate,
      propertyRentalRenewalMonths: assets.propertyRentalRenewalMonths,
    })
    .from(assets)
    .where(and(eq(assets.userId, session.userId), eq(assets.type, 'inmueble'), eq(assets.propertyIsRented, true), isNull(assets.archivedAt)));
  for (const p of rentedProperties) {
    const rentKey = `alquiler_cobro_${p.id}`;
    if (p.propertyRentAmountCents != null && p.propertyRentCollectionDay != null && !existingKeys.has(rentKey)) {
      suggestions.push({
        templateKey: rentKey,
        assetId: p.id,
        category: 'alquiler',
        title: `Cobro del alquiler de ${p.name}`,
        cashflowKind: 'income',
        amountCents: p.propertyRentAmountCents,
        amountCertain: true,
        dateCertain: true,
        startDate: nextMonthlyDayOnOrAfter(today, p.propertyRentCollectionDay),
        freq: 'monthly',
        intervalCount: 1,
        endMode: 'never',
      });
    }
    const renewalKey = `alquiler_contrato_${p.id}`;
    if (p.propertyRentalContractDate && p.propertyRentalRenewalMonths && !existingKeys.has(renewalKey)) {
      suggestions.push({
        templateKey: renewalKey,
        assetId: p.id,
        category: 'contrato',
        title: `Renovación del contrato de alquiler de ${p.name}`,
        cashflowKind: 'none',
        amountCertain: false,
        dateCertain: true,
        startDate: nextRecurrenceOnOrAfter(p.propertyRentalContractDate, p.propertyRentalRenewalMonths, today),
        freq: 'monthly',
        intervalCount: p.propertyRentalRenewalMonths,
        endMode: 'never',
      });
    }
  }

  // Pólizas de seguro: pago de la prima (recurrente) + vencimiento/renovación.
  const activePolicies = await db
    .select()
    .from(insurancePolicies)
    .where(and(eq(insurancePolicies.userId, session.userId), isNull(insurancePolicies.archivedAt)));
  for (const policy of activePolicies) {
    const premiumKey = `seguro_prima_${policy.id}`;
    if (!existingKeys.has(premiumKey)) {
      suggestions.push({
        templateKey: premiumKey,
        assetId: policy.assetId ?? undefined,
        liabilityId: policy.liabilityId ?? undefined,
        category: 'seguro',
        title: `Pago de la prima de ${policy.name}`,
        cashflowKind: 'expense',
        amountCents: policy.premiumCents,
        amountCertain: true,
        dateCertain: true,
        startDate: policy.renewalDate,
        freq: policy.paymentFrequency === 'monthly' ? 'monthly' : 'yearly',
        intervalCount: 1,
        endMode: policy.autoRenews ? 'never' : 'count',
      });
    }
    const renewalKey = `seguro_vencimiento_${policy.id}`;
    if (!existingKeys.has(renewalKey)) {
      suggestions.push({
        templateKey: renewalKey,
        assetId: policy.assetId ?? undefined,
        liabilityId: policy.liabilityId ?? undefined,
        category: 'vencimiento',
        title: `Vencimiento de ${policy.name}`,
        cashflowKind: 'none',
        amountCertain: false,
        dateCertain: true,
        startDate: policy.renewalDate,
        freq: policy.autoRenews ? 'yearly' : 'none',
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
