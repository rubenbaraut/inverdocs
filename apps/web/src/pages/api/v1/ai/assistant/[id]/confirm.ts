import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq, gt } from 'drizzle-orm';
import { createDb, aiAssistantProposals, movements } from '@inverdocs/database';
import { confirmExtractionSchema } from '@inverdocs/validation';
import { requireSession, isSession, jsonResponse } from '../../../../../../lib/api';

export const prerender = false;

/**
 * Igual que la confirmación de una extracción: los campos finales (que el
 * usuario puede haber corregido respecto a lo propuesto) se revalidan aquí
 * con el mismo esquema que el alta manual, nunca se aplican tal cual los
 * devolvió el proveedor.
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
  const rows = await db.select().from(aiAssistantProposals).where(and(eq(aiAssistantProposals.id, id), eq(aiAssistantProposals.userId, session.userId))).limit(1);
  if (rows.length === 0) return jsonResponse({ ok: false, error: 'not_found' }, 404);
  const proposal = rows[0];
  if (proposal.operationType !== 'create_movement') return jsonResponse({ ok: false, error: 'not_actionable' }, 400);
  if (proposal.status !== 'pending') return jsonResponse({ ok: false, error: 'already_reviewed' }, 409);
  if (proposal.expiresAt.getTime() < Date.now()) return jsonResponse({ ok: false, error: 'expired' }, 409);

  const movementId = crypto.randomUUID();
  await db.insert(movements).values({ id: movementId, userId: session.userId, ...parsed.data.fields });

  const updated = await db
    .update(aiAssistantProposals)
    .set({ status: 'confirmed', appliedMovementId: movementId })
    .where(and(eq(aiAssistantProposals.id, id), eq(aiAssistantProposals.userId, session.userId), eq(aiAssistantProposals.status, 'pending'), gt(aiAssistantProposals.expiresAt, new Date())))
    .returning({ id: aiAssistantProposals.id });

  if (updated.length === 0) {
    await db.delete(movements).where(eq(movements.id, movementId));
    return jsonResponse({ ok: false, error: 'already_reviewed' }, 409);
  }

  return jsonResponse({ ok: true, movementId }, 200);
};
