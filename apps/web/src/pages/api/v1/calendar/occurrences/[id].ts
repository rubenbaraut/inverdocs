import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq } from 'drizzle-orm';
import { createDb, calendarOccurrences } from '@inverdocs/database';
import { updateCalendarOccurrenceSchema } from '@inverdocs/validation';
import { requireSession, isSession, jsonResponse } from '../../../../../lib/api';

export const prerender = false;

/**
 * Edita UNA ocurrencia (mover fecha, cambiar importe/estado/nota). Se marca
 * como excepción: al regenerar la serie tras editar su regla, esta fecha
 * queda protegida y no se sustituye (fases/04-calendario.md).
 */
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
  const parsed = updateCalendarOccurrenceSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body', details: parsed.error.issues.map((i) => i.message) }, 400);
  }

  const db = createDb(env.DB);
  const result = await db
    .update(calendarOccurrences)
    .set({ ...parsed.data, isException: true, updatedAt: new Date() })
    .where(and(eq(calendarOccurrences.id, id), eq(calendarOccurrences.userId, session.userId)))
    .returning({ id: calendarOccurrences.id });

  if (result.length === 0) return jsonResponse({ ok: false, error: 'not_found' }, 404);
  return jsonResponse({ ok: true }, 200);
};
