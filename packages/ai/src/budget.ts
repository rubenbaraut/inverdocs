/**
 * Corte de gasto global (DECISIONES.md: "corte global de gasto IA
 * configurable, no bloquear núcleo patrimonial"): un `monthlyBudgetCents`
 * de 0 significa "sin gasto permitido", no "sin límite" — hay que fijarlo
 * explícitamente para habilitar ningún gasto real.
 */
export function hasBudgetRemaining(spentCentsThisMonth: number, monthlyBudgetCents: number): boolean {
  if (monthlyBudgetCents <= 0) return false;
  return spentCentsThisMonth < monthlyBudgetCents;
}

/** Primer instante (UTC) del mes calendario de `date`, para sumar el gasto del mes en curso. */
export function startOfMonthUTC(date: Date): Date {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1));
}
