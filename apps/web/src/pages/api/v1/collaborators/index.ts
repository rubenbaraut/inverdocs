import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq } from 'drizzle-orm';
import { createDb, collaborators, collaboratorRules } from '@inverdocs/database';
import { createCollaboratorSchema } from '@inverdocs/validation';
import { ruleMatchesContext, sortByDisplayOrder } from '@inverdocs/collaborators';
import { requireSession, isSession, requireOwnerSession, jsonResponse } from '../../../../lib/api';
import { logAudit } from '../../../../lib/audit';

export const prerender = false;

/**
 * Visibilidad contextual (DECISIONES.md bloque 4): solo colaboradores
 * activos y no ocultos para el activo/pasivo consultado, ordenados sin
 * tener en cuenta ningún acuerdo comercial ("sin ranking por comisión").
 * Nunca expone `collaboratorAgreements` a este endpoint.
 */
export const GET: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  const url = new URL(request.url);
  const assetType = url.searchParams.get('assetType');
  const liabilityType = url.searchParams.get('liabilityType');
  const category = url.searchParams.get('category');

  const db = createDb(env.DB);
  const conditions = [eq(collaborators.active, true)];
  if (category) conditions.push(eq(collaborators.category, category));
  const activeCollaborators = await db
    .select({ id: collaborators.id, name: collaborators.name, category: collaborators.category })
    .from(collaborators)
    .where(and(...conditions));

  const visible = [];
  for (const collaborator of activeCollaborators) {
    const rules = await db.select().from(collaboratorRules).where(eq(collaboratorRules.collaboratorId, collaborator.id));
    // Sin reglas definidas todavía: visible por defecto (no bloqueado por una regla que no existe).
    const matches = rules.length === 0 || rules.some((rule) => ruleMatchesContext(rule, { assetType, liabilityType }));
    if (matches) {
      const displayOrder = rules.length > 0 ? Math.min(...rules.map((r) => r.displayOrder)) : 0;
      visible.push({ ...collaborator, displayOrder });
    }
  }

  return jsonResponse({ ok: true, collaborators: sortByDisplayOrder(visible) }, 200);
};

export const POST: APIRoute = async ({ request }) => {
  const session = await requireOwnerSession(request);
  if (!isSession(session)) return session;

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const parsed = createCollaboratorSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body', details: parsed.error.issues.map((i) => i.message) }, 400);
  }
  const data = parsed.data;

  const db = createDb(env.DB);
  const id = crypto.randomUUID();
  await db.insert(collaborators).values({
    id,
    name: data.name,
    category: data.category,
    countryCoverageJson: JSON.stringify(data.countryCoverage),
    regionCoverageJson: data.regionCoverage ? JSON.stringify(data.regionCoverage) : undefined,
    notes: data.notes,
  });
  await logAudit(db, { actorUserId: session.userId, actorEmail: session.email, action: 'collaborator_created', targetType: 'collaborator', targetId: id });

  return jsonResponse({ ok: true, id }, 201);
};
