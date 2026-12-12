import { describe, expect, it } from 'vitest';
import { computeGoalProgress, isGoalReached } from './progress';

describe('computeGoalProgress', () => {
  it('objetivo de aumento: a mitad de camino da 500 por mil', () => {
    expect(computeGoalProgress(0, 50_000, 100_000, 'increase')).toBe(500);
  });

  it('objetivo de aumento: en el inicio da 0', () => {
    expect(computeGoalProgress(10_000, 10_000, 100_000, 'increase')).toBe(0);
  });

  it('objetivo de aumento: superado el target se recorta a 1000', () => {
    expect(computeGoalProgress(0, 150_000, 100_000, 'increase')).toBe(1000);
  });

  it('objetivo de reducción de deuda: a mitad de camino da 500 por mil', () => {
    expect(computeGoalProgress(200_000, 100_000, 0, 'decrease')).toBe(500);
  });

  it('objetivo de reducción ya cumplido (deuda por debajo del target) da 1000', () => {
    expect(computeGoalProgress(200_000, 0, 50_000, 'decrease')).toBe(1000);
  });

  it('objetivo mal configurado (target igual o peor que el inicio) se considera completo', () => {
    expect(computeGoalProgress(100_000, 50_000, 100_000, 'increase')).toBe(1000);
  });

  it('progreso nunca es negativo si el valor actual retrocede respecto al inicio', () => {
    expect(computeGoalProgress(50_000, 0, 100_000, 'increase')).toBe(0);
  });
});

describe('isGoalReached', () => {
  it('aumento: alcanzado cuando el actual >= target', () => {
    expect(isGoalReached(100_000, 100_000, 'increase')).toBe(true);
    expect(isGoalReached(99_999, 100_000, 'increase')).toBe(false);
  });

  it('reducción: alcanzado cuando el actual <= target', () => {
    expect(isGoalReached(0, 0, 'decrease')).toBe(true);
    expect(isGoalReached(1, 0, 'decrease')).toBe(false);
  });
});
