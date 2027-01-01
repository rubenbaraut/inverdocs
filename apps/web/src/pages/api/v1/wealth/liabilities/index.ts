import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq, isNull } from 'drizzle-orm';
import { createDb, liabilities, liabilityValuations, liabilityBonifications, assets } from '@inverdocs/database';
import { createLiabilitySchema } from '@inverdocs/validation';
import { requireSession, isSession, jsonResponse } from '../../../../../lib/api';
import { syncLiabilityReviewCalendarEntries, resolveUserLocale } from '../../../../../lib/calendar';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  const db = createDb(env.DB);
  const rows = await db
    .select()
    .from(liabilities)
    .where(and(eq(liabilities.userId, session.userId), isNull(liabilities.archivedAt)));

  const withValuations = await Promise.all(
    rows.map(async (liability) => {
      const valuations = await db
        .select({ valueCents: liabilityValuations.valueCents, asOfDate: liabilityValuations.asOfDate, enteredAt: liabilityValuations.enteredAt })
        .from(liabilityValuations)
        .where(eq(liabilityValuations.liabilityId, liability.id));
      const bonifications = await db.select().from(liabilityBonifications).where(eq(liabilityBonifications.liabilityId, liability.id));
      return { ...liability, valuations, bonifications };
    }),
  );

  return jsonResponse({ ok: true, liabilities: withValuations }, 200);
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
  const parsed = createLiabilitySchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const {
    name,
    type,
    ownershipPermille,
    linkedAssetId,
    notes,
    trackingMode,
    bank,
    interestRateType,
    interestRateBasisPoints,
    referenceIndexName,
    spreadBasisPoints,
    originalAmountCents,
    termYears,
    fixedPeriodYears,
    startDate,
    reviewDate,
    initialValueCents,
    asOfDate,
  } = parsed.data;

  const db = createDb(env.DB);

  // Si se enlaza a un activo (p.ej. la hipoteca de un inmueble), comprobar que es del mismo usuario (aislamiento).
  if (linkedAssetId) {
    const owned = await db
      .select({ id: assets.id })
      .from(assets)
      .where(and(eq(assets.id, linkedAssetId), eq(assets.userId, session.userId)))
      .limit(1);
    if (owned.length === 0) {
      return jsonResponse({ ok: false, error: 'linked_asset_not_found' }, 400);
    }
  }

  const liabilityId = crypto.randomUUID();
  await db.insert(liabilities).values({
    id: liabilityId,
    userId: session.userId,
    name,
    type,
    ownershipPermille,
    linkedAssetId,
    notes,
    trackingMode,
    bank,
    interestRateType,
    interestRateBasisPoints,
    referenceIndexName,
    spreadBasisPoints,
    originalAmountCents,
    termYears,
    fixedPeriodYears,
    startDate,
    reviewDate,
  });
  // En modo 'auto' el saldo se calcula siempre por amortización (ver
  // @inverdocs/wealth): no se registra ninguna valoración manual inicial.
  if (trackingMode === 'manual' && initialValueCents !== undefined && asOfDate !== undefined) {
    await db
      .insert(liabilityValuations)
      .values({ id: crypto.randomUUID(), liabilityId, valueCents: initialValueCents, asOfDate, source: 'manual' });
  }

  if (reviewDate) {
    const locale = await resolveUserLocale(db, session.userId);
    await syncLiabilityReviewCalendarEntries(db, session.userId, { id: liabilityId, name, reviewDate }, locale);
  }

  return jsonResponse({ ok: true, id: liabilityId }, 201);
};
