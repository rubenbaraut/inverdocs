import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { createDb, reminderTemplates } from '@inverdocs/database';
import { requireSession, isSession, jsonResponse } from '../../../../../lib/api';
import { ensureDefaultReminderTemplates } from '../../../../../lib/calendar';

export const prerender = false;

/** Lista las plantillas de aviso del usuario, creando antes las que le falten por defecto (ver DEFAULT_REMINDER_TEMPLATES). */
export const GET: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  const db = createDb(env.DB);
  await ensureDefaultReminderTemplates(db, session.userId);
  const rows = await db.select().from(reminderTemplates).where(eq(reminderTemplates.userId, session.userId));

  return jsonResponse({ ok: true, templates: rows }, 200);
};
