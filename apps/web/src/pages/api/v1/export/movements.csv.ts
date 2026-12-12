import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { createDb, movements } from '@inverdocs/database';
import { requireSession, isSession } from '../../../../lib/api';
import { movementsToCsv } from '../../../../lib/import-export';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  const db = createDb(env.DB);
  const rows = await db
    .select({ date: movements.date, type: movements.type, amountCents: movements.amountCents, category: movements.category, note: movements.note })
    .from(movements)
    .where(eq(movements.userId, session.userId));

  const csv = movementsToCsv(rows);
  return new Response(csv, {
    status: 200,
    headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="movimientos.csv"', 'Cache-Control': 'private, no-store' },
  });
};
