import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq } from 'drizzle-orm';
import { createDb, movements } from '@inverdocs/database';
import { requireSession, isSession, jsonResponse } from '../../../../lib/api';
import { parseMovementsCsv } from '../../../../lib/import-export';

export const prerender = false;

/**
 * Importación idempotente de movimientos por CSV (DECISIONES.md bloque 5):
 * repetir la misma importación no duplica filas ya importadas, identificadas
 * por su `importHash` (ver lib/import-export.ts). Los errores se reportan
 * por fila sin abortar el resto del archivo.
 */
export const POST: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  const csv = await request.text();
  if (!csv.trim()) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const { rows, errors } = await parseMovementsCsv(csv, session.userId);

  const db = createDb(env.DB);
  let imported = 0;
  let skippedDuplicates = 0;
  for (const row of rows) {
    const existing = await db
      .select({ id: movements.id })
      .from(movements)
      .where(and(eq(movements.userId, session.userId), eq(movements.importHash, row.importHash)))
      .limit(1);
    if (existing.length > 0) {
      skippedDuplicates++;
      continue;
    }
    await db.insert(movements).values({
      id: crypto.randomUUID(),
      userId: session.userId,
      type: row.type,
      date: row.date,
      amountCents: row.amountCents,
      category: row.category,
      note: row.note,
      importHash: row.importHash,
    });
    imported++;
  }

  return jsonResponse({ ok: true, imported, skippedDuplicates, rowErrors: errors }, 200);
};
