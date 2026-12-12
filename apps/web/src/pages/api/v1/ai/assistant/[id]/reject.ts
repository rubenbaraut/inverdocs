import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq } from 'drizzle-orm';
import { createDb, aiAssistantProposals } from '@inverdocs/database';
import { requireSession, isSession, jsonResponse } from '../../../../../../lib/api';

export const prerender = false;

export const POST: APIRoute = async ({ request, params }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;
  const id = params.id;
  if (!id) return jsonResponse({ ok: false, error: 'not_found' }, 404);

  const db = createDb(env.DB);
  const updated = await db
    .update(aiAssistantProposals)
    .set({ status: 'rejected' })
    .where(and(eq(aiAssistantProposals.id, id), eq(aiAssistantProposals.userId, session.userId), eq(aiAssistantProposals.status, 'pending')))
    .returning({ id: aiAssistantProposals.id });

  if (updated.length === 0) return jsonResponse({ ok: false, error: 'not_found' }, 404);
  return jsonResponse({ ok: true }, 200);
};
