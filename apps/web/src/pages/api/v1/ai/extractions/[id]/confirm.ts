import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq } from 'drizzle-orm';
import { createDb, documentExtractions, movements } from '@inverdocs/database';
import { confirmExtractionSchema } from '@inverdocs/validation';
import { requireSession, isSession, jsonResponse } from '../../../../../../lib/api';

export const prerender = false;

/**
 * Confirmación explícita (DECISIONES.md bloque 5): los campos propuestos por
 * la IA se revalidan aquí con el mismo esquema que el alta manual de un
 * movimiento — una propuesta nunca se aplica "porque la IA lo dijo", tiene
 * que superar la misma validación que cualquier dato introducido a mano.
 * Restringido a los tipos simples de movimiento, igual que la importación
 * CSV (packages/validation/src/ai.ts): 'transfer'/'mortgage_payment' quedan
 * fuera porque necesitan campos que esta propuesta no tiene por qué incluir.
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
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const parsed = confirmExtractionSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body', details: parsed.error.issues.map((i) => i.message) }, 400);
  }

  const db = createDb(env.DB);
  const rows = await db.select().from(documentExtractions).where(and(eq(documentExtractions.id, id), eq(documentExtractions.userId, session.userId))).limit(1);
  if (rows.length === 0) return jsonResponse({ ok: false, error: 'not_found' }, 404);
  const extraction = rows[0];
  if (extraction.status !== 'pending_review') return jsonResponse({ ok: false, error: 'already_reviewed' }, 409);

  const movementId = crypto.randomUUID();
  await db.insert(movements).values({ id: movementId, userId: session.userId, ...parsed.data.fields });

  const updated = await db
    .update(documentExtractions)
    .set({ status: 'confirmed', appliedMovementId: movementId, reviewedAt: new Date() })
    .where(and(eq(documentExtractions.id, id), eq(documentExtractions.userId, session.userId), eq(documentExtractions.status, 'pending_review')))
    .returning({ id: documentExtractions.id });

  if (updated.length === 0) {
    // Perdió la carrera contra otra confirmación concurrente: no deja el movimiento huérfano.
    await db.delete(movements).where(eq(movements.id, movementId));
    return jsonResponse({ ok: false, error: 'already_reviewed' }, 409);
  }

  return jsonResponse({ ok: true, movementId }, 200);
};
