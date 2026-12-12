import { eq, gte, sum } from 'drizzle-orm';
import { createDb, aiSettings, aiUsageLog, type AIFeature } from '@inverdocs/database';
import { hasBudgetRemaining, startOfMonthUTC, MockAIProvider, type AIProvider } from '@inverdocs/ai';

type Db = ReturnType<typeof createDb>;

/** Única fila de ajustes global; se crea perezosamente desactivada si no existe (ver schema: valores por defecto ya son "todo apagado"). */
export async function getAiSettings(db: Db) {
  const rows = await db.select().from(aiSettings).where(eq(aiSettings.id, 'global')).limit(1);
  if (rows.length > 0) return rows[0];
  await db.insert(aiSettings).values({ id: 'global' }).onConflictDoNothing();
  const seeded = await db.select().from(aiSettings).where(eq(aiSettings.id, 'global')).limit(1);
  return seeded[0];
}

export async function spentCentsThisMonth(db: Db): Promise<number> {
  const since = startOfMonthUTC(new Date());
  const rows = await db.select({ total: sum(aiUsageLog.estimatedCostCents) }).from(aiUsageLog).where(gte(aiUsageLog.createdAt, since));
  return Number(rows[0]?.total ?? 0);
}

export async function recordAiUsage(db: Db, userId: string, feature: AIFeature, estimatedCostCents: number): Promise<void> {
  await db.insert(aiUsageLog).values({ id: crypto.randomUUID(), userId, feature, estimatedCostCents });
}

/** Resuelve el proveedor activo. Solo existe 'mock' por ahora: ver docs/known-issues.md sobre qué falta para un proveedor real. */
export function resolveAiProvider(providerId: string): AIProvider {
  if (providerId !== 'mock') {
    throw new Error(`proveedor de IA desconocido o no configurado: "${providerId}"`);
  }
  return new MockAIProvider();
}

export interface AiGateResult {
  allowed: boolean;
  reason?: 'disabled' | 'feature_disabled' | 'budget_exceeded';
}

export async function checkAiGate(db: Db, feature: 'extraction' | 'assistant'): Promise<{ gate: AiGateResult; settings: Awaited<ReturnType<typeof getAiSettings>> }> {
  const settings = await getAiSettings(db);
  if (!settings.enabled) return { gate: { allowed: false, reason: 'disabled' }, settings };
  if (feature === 'extraction' && !settings.extractionEnabled) return { gate: { allowed: false, reason: 'feature_disabled' }, settings };
  if (feature === 'assistant' && !settings.assistantEnabled) return { gate: { allowed: false, reason: 'feature_disabled' }, settings };
  const spent = await spentCentsThisMonth(db);
  if (!hasBudgetRemaining(spent, settings.monthlyBudgetCents)) return { gate: { allowed: false, reason: 'budget_exceeded' }, settings };
  return { gate: { allowed: true }, settings };
}
