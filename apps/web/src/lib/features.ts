import { eq, and, isNull } from 'drizzle-orm';
import { featureFlags, type Db } from '@inverdocs/database';

/**
 * Un flag de usuario manda sobre el global para esa misma clave si existe;
 * sin ninguna fila para la clave, se trata como desactivado (fail closed,
 * igual que el resto de interruptores del proyecto — ver `ai_settings`).
 */
export async function isFeatureEnabled(db: Db, key: string, userId?: string): Promise<boolean> {
  if (userId) {
    const userRows = await db
      .select({ enabled: featureFlags.enabled })
      .from(featureFlags)
      .where(and(eq(featureFlags.key, key), eq(featureFlags.scope, 'user'), eq(featureFlags.scopeId, userId)))
      .limit(1);
    if (userRows.length > 0) return userRows[0].enabled;
  }

  const globalRows = await db
    .select({ enabled: featureFlags.enabled })
    .from(featureFlags)
    .where(and(eq(featureFlags.key, key), eq(featureFlags.scope, 'global'), isNull(featureFlags.scopeId)))
    .limit(1);
  return globalRows[0]?.enabled ?? false;
}
