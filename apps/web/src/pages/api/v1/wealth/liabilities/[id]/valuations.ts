import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq } from 'drizzle-orm';
import { createDb, liabilities, liabilityValuations } from '@inverdocs/database';
import { createLiabilityValuationSchema } from '@inverdocs/validation';
import { requireSession, isSession, jsonResponse } from '../../../../../../lib/api';

export const prerender = false;

export const POST: APIRoute = async ({ request, params }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;
  const liabilityId = params.id;
  if (!liabilityId) return jsonResponse({ ok: false, error: 'not_found' }, 404);

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const parsed = createLiabilityValuationSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const db = createDb(env.DB);
  const owned = await db
    .select({ id: liabilities.id })
    .from(liabilities)
    .where(and(eq(liabilities.id, liabilityId), eq(liabilities.userId, session.userId)))
    .limit(1);
  if (owned.length === 0) {
    return jsonResponse({ ok: false, error: 'not_found' }, 404);
  }

  await db.insert(liabilityValuations).values({ id: crypto.randomUUID(), liabilityId, ...parsed.data, source: 'manual' });

  return jsonResponse({ ok: true }, 201);
};
