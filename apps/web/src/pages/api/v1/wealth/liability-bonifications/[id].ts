import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq } from 'drizzle-orm';
import { createDb, liabilities, liabilityBonifications } from '@inverdocs/database';
import { updateLiabilityBonificationSchema } from '@inverdocs/validation';
import { requireSession, isSession, jsonResponse } from '../../../../../lib/api';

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
  const parsed = updateLiabilityBonificationSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const db = createDb(env.DB);
  // La bonificación no tiene userId propio: la propiedad se comprueba vía el pasivo padre.
  const owned = await db
    .select({ id: liabilityBonifications.id })
    .from(liabilityBonifications)
    .innerJoin(liabilities, eq(liabilities.id, liabilityBonifications.liabilityId))
    .where(and(eq(liabilityBonifications.id, id), eq(liabilities.userId, session.userId)))
    .limit(1);
  if (owned.length === 0) {
    return jsonResponse({ ok: false, error: 'not_found' }, 404);
  }

  await db.update(liabilityBonifications).set(parsed.data).where(eq(liabilityBonifications.id, id));

  return jsonResponse({ ok: true }, 200);
};

export const DELETE: APIRoute = async ({ request, params }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;
  const id = params.id;
  if (!id) return jsonResponse({ ok: false, error: 'not_found' }, 404);

  const db = createDb(env.DB);
  const owned = await db
    .select({ id: liabilityBonifications.id })
    .from(liabilityBonifications)
    .innerJoin(liabilities, eq(liabilities.id, liabilityBonifications.liabilityId))
    .where(and(eq(liabilityBonifications.id, id), eq(liabilities.userId, session.userId)))
    .limit(1);
  if (owned.length === 0) {
    return jsonResponse({ ok: false, error: 'not_found' }, 404);
  }

  await db.delete(liabilityBonifications).where(eq(liabilityBonifications.id, id));

  return jsonResponse({ ok: true }, 200);
};
