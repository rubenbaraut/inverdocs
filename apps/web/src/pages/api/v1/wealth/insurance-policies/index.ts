import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq, isNull } from 'drizzle-orm';
import { createDb, assets, liabilities, insurancePolicies } from '@inverdocs/database';
import { createInsurancePolicySchema } from '@inverdocs/validation';
import { requireSession, isSession, jsonResponse } from '../../../../../lib/api';
import { createInsuranceCalendarEntries, resolveUserLocale } from '../../../../../lib/calendar';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  const url = new URL(request.url);
  const assetId = url.searchParams.get('assetId');
  const liabilityId = url.searchParams.get('liabilityId');

  const db = createDb(env.DB);
  const conditions = [eq(insurancePolicies.userId, session.userId), isNull(insurancePolicies.archivedAt)];
  if (assetId) conditions.push(eq(insurancePolicies.assetId, assetId));
  if (liabilityId) conditions.push(eq(insurancePolicies.liabilityId, liabilityId));

  const rows = await db
    .select()
    .from(insurancePolicies)
    .where(and(...conditions));

  return jsonResponse({ ok: true, policies: rows }, 200);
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
  const parsed = createInsurancePolicySchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const db = createDb(env.DB);
  if (parsed.data.assetId) {
    const owned = await db.select({ id: assets.id }).from(assets).where(and(eq(assets.id, parsed.data.assetId), eq(assets.userId, session.userId))).limit(1);
    if (owned.length === 0) return jsonResponse({ ok: false, error: 'asset_not_found' }, 400);
  }
  if (parsed.data.liabilityId) {
    const owned = await db
      .select({ id: liabilities.id })
      .from(liabilities)
      .where(and(eq(liabilities.id, parsed.data.liabilityId), eq(liabilities.userId, session.userId)))
      .limit(1);
    if (owned.length === 0) return jsonResponse({ ok: false, error: 'liability_not_found' }, 400);
  }

  const id = crypto.randomUUID();
  await db.insert(insurancePolicies).values({ id, userId: session.userId, ...parsed.data });

  // El propietario pidió que esto cree directamente las entradas de
  // calendario (prima + vencimiento), sin sugerencia aparte a confirmar.
  const locale = await resolveUserLocale(db, session.userId);
  await createInsuranceCalendarEntries(
    db,
    session.userId,
    {
      id,
      name: parsed.data.name,
      category: parsed.data.category ?? null,
      assetId: parsed.data.assetId ?? null,
      liabilityId: parsed.data.liabilityId ?? null,
      premiumCents: parsed.data.premiumCents,
      paymentFrequency: parsed.data.paymentFrequency,
      renewalDate: parsed.data.renewalDate,
      autoRenews: parsed.data.autoRenews,
    },
    locale,
  );

  return jsonResponse({ ok: true, id }, 201);
};
