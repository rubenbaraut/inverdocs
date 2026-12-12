import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq } from 'drizzle-orm';
import { createDb, collaborators, collaboratorRequests, assets, liabilities } from '@inverdocs/database';
import { createCollaboratorRequestSchema } from '@inverdocs/validation';
import { isMinimizedSelection } from '@inverdocs/collaborators';
import { requireSession, isSession, jsonResponse } from '../../../../../lib/api';
import { buildSharedFieldsSnapshot } from '../../../../../lib/collaborators';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  const db = createDb(env.DB);
  const rows = await db.select().from(collaboratorRequests).where(eq(collaboratorRequests.userId, session.userId));
  return jsonResponse({ ok: true, requests: rows.map((row) => ({ ...row, sharedFields: JSON.parse(row.sharedFieldsJson) })) }, 200);
};

/**
 * Solicitud interna voluntaria (DECISIONES.md bloque 4): el usuario elige
 * explícitamente qué campos compartir; nunca da acceso permanente al
 * patrimonio — `sharedFieldsJson` queda como una foto fija de ese momento,
 * no un enlace a `assets`/`liabilities`.
 */
export const POST: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const parsed = createCollaboratorRequestSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body', details: parsed.error.issues.map((i) => i.message) }, 400);
  }
  const data = parsed.data;
  if (!isMinimizedSelection(data.sharedFields)) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const db = createDb(env.DB);
  const collaboratorRows = await db.select({ id: collaborators.id, active: collaborators.active }).from(collaborators).where(eq(collaborators.id, data.collaboratorId)).limit(1);
  if (collaboratorRows.length === 0 || !collaboratorRows[0].active) {
    return jsonResponse({ ok: false, error: 'collaborator_not_found' }, 404);
  }

  let snapshot: Record<string, string | number | null> = {};
  if (data.assetId) {
    const assetRows = await db.select().from(assets).where(and(eq(assets.id, data.assetId), eq(assets.userId, session.userId))).limit(1);
    if (assetRows.length === 0) return jsonResponse({ ok: false, error: 'asset_not_found' }, 400);
    snapshot = buildSharedFieldsSnapshot(assetRows[0], data.sharedFields);
  } else if (data.liabilityId) {
    const liabilityRows = await db.select().from(liabilities).where(and(eq(liabilities.id, data.liabilityId), eq(liabilities.userId, session.userId))).limit(1);
    if (liabilityRows.length === 0) return jsonResponse({ ok: false, error: 'liability_not_found' }, 400);
    snapshot = buildSharedFieldsSnapshot(liabilityRows[0], data.sharedFields);
  }

  const id = crypto.randomUUID();
  await db.insert(collaboratorRequests).values({
    id,
    userId: session.userId,
    collaboratorId: data.collaboratorId,
    assetId: data.assetId,
    liabilityId: data.liabilityId,
    sharedFieldsJson: JSON.stringify(snapshot),
    purpose: data.purpose,
  });

  return jsonResponse({ ok: true, id }, 201);
};
