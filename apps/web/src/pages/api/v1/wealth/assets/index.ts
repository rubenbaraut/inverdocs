import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq, isNull } from 'drizzle-orm';
import { createDb, assets, assetValuations } from '@inverdocs/database';
import { createAssetSchema } from '@inverdocs/validation';
import { requireSession, isSession, jsonResponse } from '../../../../../lib/api';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  const db = createDb(env.DB);
  // Aislamiento: siempre filtrado por userId de la sesión, nunca por un id recibido del cliente.
  const rows = await db
    .select()
    .from(assets)
    .where(and(eq(assets.userId, session.userId), isNull(assets.archivedAt)));

  const withValuations = await Promise.all(
    rows.map(async (asset) => {
      const valuations = await db
        .select({ valueCents: assetValuations.valueCents, asOfDate: assetValuations.asOfDate, enteredAt: assetValuations.enteredAt })
        .from(assetValuations)
        .where(eq(assetValuations.assetId, asset.id));
      return { ...asset, valuations };
    }),
  );

  return jsonResponse({ ok: true, assets: withValuations }, 200);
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

  const parsed = createAssetSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const { name, type, ownershipPermille, notes, initialValueCents, asOfDate, purchasePriceCents, purchaseDate } = parsed.data;

  const db = createDb(env.DB);
  const assetId = crypto.randomUUID();
  await db.insert(assets).values({ id: assetId, userId: session.userId, name, type, ownershipPermille, notes, purchasePriceCents, purchaseDate });
  // Los inmuebles no tienen "Valor": su valor oficial es purchasePriceCents, no una valoración manual.
  if (initialValueCents !== undefined && asOfDate !== undefined) {
    await db.insert(assetValuations).values({ id: crypto.randomUUID(), assetId, valueCents: initialValueCents, asOfDate, source: 'manual' });
  }

  return jsonResponse({ ok: true, id: assetId }, 201);
};
