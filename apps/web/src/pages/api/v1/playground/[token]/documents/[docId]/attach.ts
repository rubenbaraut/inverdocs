import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq } from 'drizzle-orm';
import { createDb, playgroundDocuments } from '@inverdocs/database';
import { attachPlaygroundDocumentSchema } from '@inverdocs/validation';
import { resolvePlaygroundToken, playgroundCaseExpired, PLAYGROUND_SAMPLE_FILES } from '../../../../../../../lib/playground';

export const prerender = false;

function jsonResponse(body: unknown, status: number) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

export const POST: APIRoute = async ({ params, request }) => {
  const token = params.token;
  const docId = params.docId;
  if (!token || !docId) return jsonResponse({ ok: false, error: 'not_found' }, 404);

  const db = createDb(env.DB);
  const resolved = await resolvePlaygroundToken(db, token);
  if (!resolved) return jsonResponse({ ok: false, error: 'not_found' }, 404);
  if (resolved.role !== 'client') return jsonResponse({ ok: false, error: 'forbidden' }, 403);
  if (playgroundCaseExpired(resolved.expiresAt)) return jsonResponse({ ok: false, error: 'expired' }, 410);

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const parsed = attachPlaygroundDocumentSchema.safeParse(rawBody);
  if (!parsed.success || !PLAYGROUND_SAMPLE_FILES.includes(parsed.data.sampleFileId as (typeof PLAYGROUND_SAMPLE_FILES)[number])) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const rows = await db
    .select()
    .from(playgroundDocuments)
    .where(and(eq(playgroundDocuments.id, docId), eq(playgroundDocuments.caseId, resolved.caseId)))
    .limit(1);
  if (!rows[0]) return jsonResponse({ ok: false, error: 'not_found' }, 404);
  if (rows[0].status === 'approved') {
    return jsonResponse({ ok: false, error: 'already_approved' }, 409);
  }

  await db
    .update(playgroundDocuments)
    .set({ status: 'received', sampleFileId: parsed.data.sampleFileId, rejectionReason: null, updatedAt: new Date() })
    .where(eq(playgroundDocuments.id, docId));

  return jsonResponse({ ok: true }, 200);
};
