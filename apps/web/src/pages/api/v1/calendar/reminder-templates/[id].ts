import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq } from 'drizzle-orm';
import { createDb, reminderTemplates } from '@inverdocs/database';
import { updateReminderTemplateSchema } from '@inverdocs/validation';
import { requireSession, isSession, jsonResponse } from '../../../../../lib/api';

export const prerender = false;

/** Ajustar leadDays/active de una plantilla propia (el resto de campos son fijos, ver reminderTemplates). */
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
  const parsed = updateReminderTemplateSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const db = createDb(env.DB);
  const result = await db
    .update(reminderTemplates)
    .set({ ...parsed.data, updatedAt: new Date() })
    .where(and(eq(reminderTemplates.id, id), eq(reminderTemplates.userId, session.userId)))
    .returning({ id: reminderTemplates.id });

  if (result.length === 0) {
    return jsonResponse({ ok: false, error: 'not_found' }, 404);
  }
  return jsonResponse({ ok: true }, 200);
};
