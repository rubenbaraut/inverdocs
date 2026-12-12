import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { createDb, collaborators, collaboratorRules } from '@inverdocs/database';
import { createCollaboratorRuleSchema } from '@inverdocs/validation';
import { isSession, requireOwnerSession, jsonResponse } from '../../../../../lib/api';
import { logAudit } from '../../../../../lib/audit';

export const prerender = false;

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
  const parsed = createCollaboratorRuleSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body', details: parsed.error.issues.map((i) => i.message) }, 400);
  }

  const db = createDb(env.DB);
  const collaboratorRows = await db.select({ id: collaborators.id }).from(collaborators).where(eq(collaborators.id, collaboratorId)).limit(1);
  if (collaboratorRows.length === 0) return jsonResponse({ ok: false, error: 'not_found' }, 404);

  const id = crypto.randomUUID();
  await db.insert(collaboratorRules).values({ id, collaboratorId, ...parsed.data });
  await logAudit(db, { actorUserId: session.userId, actorEmail: session.email, action: 'collaborator_rule_created', targetType: 'collaborator', targetId: collaboratorId });

  return jsonResponse({ ok: true, id }, 201);
};
