import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq } from 'drizzle-orm';
import { createDb, insurancePolicies } from '@inverdocs/database';
import { updateInsurancePolicySchema } from '@inverdocs/validation';
import { requireSession, isSession, jsonResponse } from '../../../../../lib/api';
import { archiveInsuranceCalendarEntries, createInsuranceCalendarEntries, resolveUserLocale } from '../../../../../lib/calendar';
import { deleteInsurancePolicyCascade } from '../../../../../lib/hardDelete';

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
  const parsed = updateInsurancePolicySchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const db = createDb(env.DB);
  const result = await db
    .update(insurancePolicies)
    .set({ ...parsed.data, updatedAt: new Date() })
    .where(and(eq(insurancePolicies.id, id), eq(insurancePolicies.userId, session.userId)))
    .returning();

  if (result.length === 0) {
    return jsonResponse({ ok: false, error: 'not_found' }, 404);
  }

  // Al editar una póliza, crea las entradas de calendario que falten (prima,
  // vencimiento, aviso previo): createSeriesIfMissing es idempotente, así que
  // no duplica las que ya existen, pero sí añade las que se introdujeron más
  // tarde (p. ej. el aviso previo como entrada visible) y que una póliza
  // creada antes de ese cambio nunca llegó a tener. No actualiza los valores
  // de una serie ya existente (fecha/importe) si cambian aquí — ver
  // docs/known-issues.md.
  const policy = result[0];
  const locale = await resolveUserLocale(db, session.userId);
  await createInsuranceCalendarEntries(
    db,
    session.userId,
    {
      id: policy.id,
      name: policy.name,
      category: policy.category,
      assetId: policy.assetId,
      liabilityId: policy.liabilityId,
      premiumCents: policy.premiumCents,
      paymentFrequency: policy.paymentFrequency,
      renewalDate: policy.renewalDate,
      autoRenews: policy.autoRenews,
    },
    locale,
  );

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
    const existing = await db.select({ id: insurancePolicies.id }).from(insurancePolicies).where(and(eq(insurancePolicies.id, id), eq(insurancePolicies.userId, session.userId))).limit(1);
    if (existing.length === 0) return jsonResponse({ ok: false, error: 'not_found' }, 404);
    await deleteInsurancePolicyCascade(db, session.userId, id);
    return jsonResponse({ ok: true }, 200);
  }

  // Archivar, nunca borrar (por defecto): coherente con el resto del histórico (asset/liability).
  const result = await db
    .update(insurancePolicies)
    .set({ archivedAt: new Date() })
    .where(and(eq(insurancePolicies.id, id), eq(insurancePolicies.userId, session.userId)))
    .returning({ id: insurancePolicies.id });

  if (result.length === 0) {
    return jsonResponse({ ok: false, error: 'not_found' }, 404);
  }
  await archiveInsuranceCalendarEntries(db, session.userId, id);
  return jsonResponse({ ok: true }, 200);
};
