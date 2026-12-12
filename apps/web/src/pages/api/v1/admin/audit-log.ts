import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { desc } from 'drizzle-orm';
import { createDb, auditLog } from '@inverdocs/database';
import { requireOwnerSession, isSession, jsonResponse } from '../../../../lib/api';

export const prerender = false;

const MAX_ROWS = 200;

/** Auditoría mínima (DECISIONES.md bloque 7): solo el propietario puede leerla, más reciente primero, acotada para no convertirse en un volcado sin límite. */
export const GET: APIRoute = async ({ request }) => {
  const session = await requireOwnerSession(request);
  if (!isSession(session)) return session;

  const db = createDb(env.DB);
  const rows = await db.select().from(auditLog).orderBy(desc(auditLog.createdAt)).limit(MAX_ROWS);

  return jsonResponse({ ok: true, entries: rows }, 200);
};
