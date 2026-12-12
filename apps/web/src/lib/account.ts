import { eq } from 'drizzle-orm';
import { users, type Db } from '@inverdocs/database';

/**
 * Borrado definitivo (DECISIONES.md bloque 7: "borrado automático" tras la
 * ventana de recuperación, u "opción anticipada" a petición del usuario).
 * Los bytes de R2 no están ligados por clave foránea a la fila de D1:
 * hay que borrarlos aquí explícitamente antes o junto con la fila de
 * `users`, que arrastra en cascada todo lo demás (activos, pasivos,
 * movimientos, objetivos, metadatos de documentos, solicitudes a
 * colaboradores, etc.) por las referencias `onDelete: 'cascade'` ya
 * definidas en el esquema.
 */
export async function purgeUserData(db: Db, bucket: R2Bucket, userId: string): Promise<void> {
  const prefix = `users/${userId}/documents/`;
  let cursor: string | undefined;
  do {
    const listed = await bucket.list({ prefix, cursor });
    if (listed.objects.length > 0) {
      await bucket.delete(listed.objects.map((o) => o.key));
    }
    cursor = listed.truncated ? listed.cursor : undefined;
  } while (cursor);

  await db.delete(users).where(eq(users.id, userId));
}
