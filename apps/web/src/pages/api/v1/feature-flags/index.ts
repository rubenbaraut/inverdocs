import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq, isNull } from 'drizzle-orm';
import { createDb, featureFlags } from '@inverdocs/database';
import { setFeatureFlagSchema } from '@inverdocs/validation';
import { requireOwnerSession, isSession, jsonResponse } from '../../../../lib/api';
import { logAudit } from '../../../../lib/audit';

export const prerender = false;

/** Solo el propietario ve y cambia los interruptores (DECISIONES.md bloque 7: "feature flags globales/usuario/grupo"); "grupo" queda fuera hasta que exista un concepto de grupo real. */
export const GET: APIRoute = async ({ request }) => {
  const session = await requireOwnerSession(request);
  if (!isSession(session)) return session;

  const db = createDb(env.DB);
  const rows = await db.select().from(featureFlags);
  return jsonResponse({ ok: true, flags: rows }, 200);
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
  const parsed = setFeatureFlagSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body', details: parsed.error.issues.map((i) => i.message) }, 400);
  }
  const data = parsed.data;

  const db = createDb(env.DB);
  const condition =
    data.scope === 'user'
      ? and(eq(featureFlags.key, data.key), eq(featureFlags.scope, 'user'), eq(featureFlags.scopeId, data.scopeId!))
      : and(eq(featureFlags.key, data.key), eq(featureFlags.scope, 'global'), isNull(featureFlags.scopeId));

  const existing = await db.select({ id: featureFlags.id }).from(featureFlags).where(condition).limit(1);
  if (existing.length > 0) {
    await db.update(featureFlags).set({ enabled: data.enabled, updatedAt: new Date() }).where(eq(featureFlags.id, existing[0].id));
  } else {
    await db.insert(featureFlags).values({ id: crypto.randomUUID(), key: data.key, scope: data.scope, scopeId: data.scopeId, enabled: data.enabled });
  }

  await logAudit(db, {
    actorUserId: session.userId,
    actorEmail: session.email,
    action: 'feature_flag_set',
    targetType: 'feature_flag',
    targetId: data.key,
    detail: `scope=${data.scope} enabled=${data.enabled}`,
  });

  return jsonResponse({ ok: true }, 200);
};
