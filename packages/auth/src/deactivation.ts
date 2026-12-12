/**
 * Baja de cuenta con recuperación (DECISIONES.md bloque 7: "desactivar
 * cuenta inmediatamente, recuperación 30 días y borrado automático").
 * Dentro de la ventana, iniciar sesión con la contraseña correcta reactiva
 * la cuenta; pasada la ventana, el primer intento de inicio de sesión
 * dispara el borrado definitivo (ver `purgeUserData` en apps/web) — sin un
 * nuevo cron job, mismo criterio ya usado para `rate_limit_events` y los
 * expedientes del playground: limpieza perezosa en el próximo acceso, no
 * garantizada en un instante concreto.
 */
export const ACCOUNT_RECOVERY_DAYS = 30;

const DAY_MS = 24 * 60 * 60 * 1000;

export function isPastRecoveryWindow(disabledAt: Date, now: Date): boolean {
  return now.getTime() - disabledAt.getTime() > ACCOUNT_RECOVERY_DAYS * DAY_MS;
}
