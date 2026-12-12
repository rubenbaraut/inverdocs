import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { createDb, collaborators } from '@inverdocs/database';
import { updateCollaboratorSchema } from '@inverdocs/validation';
import { isSession, requireOwnerSession, jsonResponse } from '../../../../lib/api';
import { logAudit } from '../../../../lib/audit';

export const prerender = false;

/** `active` solo lo cambia el propietario, y solo tras un acuerdo comercial y jurídico real (DECISIONES.md bloque 4) — nunca se activa solo. */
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
  const parsed = updateCollaboratorSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body', details: parsed.error.issues.map((i) => i.message) }, 400);
  }

  const db = createDb(env.DB);
  const result = await db
    .update(collaborators)
    .set({ ...parsed.data, updatedAt: new Date() })
    .where(eq(collaborators.id, id))
    .returning({ id: collaborators.id });

  if (result.length === 0) return jsonResponse({ ok: false, error: 'not_found' }, 404);
  await logAudit(db, {
    actorUserId: session.userId,
    actorEmail: session.email,
    action: 'collaborator_updated',
    targetType: 'collaborator',
    targetId: id,
    detail: Object.keys(parsed.data).join(','),
  });
  return jsonResponse({ ok: true }, 200);
};
