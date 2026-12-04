import { and, eq, gt, sql } from 'drizzle-orm';
import { rateLimitEvents, type Db } from '@inverdocs/database';

export interface RateLimitCheck {
  scope: string;
  key: string;
  limit: number;
  windowMs: number;
}

/**
 * Límite de tasa simple basado en D1 (TECHNICAL_SPEC.md: "rate limit
 * configurable 5/min/IP y reenvío 3/h/email, como hipótesis"). Cuenta
 * eventos dentro de la ventana y, si no se supera el límite, registra uno
 * nuevo. No hay purga activa de eventos antiguos todavía (ver
 * docs/known-issues.md) — pendiente para el cron de retención de la Fase 7.
 */
export async function checkRateLimit(db: Db, check: RateLimitCheck): Promise<{ allowed: boolean }> {
  const since = new Date(Date.now() - check.windowMs);
  const rows = await db
    .select({ count: sql<number>`count(*)` })
    .from(rateLimitEvents)
    .where(
      and(eq(rateLimitEvents.scope, check.scope), eq(rateLimitEvents.key, check.key), gt(rateLimitEvents.createdAt, since)),
    );
  const count = Number(rows[0]?.count ?? 0);
  if (count >= check.limit) {
    return { allowed: false };
  }
  await db.insert(rateLimitEvents).values({
    id: crypto.randomUUID(),
    scope: check.scope,
    key: check.key,
  });
  return { allowed: true };
}
