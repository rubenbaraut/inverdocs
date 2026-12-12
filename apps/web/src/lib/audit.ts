import { auditLog, type Db } from '@inverdocs/database';

/** Registro mínimo no sensible (DECISIONES.md bloque 7): nunca pasar aquí una cifra de patrimonio, un documento o cualquier dato del usuario que no sea ya el propio identificador del recurso tocado. */
export async function logAudit(
  db: Db,
  entry: { actorUserId?: string; actorEmail: string; action: string; targetType?: string; targetId?: string; detail?: string },
): Promise<void> {
  await db.insert(auditLog).values({ id: crypto.randomUUID(), ...entry });
}
