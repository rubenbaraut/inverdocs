import { adminAudit, type Db } from '@inverdocs/database';

export async function logAudit(
  db: Db,
  actorEmail: string,
  action: string,
  leadId: string | null,
  detail?: string,
) {
  await db.insert(adminAudit).values({
    id: crypto.randomUUID(),
    actorEmail,
    action,
    leadId,
    detail,
  });
}
