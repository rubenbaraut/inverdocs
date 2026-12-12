import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq } from 'drizzle-orm';
import { createDb, documents, documentExtractions } from '@inverdocs/database';
import { requireSession, isSession, jsonResponse } from '../../../../../../lib/api';

export const prerender = false;

export const GET: APIRoute = async ({ request, params }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;
  const documentId = params.id;
  if (!documentId) return jsonResponse({ ok: false, error: 'not_found' }, 404);

  const db = createDb(env.DB);
  const docRows = await db.select({ id: documents.id }).from(documents).where(and(eq(documents.id, documentId), eq(documents.userId, session.userId))).limit(1);
  if (docRows.length === 0) return jsonResponse({ ok: false, error: 'not_found' }, 404);

  const rows = await db.select().from(documentExtractions).where(eq(documentExtractions.documentId, documentId));
  return jsonResponse(
    {
      ok: true,
      extractions: rows.map((row) => ({ ...row, fields: JSON.parse(row.proposedFieldsJson), evidence: JSON.parse(row.evidenceJson) })),
    },
    200,
  );
};
