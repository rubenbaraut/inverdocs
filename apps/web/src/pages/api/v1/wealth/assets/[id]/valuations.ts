import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq } from 'drizzle-orm';
import { createDb, assets, assetValuations } from '@inverdocs/database';
import { createAssetValuationSchema } from '@inverdocs/validation';
import { requireSession, isSession, jsonResponse } from '../../../../../../lib/api';

export const prerender = false;

export const POST: APIRoute = async ({ request, params }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;
  const assetId = params.id;
  if (!assetId) return jsonResponse({ ok: false, error: 'not_found' }, 404);

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const parsed = createAssetValuationSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const db = createDb(env.DB);
  // Comprueba la propiedad del activo antes de insertar: aislamiento entre usuarios.
  const owned = await db
    .select({ id: assets.id })
    .from(assets)
    .where(and(eq(assets.id, assetId), eq(assets.userId, session.userId)))
    .limit(1);
  if (owned.length === 0) {
    return jsonResponse({ ok: false, error: 'not_found' }, 404);
  }

  // Fila de solo-inserción (histórico híbrido, ver packages/wealth/src/history.ts): nunca se actualiza una existente.
  await db.insert(assetValuations).values({ id: crypto.randomUUID(), assetId, ...parsed.data, source: 'manual' });

  return jsonResponse({ ok: true }, 201);
};
