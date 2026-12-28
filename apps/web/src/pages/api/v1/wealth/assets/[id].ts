import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq } from 'drizzle-orm';
import { createDb, assets } from '@inverdocs/database';
import { updateAssetSchema } from '@inverdocs/validation';
import { requireSession, isSession, jsonResponse } from '../../../../../lib/api';
import { syncRentalCalendarEntries, syncPropertyIbiCalendarEntries, resolveUserLocale } from '../../../../../lib/calendar';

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
  const parsed = updateAssetSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const db = createDb(env.DB);
  // `and(eq(userId, ...))` en el WHERE, no en el body: evita que un usuario edite el activo de otro (IDOR).
  const result = await db
    .update(assets)
    .set({ ...parsed.data, updatedAt: new Date() })
    .where(and(eq(assets.id, id), eq(assets.userId, session.userId)))
    .returning();

  if (result.length === 0) {
    return jsonResponse({ ok: false, error: 'not_found' }, 404);
  }

  // Alquiler: al guardar un inmueble como alquilado, el propietario pidió que
  // las entradas de calendario (cobro mensual + renovación del contrato) se
  // creen directamente, no como sugerencia aparte a confirmar.
  const updated = result[0];
  if (updated.type === 'inmueble') {
    const locale = await resolveUserLocale(db, session.userId);
    await syncRentalCalendarEntries(
      db,
      session.userId,
      {
        id: updated.id,
        name: updated.name,
        propertyIsRented: updated.propertyIsRented,
        propertyRentAmountCents: updated.propertyRentAmountCents,
        propertyRentCollectionDay: updated.propertyRentCollectionDay,
        propertyRentalContractDate: updated.propertyRentalContractDate,
        propertyRentalRenewalMonths: updated.propertyRentalRenewalMonths,
        propertyRentalRenewalUnit: updated.propertyRentalRenewalUnit,
      },
      locale,
    );
    await syncPropertyIbiCalendarEntries(
      db,
      session.userId,
      {
        id: updated.id,
        name: updated.name,
        propertyIbiPaymentDate: updated.propertyIbiPaymentDate,
        propertyIbiPaymentDate2: updated.propertyIbiPaymentDate2,
      },
      locale,
    );
  }

  return jsonResponse({ ok: true }, 200);
};

export const DELETE: APIRoute = async ({ request, params }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;
  const id = params.id;
  if (!id) return jsonResponse({ ok: false, error: 'not_found' }, 404);

  const db = createDb(env.DB);
  // "Archivar", nunca borrar: conserva el histórico de valoraciones y movimientos ligados.
  const result = await db
    .update(assets)
    .set({ archivedAt: new Date() })
    .where(and(eq(assets.id, id), eq(assets.userId, session.userId)))
    .returning({ id: assets.id });

  if (result.length === 0) {
    return jsonResponse({ ok: false, error: 'not_found' }, 404);
  }
  return jsonResponse({ ok: true }, 200);
};
