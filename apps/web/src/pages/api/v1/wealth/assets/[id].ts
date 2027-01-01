import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq } from 'drizzle-orm';
import { createDb, assets, liabilities } from '@inverdocs/database';
import { updateAssetSchema } from '@inverdocs/validation';
import { requireSession, isSession, jsonResponse } from '../../../../../lib/api';
import { syncRentalCalendarEntries, syncPropertyIbiCalendarEntries, resolveUserLocale } from '../../../../../lib/calendar';
import { deleteAssetCascade } from '../../../../../lib/hardDelete';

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

  // Vínculo con un pasivo: linkedAssetId vive en la tabla liabilities, no en
  // assets, así que editarlo "desde el activo" (petición del propietario: ver
  // también el vínculo desde aquí, no solo desde el pasivo) significa
  // actualizar el pasivo correspondiente. Desvincula primero cualquier otro
  // pasivo que apuntara a este activo (un activo solo tiene un vínculo a la
  // vez desde esta pantalla).
  const body = rawBody as Record<string, unknown>;
  if ('linkedLiabilityId' in body) {
    const linkedLiabilityId = typeof body.linkedLiabilityId === 'string' && body.linkedLiabilityId.length > 0 ? body.linkedLiabilityId : null;
    const currentlyLinked = await db.select({ id: liabilities.id }).from(liabilities).where(and(eq(liabilities.linkedAssetId, id), eq(liabilities.userId, session.userId)));
    for (const row of currentlyLinked) {
      if (row.id !== linkedLiabilityId) {
        await db.update(liabilities).set({ linkedAssetId: null, updatedAt: new Date() }).where(and(eq(liabilities.id, row.id), eq(liabilities.userId, session.userId)));
      }
    }
    if (linkedLiabilityId) {
      const owned = await db.select({ id: liabilities.id }).from(liabilities).where(and(eq(liabilities.id, linkedLiabilityId), eq(liabilities.userId, session.userId))).limit(1);
      if (owned.length === 0) return jsonResponse({ ok: false, error: 'liability_not_found' }, 400);
      await db.update(liabilities).set({ linkedAssetId: id, updatedAt: new Date() }).where(and(eq(liabilities.id, linkedLiabilityId), eq(liabilities.userId, session.userId)));
    }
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
  const hard = new URL(request.url).searchParams.get('hard') === '1';

  if (hard) {
    // Borrado definitivo, a petición explícita del propietario: ver apps/web/src/lib/hardDelete.ts.
    const existing = await db.select({ id: assets.id }).from(assets).where(and(eq(assets.id, id), eq(assets.userId, session.userId))).limit(1);
    if (existing.length === 0) return jsonResponse({ ok: false, error: 'not_found' }, 404);
    await deleteAssetCascade(db, env, session.userId, id);
    return jsonResponse({ ok: true }, 200);
  }

  // "Archivar", nunca borrar (por defecto): conserva el histórico de valoraciones y movimientos ligados.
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
