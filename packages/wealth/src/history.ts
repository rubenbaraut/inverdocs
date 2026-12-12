// Histórico híbrido (DECISIONES.md bloque 2): las filas de valoración nunca
// se borran ni se actualizan (append-only), así que una edición retroactiva
// es sencillamente una fila nueva con `asOfDate` anterior a `enteredAt` —
// la propia tabla es la auditoría, sin necesidad de un log aparte.

export interface ValuationRow {
  valueCents: number;
  asOfDate: string; // 'YYYY-MM-DD'
  enteredAt: number; // epoch ms
}

/**
 * Valor efectivo de un activo/pasivo en la fecha `asOfDate`: la valoración
 * con mayor `asOfDate` que no sea posterior a la fecha pedida; si hay varias
 * filas con la misma `asOfDate` (ediciones retroactivas), gana la más
 * reciente por `enteredAt`. Devuelve null si no hay ninguna valoración
 * anterior o igual a la fecha pedida.
 */
export function valueAsOf(rows: readonly ValuationRow[], asOfDate: string): number | null {
  const eligible = rows.filter((r) => r.asOfDate <= asOfDate);
  if (eligible.length === 0) return null;
  const best = eligible.reduce((best, r) => {
    if (r.asOfDate > best.asOfDate) return r;
    if (r.asOfDate === best.asOfDate && r.enteredAt > best.enteredAt) return r;
    return best;
  });
  return best.valueCents;
}

/** El valor "actual" es el valor a fecha de hoy (UTC, 'YYYY-MM-DD'). */
export function currentValue(rows: readonly ValuationRow[], today: string = new Date().toISOString().slice(0, 10)): number | null {
  return valueAsOf(rows, today);
}
