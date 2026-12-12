import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { createDb, assets, assetValuations, liabilities, liabilityValuations, movements, goals } from '@inverdocs/database';
import { requireSession, isSession } from '../../../../lib/api';

export const prerender = false;

/**
 * Exportación completa del patrimonio e histórico (DECISIONES.md bloque 5):
 * TODO lo propio del usuario, activos/pasivos archivados incluidos (el
 * archivado no es un borrado), para que sea una copia fiel, no un resumen.
 */
export const GET: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  const db = createDb(env.DB);
  const [assetRows, liabilityRows, movementRows, goalRows] = await Promise.all([
    db.select().from(assets).where(eq(assets.userId, session.userId)),
    db.select().from(liabilities).where(eq(liabilities.userId, session.userId)),
    db.select().from(movements).where(eq(movements.userId, session.userId)),
    db.select().from(goals).where(eq(goals.userId, session.userId)),
  ]);

  const assetsWithValuations = await Promise.all(
    assetRows.map(async (a) => ({ ...a, valuations: await db.select().from(assetValuations).where(eq(assetValuations.assetId, a.id)) })),
  );
  const liabilitiesWithValuations = await Promise.all(
    liabilityRows.map(async (l) => ({ ...l, valuations: await db.select().from(liabilityValuations).where(eq(liabilityValuations.liabilityId, l.id)) })),
  );

  const payload = {
    exportedAt: new Date().toISOString(),
    assets: assetsWithValuations,
    liabilities: liabilitiesWithValuations,
    movements: movementRows,
    goals: goalRows,
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Content-Disposition': 'attachment; filename="inverdocs-export.json"',
      'Cache-Control': 'private, no-store',
    },
  });
};
