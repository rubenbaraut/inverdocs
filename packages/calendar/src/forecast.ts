import { addMonthsFromAnchor, parseISODate, toISODate } from './dates';

export interface ForecastOccurrence {
  date: string; // 'YYYY-MM-DD'
  cashflowKind: 'income' | 'expense' | 'contribution' | 'none';
  amountCents: number | null;
  status: string;
}

// Mismo criterio de clasificación que packages/wealth (transferencias y
// aportaciones/retiradas nunca son ingreso/gasto); se repite aquí en vez de
// depender de @inverdocs/wealth para que este paquete siga siendo una unidad
// de cálculo aislada y fácil de probar sola.
export interface ForecastMovement {
  type: 'income' | 'expense' | 'transfer' | 'contribution' | 'withdrawal' | 'mortgage_payment';
  date: string;
  amountCents: number;
  interestCents?: number | null;
}

export interface ForecastTotals {
  expectedIncomeCents: number;
  expectedExpenseCents: number;
  expectedContributionCents: number;
  actualIncomeCents: number;
  actualExpenseCents: number;
  actualContributionCents: number;
}

export function computeForecastRange(
  occurrences: readonly ForecastOccurrence[],
  movements: readonly ForecastMovement[],
  fromISO: string,
  toISO: string,
): ForecastTotals {
  const totals: ForecastTotals = {
    expectedIncomeCents: 0,
    expectedExpenseCents: 0,
    expectedContributionCents: 0,
    actualIncomeCents: 0,
    actualExpenseCents: 0,
    actualContributionCents: 0,
  };
  for (const occ of occurrences) {
    if (occ.status === 'cancelado') continue;
    if (occ.date < fromISO || occ.date > toISO) continue;
    const amount = occ.amountCents ?? 0;
    if (occ.cashflowKind === 'income') totals.expectedIncomeCents += amount;
    else if (occ.cashflowKind === 'expense') totals.expectedExpenseCents += amount;
    else if (occ.cashflowKind === 'contribution') totals.expectedContributionCents += amount;
  }
  for (const mv of movements) {
    if (mv.date < fromISO || mv.date > toISO) continue;
    if (mv.type === 'income') totals.actualIncomeCents += mv.amountCents;
    else if (mv.type === 'expense') totals.actualExpenseCents += mv.amountCents;
    else if (mv.type === 'contribution') totals.actualContributionCents += mv.amountCents;
    else if (mv.type === 'mortgage_payment') totals.actualExpenseCents += mv.interestCents ?? 0;
    // 'transfer' y 'withdrawal' nunca cuentan como ingreso/gasto/aportación (no se duplican).
  }
  return totals;
}

export const FORECAST_WINDOW_MONTHS = [1, 3, 6, 12] as const;
export type ForecastWindowMonths = (typeof FORECAST_WINDOW_MONTHS)[number];

/** Previsión 1/3/6/12 meses desde hoy, cada una como ventana [hoy, hoy+N meses]. */
export function computeForecastWindows(
  occurrences: readonly ForecastOccurrence[],
  movements: readonly ForecastMovement[],
  todayISO: string,
): Record<ForecastWindowMonths, ForecastTotals> {
  const today = parseISODate(todayISO);
  const result = {} as Record<ForecastWindowMonths, ForecastTotals>;
  for (const months of FORECAST_WINDOW_MONTHS) {
    const end = toISODate(addMonthsFromAnchor(today.year, today.month, today.day, months));
    result[months] = computeForecastRange(occurrences, movements, todayISO, end);
  }
  return result;
}
