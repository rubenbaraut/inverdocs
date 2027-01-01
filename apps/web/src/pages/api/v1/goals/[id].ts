import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq } from 'drizzle-orm';
import { createDb, goals } from '@inverdocs/database';
import { updateGoalSchema } from '@inverdocs/validation';
import { requireSession, isSession, jsonResponse } from '../../../../lib/api';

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
  const parsed = updateGoalSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body', details: parsed.error.issues.map((i) => i.message) }, 400);
  }

  const db = createDb(env.DB);
  const result = await db
    .update(goals)
    .set({ ...parsed.data, updatedAt: new Date() })
    .where(and(eq(goals.id, id), eq(goals.userId, session.userId)))
    .returning({ id: goals.id });

  if (result.length === 0) return jsonResponse({ ok: false, error: 'not_found' }, 404);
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
    const existing = await db.select({ id: goals.id }).from(goals).where(and(eq(goals.id, id), eq(goals.userId, session.userId))).limit(1);
    if (existing.length === 0) return jsonResponse({ ok: false, error: 'not_found' }, 404);
    await db.delete(goals).where(and(eq(goals.id, id), eq(goals.userId, session.userId)));
    return jsonResponse({ ok: true }, 200);
  }

  const result = await db
    .update(goals)
    .set({ archivedAt: new Date() })
    .where(and(eq(goals.id, id), eq(goals.userId, session.userId)))
    .returning({ id: goals.id });

  if (result.length === 0) return jsonResponse({ ok: false, error: 'not_found' }, 404);
  return jsonResponse({ ok: true }, 200);
};
