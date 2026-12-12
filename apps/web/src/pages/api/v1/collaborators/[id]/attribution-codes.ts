import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { createDb, collaborators, collaboratorAttributionCodes } from '@inverdocs/database';
import { isSession, requireOwnerSession, jsonResponse } from '../../../../../lib/api';
import { logAudit } from '../../../../../lib/audit';

export const prerender = false;

/** Un código de captación no se usa en ningún alta hasta que existe aquí; ver registro de usuario (atribución transparente, DECISIONES.md bloque 4). */
export const POST: APIRoute = async ({ request, params }) => {
  const session = await requireOwnerSession(request);
  if (!isSession(session)) return session;
  const collaboratorId = params.id;
  if (!collaboratorId) return jsonResponse({ ok: false, error: 'not_found' }, 404);

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const code = (rawBody as { code?: string }).code?.trim();
  if (!code || code.length > 100) return jsonResponse({ ok: false, error: 'invalid_body' }, 400);

  const db = createDb(env.DB);
  const collaboratorRows = await db.select({ id: collaborators.id }).from(collaborators).where(eq(collaborators.id, collaboratorId)).limit(1);
  if (collaboratorRows.length === 0) return jsonResponse({ ok: false, error: 'not_found' }, 404);

  const id = crypto.randomUUID();
  try {
    await db.insert(collaboratorAttributionCodes).values({ id, collaboratorId, code });
  } catch {
    return jsonResponse({ ok: false, error: 'code_taken' }, 409);
  }
  await logAudit(db, { actorUserId: session.userId, actorEmail: session.email, action: 'collaborator_attribution_code_created', targetType: 'collaborator', targetId: collaboratorId });

  return jsonResponse({ ok: true, id, code }, 201);
};
