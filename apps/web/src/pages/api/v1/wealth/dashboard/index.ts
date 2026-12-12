import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq, isNull } from 'drizzle-orm';
import { createDb, assets, assetValuations, liabilities, liabilityValuations, dashboardPreferences } from '@inverdocs/database';
import { computeNetWorth, currentValue, type AssetSnapshot, type LiabilitySnapshot } from '@inverdocs/wealth';
import { requireSession, isSession, jsonResponse } from '../../../../../lib/api';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  const db = createDb(env.DB);

  const assetRows = await db
    .select()
    .from(assets)
    .where(and(eq(assets.userId, session.userId), isNull(assets.archivedAt)));
  const liabilityRows = await db
    .select()
    .from(liabilities)
    .where(and(eq(liabilities.userId, session.userId), isNull(liabilities.archivedAt)));

  const assetSnapshots: AssetSnapshot[] = [];
  for (const a of assetRows) {
    const valuationRows = await db
      .select({ valueCents: assetValuations.valueCents, asOfDate: assetValuations.asOfDate, enteredAt: assetValuations.enteredAt })
      .from(assetValuations)
      .where(eq(assetValuations.assetId, a.id));
    const value = currentValue(valuationRows.map((v) => ({ ...v, enteredAt: v.enteredAt.getTime() })));
    if (value !== null) {
      assetSnapshots.push({ id: a.id, type: a.type as AssetSnapshot['type'], ownershipPermille: a.ownershipPermille, valueCents: value });
    }
  }

  const liabilitySnapshots: LiabilitySnapshot[] = [];
  for (const l of liabilityRows) {
    const valuationRows = await db
      .select({ valueCents: liabilityValuations.valueCents, asOfDate: liabilityValuations.asOfDate, enteredAt: liabilityValuations.enteredAt })
      .from(liabilityValuations)
      .where(eq(liabilityValuations.liabilityId, l.id));
    const value = currentValue(valuationRows.map((v) => ({ ...v, enteredAt: v.enteredAt.getTime() })));
    if (value !== null) {
      liabilitySnapshots.push({ id: l.id, type: l.type as LiabilitySnapshot['type'], ownershipPermille: l.ownershipPermille, valueCents: value });
    }
  }

  const netWorth = computeNetWorth(assetSnapshots, liabilitySnapshots);

  const prefRows = await db.select().from(dashboardPreferences).where(eq(dashboardPreferences.userId, session.userId)).limit(1);
  const privacyMode = prefRows[0]?.privacyMode ?? false;

  return jsonResponse(
    {
      ok: true,
      netWorth,
      assetCount: assetRows.length,
      liabilityCount: liabilityRows.length,
      privacyMode,
    },
    200,
  );
};
