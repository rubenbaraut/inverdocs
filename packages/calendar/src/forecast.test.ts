import { describe, expect, it } from 'vitest';
import { computeForecastRange, computeForecastWindows, type ForecastMovement, type ForecastOccurrence } from './forecast';

describe('computeForecastRange', () => {
  it('clasifica ocurrencias previstas por cashflowKind', () => {
    const occurrences: ForecastOccurrence[] = [
      { date: '2026-07-01', cashflowKind: 'income', amountCents: 100_000, status: 'previsto' },
      { date: '2026-07-05', cashflowKind: 'expense', amountCents: 20_000, status: 'confirmado' },
      { date: '2026-07-10', cashflowKind: 'contribution', amountCents: 50_000, status: 'previsto' },
    ];
    const totals = computeForecastRange(occurrences, [], '2026-07-01', '2026-07-31');
    expect(totals.expectedIncomeCents).toBe(100_000);
    expect(totals.expectedExpenseCents).toBe(20_000);
    expect(totals.expectedContributionCents).toBe(50_000);
  });

  it('una ocurrencia cancelada no cuenta en la previsión', () => {
    const occurrences: ForecastOccurrence[] = [{ date: '2026-07-01', cashflowKind: 'expense', amountCents: 20_000, status: 'cancelado' }];
    const totals = computeForecastRange(occurrences, [], '2026-07-01', '2026-07-31');
    expect(totals.expectedExpenseCents).toBe(0);
  });

  it('transferencias y retiradas reales no cuentan como ingreso/gasto (no se duplican)', () => {
    const movements: ForecastMovement[] = [
      { type: 'transfer', date: '2026-07-02', amountCents: 10_000 },
      { type: 'withdrawal', date: '2026-07-03', amountCents: 5_000 },
      { type: 'income', date: '2026-07-04', amountCents: 1_000 },
    ];
    const totals = computeForecastRange([], movements, '2026-07-01', '2026-07-31');
    expect(totals.actualIncomeCents).toBe(1_000);
    expect(totals.actualExpenseCents).toBe(0);
    expect(totals.actualContributionCents).toBe(0);
  });

  it('cuota de hipoteca real: solo el interés cuenta como gasto', () => {
    const movements: ForecastMovement[] = [{ type: 'mortgage_payment', date: '2026-07-02', amountCents: 1_000, interestCents: 300 }];
    const totals = computeForecastRange([], movements, '2026-07-01', '2026-07-31');
    expect(totals.actualExpenseCents).toBe(300);
  });

  it('fuera del rango de fechas no cuenta', () => {
    const occurrences: ForecastOccurrence[] = [{ date: '2026-08-01', cashflowKind: 'income', amountCents: 1, status: 'previsto' }];
    const totals = computeForecastRange(occurrences, [], '2026-07-01', '2026-07-31');
    expect(totals.expectedIncomeCents).toBe(0);
  });
});

describe('computeForecastWindows', () => {
  it('genera ventanas de 1/3/6/12 meses desde hoy', () => {
    const occurrences: ForecastOccurrence[] = [
      { date: '2026-07-15', cashflowKind: 'expense', amountCents: 100, status: 'previsto' }, // dentro de 1 mes
      { date: '2026-12-01', cashflowKind: 'expense', amountCents: 200, status: 'previsto' }, // dentro de 6 meses, no de 3
    ];
    const windows = computeForecastWindows(occurrences, [], '2026-07-01');
    expect(windows[1].expectedExpenseCents).toBe(100);
    expect(windows[3].expectedExpenseCents).toBe(100);
    expect(windows[6].expectedExpenseCents).toBe(300);
    expect(windows[12].expectedExpenseCents).toBe(300);
  });
});
