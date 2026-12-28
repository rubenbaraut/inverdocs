import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { createDb, users } from '@inverdocs/database';
import { updateLocaleSchema } from '@inverdocs/validation';
import { requireSession, isSession, jsonResponse } from '../../../../lib/api';

export const prerender = false;

// Se llama con navigator.sendBeacon al elegir idioma en el desplegable de
// usuario (ver AppHeader.astro): el beacon no permite cabeceras propias, así
// que el body se parsea como JSON sin mirar Content-Type.
export const POST: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const parsed = updateLocaleSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const db = createDb(env.DB);
  await db.update(users).set({ locale: parsed.data.locale, updatedAt: new Date() }).where(eq(users.id, session.userId));

  return jsonResponse({ ok: true }, 200);
};
