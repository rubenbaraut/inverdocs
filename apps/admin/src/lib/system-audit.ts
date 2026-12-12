import { auditLog, type Db } from '@inverdocs/database';

/** Auditoría genérica de la fase 9, compartida con apps/web (@inverdocs/database `audit_log`) — distinta de `adminAudit` (lib/audit.ts), que es solo para leads. */
export async function logSystemAudit(
  db: Db,
  actorEmail: string,
  action: string,
  targetType?: string,
  targetId?: string,
  detail?: string,
): Promise<void> {
  await db.insert(auditLog).values({ id: crypto.randomUUID(), actorEmail, action, targetType, targetId, detail });
}
