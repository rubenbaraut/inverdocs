import { eq } from 'drizzle-orm';
import { allowlist, type Db } from '@inverdocs/database';

/**
 * Registro público cerrado en esta primera versión (DECISIONES.md bloque
 * 1): solo los emails que el propietario ha añadido a `allowlist` pueden
 * crear cuenta. No hay panel de administración para gestionarla todavía
 * (eso es Fase 6); por ahora se añade con un `INSERT` directo en D1 — ver
 * docs/known-issues.md.
 */
export async function isEmailAllowlisted(db: Db, email: string): Promise<boolean> {
  const rows = await db.select().from(allowlist).where(eq(allowlist.email, email)).limit(1);
  return rows.length > 0;
}
