import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq } from 'drizzle-orm';
import { createDb, liabilities, assets } from '@inverdocs/database';
import { updateLiabilitySchema } from '@inverdocs/validation';
import { requireSession, isSession, jsonResponse } from '../../../../../lib/api';
import { deleteLiabilityCascade } from '../../../../../lib/hardDelete';
import { syncLiabilityReviewCalendarEntries, resolveUserLocale } from '../../../../../lib/calendar';

export const prerender = false;

export const PATCH: APIRoute = async ({ request, params }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;
  const id = params.id;
  if (!id) return jsonResponse({ ok: false, error: 'not_found' }, 404);

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const parsed = updateLiabilitySchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const db = createDb(env.DB);

  if (parsed.data.linkedAssetId) {
    const owned = await db.select({ id: assets.id }).from(assets).where(and(eq(assets.id, parsed.data.linkedAssetId), eq(assets.userId, session.userId))).limit(1);
    if (owned.length === 0) return jsonResponse({ ok: false, error: 'asset_not_found' }, 400);
  }

  const result = await db
    .update(liabilities)
    .set({ ...parsed.data, updatedAt: new Date() })
    .where(and(eq(liabilities.id, id), eq(liabilities.userId, session.userId)))
    .returning();

  if (result.length === 0) {
    return jsonResponse({ ok: false, error: 'not_found' }, 404);
  }

  if (parsed.data.reviewDate) {
    const updated = result[0];
    const locale = await resolveUserLocale(db, session.userId);
    await syncLiabilityReviewCalendarEntries(db, session.userId, { id: updated.id, name: updated.name, reviewDate: parsed.data.reviewDate }, locale);
  }

  return jsonResponse({ ok: true }, 200);
};

export const DELETE: APIRoute = async ({ request, params }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;
  const id = params.id;
  if (!id) return jsonResponse({ ok: false, error: 'not_found' }, 404);

  const db = createDb(env.DB);
  const hard = new URL(request.url).searchParams.get('hard') === '1';

  if (hard) {
    const existing = await db.select({ id: liabilities.id }).from(liabilities).where(and(eq(liabilities.id, id), eq(liabilities.userId, session.userId))).limit(1);
    if (existing.length === 0) return jsonResponse({ ok: false, error: 'not_found' }, 404);
    await deleteLiabilityCascade(db, env, session.userId, id);
    return jsonResponse({ ok: true }, 200);
  }

  const result = await db
    .update(liabilities)
    .set({ archivedAt: new Date() })
    .where(and(eq(liabilities.id, id), eq(liabilities.userId, session.userId)))
    .returning({ id: liabilities.id });

  if (result.length === 0) {
    return jsonResponse({ ok: false, error: 'not_found' }, 404);
  }
  return jsonResponse({ ok: true }, 200);
};
