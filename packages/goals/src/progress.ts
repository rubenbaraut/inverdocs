export type GoalDirection = 'increase' | 'decrease';

/**
 * Progreso en milésimas (0-1000) desde `startCents` hasta `targetCents`. Hace
 * falta una línea base (`startCents`, fijada al crear el objetivo) porque
 * "aumentar desde X" y "reducir desde X" no son calculables solo con el valor
 * actual y el objetivo — ver DECISIONES.md bloque 2 (objetivos personalizados).
 */
export function computeGoalProgress(startCents: number, currentCents: number, targetCents: number, direction: GoalDirection): number {
  const span = direction === 'increase' ? targetCents - startCents : startCents - targetCents;
  if (span <= 0) {
    // El objetivo ya estaba cumplido al crearse (o mal configurado): se considera completo.
    return 1000;
  }
  const advanced = direction === 'increase' ? currentCents - startCents : startCents - currentCents;
  const permille = Math.round((advanced / span) * 1000);
  return Math.max(0, Math.min(1000, permille));
}

export function isGoalReached(currentCents: number, targetCents: number, direction: GoalDirection): boolean {
  return direction === 'increase' ? currentCents >= targetCents : currentCents <= targetCents;
}
