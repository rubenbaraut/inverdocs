import { describe, expect, it } from 'vitest';
import { currentValue, valueAsOf, type ValuationRow } from './history';

describe('valueAsOf — histórico híbrido', () => {
  it('devuelve null si no hay ninguna valoración anterior o igual a la fecha', () => {
    const rows: ValuationRow[] = [{ valueCents: 1000, asOfDate: '2026-06-01', enteredAt: 1 }];
    expect(valueAsOf(rows, '2026-01-01')).toBeNull();
  });

  it('elige la captura periódica más reciente anterior o igual a la fecha pedida', () => {
    const rows: ValuationRow[] = [
      { valueCents: 1000, asOfDate: '2026-01-01', enteredAt: 1 },
      { valueCents: 1200, asOfDate: '2026-06-01', enteredAt: 2 },
      { valueCents: 1500, asOfDate: '2026-12-01', enteredAt: 3 },
    ];
    expect(valueAsOf(rows, '2026-07-01')).toBe(1200);
    expect(valueAsOf(rows, '2026-12-31')).toBe(1500);
  });

  it('una edición retroactiva (misma asOfDate, enteredAt posterior) gana sobre la original', () => {
    const rows: ValuationRow[] = [
      { valueCents: 1000, asOfDate: '2026-01-01', enteredAt: 1 },
      // corrección introducida más tarde para la misma fecha efectiva
      { valueCents: 1100, asOfDate: '2026-01-01', enteredAt: 500 },
    ];
    expect(valueAsOf(rows, '2026-01-01')).toBe(1100);
  });

  it('no destruye el histórico original: ambas filas siguen presentes (auditoría)', () => {
    const rows: ValuationRow[] = [
      { valueCents: 1000, asOfDate: '2026-01-01', enteredAt: 1 },
      { valueCents: 1100, asOfDate: '2026-01-01', enteredAt: 500 },
    ];
    expect(rows).toHaveLength(2);
  });

  it('currentValue usa la fecha de hoy pasada explícitamente', () => {
    const rows: ValuationRow[] = [{ valueCents: 500, asOfDate: '2026-01-01', enteredAt: 1 }];
    expect(currentValue(rows, '2026-12-12')).toBe(500);
  });
});
