import { describe, expect, it } from 'vitest';
import { projectMonthsToGoal } from './projection';

describe('projectMonthsToGoal', () => {
  it('aportación constante sin crecimiento: división simple', () => {
    // De 0 a 12.000 aportando 1.000/mes: 12 meses exactos.
    expect(projectMonthsToGoal(0, 12_000, 'increase', 1_000, 0)).toBe(12);
  });

  it('ya alcanzado: null (no hace falta proyectar)', () => {
    expect(projectMonthsToGoal(100_000, 50_000, 'increase', 1_000, 0)).toBeNull();
  });

  it('sin aportación y sin crecimiento: nunca se alcanza (null)', () => {
    expect(projectMonthsToGoal(0, 10_000, 'increase', 0, 0)).toBeNull();
  });

  it('reducción de deuda con pago mensual constante', () => {
    // De 10.000 a 0 pagando 1.000/mes: 10 meses.
    expect(projectMonthsToGoal(10_000, 0, 'decrease', 1_000, 0)).toBe(10);
  });

  it('reducción de deuda cuyo interés supera el pago: nunca se alcanza', () => {
    // Pago de 10 pero crece 50 por mil al mes sobre una deuda grande: nunca converge.
    expect(projectMonthsToGoal(1_000_000, 0, 'decrease', 10, 50)).toBeNull();
  });

  it('crecimiento positivo explícito acelera el aumento respecto a solo aportación', () => {
    const withoutGrowth = projectMonthsToGoal(10_000, 50_000, 'increase', 1_000, 0)!;
    const withGrowth = projectMonthsToGoal(10_000, 50_000, 'increase', 1_000, 20)!;
    expect(withGrowth).toBeLessThan(withoutGrowth);
  });
});
