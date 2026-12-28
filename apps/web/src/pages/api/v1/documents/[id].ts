import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq } from 'drizzle-orm';
import { createDb, documents } from '@inverdocs/database';
import { requireSession, isSession, jsonResponse } from '../../../../lib/api';

export const prerender = false;

/** Descarga autenticada: nunca una URL pública de R2, siempre a través de la sesión y el aislamiento por usuario. */
export const GET: APIRoute = async ({ request, params }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;
  const id = params.id;
  if (!id) return jsonResponse({ ok: false, error: 'not_found' }, 404);

  const db = createDb(env.DB);
  const rows = await db
    .select()
    .from(documents)
    .where(and(eq(documents.id, id), eq(documents.userId, session.userId)))
    .limit(1);
  if (rows.length === 0) return jsonResponse({ ok: false, error: 'not_found' }, 404);
  const doc = rows[0];

  const object = await env.DOCUMENTS.get(doc.r2Key);
  if (!object) return jsonResponse({ ok: false, error: 'not_found' }, 404);

  // Fotos y vídeos se muestran en la propia página (miniatura/reproductor);
  // el resto de documentos se descargan, como hasta ahora.
  const disposition = doc.mimeType.startsWith('image/') || doc.mimeType.startsWith('video/') ? 'inline' : 'attachment';

  return new Response(object.body, {
    status: 200,
    headers: {
      'Content-Type': doc.mimeType,
      'Content-Disposition': `${disposition}; filename="${doc.filename.replace(/"/g, '')}"`,
      'Cache-Control': 'private, no-store',
    },
  });
};

/** Eliminación coherente: borra el objeto R2 y la fila D1 a la vez, nunca uno sin el otro. */
export const DELETE: APIRoute = async ({ request, params }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;
  const id = params.id;
  if (!id) return jsonResponse({ ok: false, error: 'not_found' }, 404);

  const db = createDb(env.DB);
  const rows = await db
    .select({ r2Key: documents.r2Key })
    .from(documents)
    .where(and(eq(documents.id, id), eq(documents.userId, session.userId)))
    .limit(1);
  if (rows.length === 0) return jsonResponse({ ok: false, error: 'not_found' }, 404);

  await db.delete(documents).where(and(eq(documents.id, id), eq(documents.userId, session.userId)));
  await env.DOCUMENTS.delete(rows[0].r2Key);

  return jsonResponse({ ok: true }, 200);
};
