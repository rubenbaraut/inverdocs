import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { createDb, collaboratorRequests, type CollaboratorRequestStatus } from '@inverdocs/database';
import { updateCollaboratorRequestStatusSchema } from '@inverdocs/validation';
import { isValidStatusTransition } from '@inverdocs/collaborators';
import { isSession, requireOwnerSession, jsonResponse } from '../../../../../../lib/api';
import { logAudit } from '../../../../../../lib/audit';

export const prerender = false;

/**
 * Seguimiento gestionado por el propietario (DECISIONES.md bloque 4:
 * "administración interna, sin portal de proveedor" — el colaborador no
 * tiene cuenta ni puede cambiar esto). Solo transiciones válidas del
 * pipeline; un estado terminal (`contratado`/`rechazado`) no admite ningún
 * cambio posterior.
 */
export const PATCH: APIRoute = async ({ request, params }) => {
  const session = await requireOwnerSession(request);
  if (!isSession(session)) return session;
  const id = params.id;
  if (!id) return jsonResponse({ ok: false, error: 'not_found' }, 404);

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const parsed = updateCollaboratorRequestStatusSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body', details: parsed.error.issues.map((i) => i.message) }, 400);
  }

  const db = createDb(env.DB);
  const rows = await db.select().from(collaboratorRequests).where(eq(collaboratorRequests.id, id)).limit(1);
  if (rows.length === 0) return jsonResponse({ ok: false, error: 'not_found' }, 404);
  const current = rows[0];

  if (!isValidStatusTransition(current.status as CollaboratorRequestStatus, parsed.data.status)) {
    return jsonResponse({ ok: false, error: 'invalid_transition' }, 409);
  }

  await db
    .update(collaboratorRequests)
    .set({ status: parsed.data.status, commissionCents: parsed.data.commissionCents, updatedAt: new Date() })
    .where(eq(collaboratorRequests.id, id));
  await logAudit(db, {
    actorUserId: session.userId,
    actorEmail: session.email,
    action: 'collaborator_request_status_changed',
    targetType: 'collaborator_request',
    targetId: id,
    detail: `${current.status}->${parsed.data.status}`,
  });

  return jsonResponse({ ok: true }, 200);
};
