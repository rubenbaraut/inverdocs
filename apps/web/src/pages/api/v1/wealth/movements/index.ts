import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq, desc } from 'drizzle-orm';
import { createDb, movements, assets, liabilities } from '@inverdocs/database';
import { createMovementSchema } from '@inverdocs/validation';
import { requireSession, isSession, jsonResponse } from '../../../../../lib/api';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  const db = createDb(env.DB);
  const rows = await db
    .select()
    .from(movements)
    .where(eq(movements.userId, session.userId))
    .orderBy(desc(movements.date), desc(movements.createdAt));

  return jsonResponse({ ok: true, movements: rows }, 200);
};

export const POST: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const parsed = createMovementSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body', details: parsed.error.issues.map((i) => i.message) }, 400);
  }
  const data = parsed.data;

  const db = createDb(env.DB);

  // Aislamiento: cualquier activo/pasivo referenciado debe ser del mismo usuario.
  for (const assetId of [data.assetId, data.transferToAssetId].filter((v): v is string => Boolean(v))) {
    const owned = await db.select({ id: assets.id }).from(assets).where(and(eq(assets.id, assetId), eq(assets.userId, session.userId))).limit(1);
    if (owned.length === 0) {
      return jsonResponse({ ok: false, error: 'asset_not_found' }, 400);
    }
  }
  if (data.liabilityId) {
    const owned = await db
      .select({ id: liabilities.id })
      .from(liabilities)
      .where(and(eq(liabilities.id, data.liabilityId), eq(liabilities.userId, session.userId)))
      .limit(1);
    if (owned.length === 0) {
      return jsonResponse({ ok: false, error: 'liability_not_found' }, 400);
    }
  }

  const id = crypto.randomUUID();
  await db.insert(movements).values({ id, userId: session.userId, ...data });

  return jsonResponse({ ok: true, id }, 201);
};
