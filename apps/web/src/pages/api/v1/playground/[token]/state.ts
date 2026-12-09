import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { createDb, playgroundDocuments } from '@inverdocs/database';
import { resolvePlaygroundToken, playgroundCaseExpired } from '../../../../../lib/playground';

export const prerender = false;

function jsonResponse(body: unknown, status: number) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

export const GET: APIRoute = async ({ params }) => {
  const token = params.token;
  if (!token) return jsonResponse({ ok: false, error: 'not_found' }, 404);

  const db = createDb(env.DB);
  const resolved = await resolvePlaygroundToken(db, token);
  if (!resolved) return jsonResponse({ ok: false, error: 'not_found' }, 404);
  if (playgroundCaseExpired(resolved.expiresAt)) return jsonResponse({ ok: false, error: 'expired' }, 410);

  const documents = await db
    .select()
    .from(playgroundDocuments)
    .where(eq(playgroundDocuments.caseId, resolved.caseId))
    .orderBy(playgroundDocuments.position);

  return jsonResponse(
    {
      ok: true,
      role: resolved.role,
      case: {
        title: resolved.title,
        template: resolved.template,
        expiresAt: resolved.expiresAt.toISOString(),
      },
      documents: documents.map((d) => ({
        id: d.id,
        label: d.label,
        status: d.status,
        rejectionReason: d.rejectionReason,
      })),
    },
    200,
  );
};
