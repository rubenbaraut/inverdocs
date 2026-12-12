import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq } from 'drizzle-orm';
import { createDb, documentExtractions } from '@inverdocs/database';
import { requireSession, isSession, jsonResponse } from '../../../../../../lib/api';

export const prerender = false;

export const POST: APIRoute = async ({ request, params }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;
  const id = params.id;
  if (!id) return jsonResponse({ ok: false, error: 'not_found' }, 404);

  const db = createDb(env.DB);
  const updated = await db
    .update(documentExtractions)
    .set({ status: 'rejected', reviewedAt: new Date() })
    .where(and(eq(documentExtractions.id, id), eq(documentExtractions.userId, session.userId), eq(documentExtractions.status, 'pending_review')))
    .returning({ id: documentExtractions.id });

  if (updated.length === 0) return jsonResponse({ ok: false, error: 'not_found' }, 404);
  return jsonResponse({ ok: true }, 200);
};
