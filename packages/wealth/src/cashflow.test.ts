import { describe, expect, it } from 'vitest';
import { computeReturn, summarizeCashflow, type MovementRow } from './cashflow';

describe('summarizeCashflow — transferencias y aportaciones no son ingreso/gasto', () => {
  it('una transferencia entre activos propios no afecta al cashflow', () => {
    const movements: MovementRow[] = [{ type: 'transfer', amountCents: 50_000 }];
    const result = summarizeCashflow(movements);
    expect(result.cashflowCents).toBe(0);
    expect(result.transfersCents).toBe(50_000);
    expect(result.incomeCents).toBe(0);
    expect(result.expenseCents).toBe(0);
  });

  it('una aportación externa no cuenta como ingreso', () => {
    const movements: MovementRow[] = [{ type: 'contribution', amountCents: 100_000 }];
    const result = summarizeCashflow(movements);
    expect(result.cashflowCents).toBe(0);
    expect(result.contributionsCents).toBe(100_000);
    expect(result.incomeCents).toBe(0);
  });

  it('una retirada no cuenta como gasto', () => {
    const movements: MovementRow[] = [{ type: 'withdrawal', amountCents: 30_000 }];
    const result = summarizeCashflow(movements);
    expect(result.cashflowCents).toBe(0);
    expect(result.withdrawalsCents).toBe(30_000);
    expect(result.expenseCents).toBe(0);
  });

  it('ingresos y gastos ordinarios sí forman el cashflow', () => {
    const movements: MovementRow[] = [
      { type: 'income', amountCents: 200_000 },
      { type: 'expense', amountCents: 80_000 },
    ];
    const result = summarizeCashflow(movements);
    expect(result.cashflowCents).toBe(120_000);
  });

  it('una cuota de hipoteca separa amortización (capital) de interés (gasto)', () => {
    const movements: MovementRow[] = [{ type: 'mortgage_payment', amountCents: 1_000, principalCents: 700, interestCents: 300 }];
    const result = summarizeCashflow(movements);
    expect(result.mortgagePrincipalCents).toBe(700);
    expect(result.mortgageInterestCents).toBe(300);
    // Solo el interés reduce el cashflow; la amortización reduce deuda, no es gasto.
    expect(result.cashflowCents).toBe(-300);
  });

  it('rechaza una cuota de hipoteca cuyo split no suma el importe total', () => {
    const movements: MovementRow[] = [{ type: 'mortgage_payment', amountCents: 1_000, principalCents: 700, interestCents: 200 }];
    expect(() => summarizeCashflow(movements)).toThrow();
  });

  it('mezcla de todos los tipos: solo income/expense/interés entran en cashflow', () => {
    const movements: MovementRow[] = [
      { type: 'income', amountCents: 300_000 }, // nómina
      { type: 'expense', amountCents: 50_000 }, // supermercado
      { type: 'transfer', amountCents: 1_000_000 }, // mover ahorro entre cuentas propias
      { type: 'contribution', amountCents: 500_000 }, // aportar a un fondo
      { type: 'withdrawal', amountCents: 20_000 }, // sacar efectivo
      { type: 'mortgage_payment', amountCents: 900, principalCents: 600, interestCents: 300 },
    ];
    const result = summarizeCashflow(movements);
    expect(result.cashflowCents).toBe(300_000 - 50_000 - 300);
  });
});

describe('computeReturn — rentabilidad descontando aportaciones', () => {
  it('una revalorización pura sin aportaciones es ganancia completa', () => {
    expect(computeReturn(100_000, 120_000, 0)).toBe(20_000);
  });

  it('una aportación no se confunde con rentabilidad', () => {
    // El activo sube 50.000 pero 50.000 son una aportación propia: rentabilidad real = 0.
    expect(computeReturn(100_000, 150_000, 50_000)).toBe(0);
  });

  it('una retirada (aportación neta negativa) no se confunde con pérdida', () => {
    expect(computeReturn(100_000, 80_000, -20_000)).toBe(0);
  });
});
