import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq, isNull } from 'drizzle-orm';
import { createDb, featureFlags } from '@inverdocs/database';
import { setFeatureFlagSchema } from '@inverdocs/validation';
import { logSystemAudit } from '../../lib/system-audit';

export const prerender = false;

export const POST: APIRoute = async ({ request, locals }) => {
  const db = createDb(env.DB);

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return new Response('invalid_body', { status: 400 });
  }
  const parsed = setFeatureFlagSchema.safeParse(rawBody);
  if (!parsed.success) {
    return new Response(parsed.error.issues.map((i) => i.message).join('; '), { status: 400 });
  }
  const { key, scope, scopeId, enabled } = parsed.data;

  const condition = and(
    eq(featureFlags.key, key),
    eq(featureFlags.scope, scope),
    scopeId ? eq(featureFlags.scopeId, scopeId) : isNull(featureFlags.scopeId),
  );
  const [existing] = await db.select().from(featureFlags).where(condition).limit(1);
  if (existing) {
    await db.update(featureFlags).set({ enabled, updatedAt: new Date() }).where(eq(featureFlags.id, existing.id));
  } else {
    await db.insert(featureFlags).values({ id: crypto.randomUUID(), key, scope, scopeId: scopeId ?? null, enabled });
  }
  await logSystemAudit(db, locals.identity.email, 'feature_flag_set', 'feature_flag', key, `scope=${scope} enabled=${enabled}`);

  return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json' } });
};

export const DELETE: APIRoute = async ({ request, locals }) => {
  const db = createDb(env.DB);
  const url = new URL(request.url);
  const id = url.searchParams.get('id');
  if (!id) return new Response('missing_id', { status: 400 });

  const [existing] = await db.select().from(featureFlags).where(eq(featureFlags.id, id)).limit(1);
  if (!existing) return new Response('not_found', { status: 404 });

  await db.delete(featureFlags).where(eq(featureFlags.id, id));
  await logSystemAudit(db, locals.identity.email, 'feature_flag_deleted', 'feature_flag', existing.key, `scope=${existing.scope}`);

  return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json' } });
};
