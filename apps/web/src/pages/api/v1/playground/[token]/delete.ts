import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { createDb, playgroundCases } from '@inverdocs/database';
import { resolvePlaygroundToken } from '../../../../../lib/playground';

export const prerender = false;

function jsonResponse(body: unknown, status: number) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

export const POST: APIRoute = async ({ params }) => {
  const token = params.token;
  if (!token) return jsonResponse({ ok: false, error: 'not_found' }, 404);

  const db = createDb(env.DB);
  const resolved = await resolvePlaygroundToken(db, token);
  if (!resolved) return jsonResponse({ ok: false, error: 'not_found' }, 404);
  if (resolved.role !== 'owner') return jsonResponse({ ok: false, error: 'forbidden' }, 403);

  await db.delete(playgroundCases).where(eq(playgroundCases.id, resolved.caseId));

  return jsonResponse({ ok: true }, 200);
};
