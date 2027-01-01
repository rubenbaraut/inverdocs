import { and, eq, inArray } from 'drizzle-orm';
import {
  createDb,
  assets,
  assetValuations,
  liabilities,
  liabilityValuations,
  liabilityBonifications,
  insurancePolicies,
  calendarSeries,
  calendarOccurrences,
  documents,
} from '@inverdocs/database';

type Db = ReturnType<typeof createDb>;
type Env = { DOCUMENTS: R2Bucket };

/**
 * Borrado real (irreversible), a petición explícita del propietario
 * (2027-01-01): hasta ahora todo era "archivar, nunca borrar" (ver comentarios
 * "Archivar, nunca borrar" en los endpoints DELETE). El archivado se mantiene
 * como opción por defecto; esto es la opción adicional de borrado definitivo,
 * que el usuario confirma en el frontend viendo antes qué se va a perder.
 * No se apoya en el cascade de FKs de D1 (algunas relaciones son 'set null',
 * no 'cascade', y conviene no depender de que las FKs estén activas): borra
 * explícitamente cada tabla dependiente.
 */

async function deleteCalendarSeriesByIds(db: Db, userId: string, seriesIds: string[]): Promise<void> {
  if (seriesIds.length === 0) return;
  await db.delete(calendarOccurrences).where(and(eq(calendarOccurrences.userId, userId), inArray(calendarOccurrences.seriesId, seriesIds)));
  await db.delete(calendarSeries).where(and(eq(calendarSeries.userId, userId), inArray(calendarSeries.id, seriesIds)));
}

async function deleteCalendarSeriesByTemplateKeys(db: Db, userId: string, templateKeys: string[]): Promise<void> {
  const rows = await db
    .select({ id: calendarSeries.id })
    .from(calendarSeries)
    .where(and(eq(calendarSeries.userId, userId), inArray(calendarSeries.templateKey, templateKeys)));
  await deleteCalendarSeriesByIds(db, userId, rows.map((r) => r.id));
}

async function deleteInsurancePolicyHard(db: Db, userId: string, policyId: string): Promise<void> {
  await deleteCalendarSeriesByTemplateKeys(db, userId, [
    `seguro_prima_${policyId}`,
    `seguro_vencimiento_${policyId}`,
    `seguro_vencimiento_${policyId}_aviso`,
  ]);
  await db.delete(insurancePolicies).where(and(eq(insurancePolicies.id, policyId), eq(insurancePolicies.userId, userId)));
}

async function deleteDocumentsHard(db: Db, env: Env, userId: string, where: { assetId?: string; liabilityId?: string }): Promise<void> {
  const condition = where.assetId
    ? and(eq(documents.userId, userId), eq(documents.assetId, where.assetId))
    : and(eq(documents.userId, userId), eq(documents.liabilityId, where.liabilityId!));
  const rows = await db.select({ id: documents.id, r2Key: documents.r2Key }).from(documents).where(condition);
  for (const doc of rows) {
    await db.delete(documents).where(and(eq(documents.id, doc.id), eq(documents.userId, userId)));
    await env.DOCUMENTS.delete(doc.r2Key);
  }
}

/** Borra la póliza y todo lo que cuelga de ella (calendario). Exportado para el endpoint de pólizas. */
export async function deleteInsurancePolicyCascade(db: Db, userId: string, policyId: string): Promise<void> {
  await deleteInsurancePolicyHard(db, userId, policyId);
}

/** Borra la serie de calendario y sus ocurrencias. Exportado para el endpoint de series. */
export async function deleteCalendarSeriesCascade(db: Db, userId: string, seriesId: string): Promise<void> {
  await deleteCalendarSeriesByIds(db, userId, [seriesId]);
}

/**
 * Borra un activo y todo lo que depende de él: valoraciones, pólizas de
 * seguro (con su calendario), series de calendario propias (alquiler, IBI,
 * avisos), documentos (con su objeto R2), y desvincula cualquier pasivo que
 * apuntara a él como activo vinculado (p. ej. una hipoteca).
 */
export async function deleteAssetCascade(db: Db, env: Env, userId: string, assetId: string): Promise<void> {
  const policies = await db.select({ id: insurancePolicies.id }).from(insurancePolicies).where(and(eq(insurancePolicies.userId, userId), eq(insurancePolicies.assetId, assetId)));
  for (const p of policies) await deleteInsurancePolicyHard(db, userId, p.id);

  const seriesRows = await db.select({ id: calendarSeries.id }).from(calendarSeries).where(and(eq(calendarSeries.userId, userId), eq(calendarSeries.assetId, assetId)));
  await deleteCalendarSeriesByIds(db, userId, seriesRows.map((r) => r.id));

  await db.delete(assetValuations).where(eq(assetValuations.assetId, assetId));
  await deleteDocumentsHard(db, env, userId, { assetId });
  await db.update(liabilities).set({ linkedAssetId: null }).where(and(eq(liabilities.userId, userId), eq(liabilities.linkedAssetId, assetId)));
  await db.delete(assets).where(and(eq(assets.id, assetId), eq(assets.userId, userId)));
}

/**
 * Borra un pasivo y todo lo que depende de él: valoraciones, bonificaciones,
 * pólizas de seguro vinculadas (p. ej. seguro de vida de una hipoteca), sus
 * series de calendario (cuota, revisión de tipo...) y documentos.
 */
export async function deleteLiabilityCascade(db: Db, env: Env, userId: string, liabilityId: string): Promise<void> {
  const policies = await db.select({ id: insurancePolicies.id }).from(insurancePolicies).where(and(eq(insurancePolicies.userId, userId), eq(insurancePolicies.liabilityId, liabilityId)));
  for (const p of policies) await deleteInsurancePolicyHard(db, userId, p.id);

  const seriesRows = await db.select({ id: calendarSeries.id }).from(calendarSeries).where(and(eq(calendarSeries.userId, userId), eq(calendarSeries.liabilityId, liabilityId)));
  await deleteCalendarSeriesByIds(db, userId, seriesRows.map((r) => r.id));

  await db.delete(liabilityValuations).where(eq(liabilityValuations.liabilityId, liabilityId));
  await db.delete(liabilityBonifications).where(eq(liabilityBonifications.liabilityId, liabilityId));
  await deleteDocumentsHard(db, env, userId, { liabilityId });
  await db.delete(liabilities).where(and(eq(liabilities.id, liabilityId), eq(liabilities.userId, userId)));
}
