import { and, eq, isNull } from 'drizzle-orm';
import { createDb, assets, assetValuations, liabilities, liabilityValuations } from '@inverdocs/database';
import { computeNetWorth, currentValue, type AssetSnapshot, type LiabilitySnapshot } from '@inverdocs/wealth';

type Db = ReturnType<typeof createDb>;

/**
 * Valor actual de la métrica de un objetivo. 'manual' no se resuelve aquí: la
 * llama quien tiene el valor guardado en el propio objetivo
 * (`goals.manualCurrentCents`), nunca inventado.
 */
export async function resolveAutoMetricValue(db: Db, userId: string, metric: 'net_worth' | 'total_debt'): Promise<number> {
  const today = new Date().toISOString().slice(0, 10);

  const assetRows = await db.select().from(assets).where(and(eq(assets.userId, userId), isNull(assets.archivedAt)));
  const liabilityRows = await db.select().from(liabilities).where(and(eq(liabilities.userId, userId), isNull(liabilities.archivedAt)));

  const assetSnapshots: AssetSnapshot[] = [];
  for (const a of assetRows) {
    const valuations = await db.select().from(assetValuations).where(eq(assetValuations.assetId, a.id));
    const value = currentValue(valuations.map((v) => ({ ...v, enteredAt: v.enteredAt.getTime() })), today);
    if (value != null) assetSnapshots.push({ id: a.id, type: a.type as AssetSnapshot['type'], ownershipPermille: a.ownershipPermille, valueCents: value });
  }
  const liabilitySnapshots: LiabilitySnapshot[] = [];
  for (const l of liabilityRows) {
    const valuations = await db.select().from(liabilityValuations).where(eq(liabilityValuations.liabilityId, l.id));
    const value = currentValue(valuations.map((v) => ({ ...v, enteredAt: v.enteredAt.getTime() })), today);
    if (value != null) liabilitySnapshots.push({ id: l.id, type: l.type as LiabilitySnapshot['type'], ownershipPermille: l.ownershipPermille, valueCents: value });
  }

  const breakdown = computeNetWorth(assetSnapshots, liabilitySnapshots);
  return metric === 'net_worth' ? breakdown.netWorthCents : breakdown.totalLiabilitiesCents;
}
