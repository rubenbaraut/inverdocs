import { describe, expect, it } from 'vitest';
import { generateOccurrenceDates, planRegeneration, type ExistingOccurrence, type RecurrenceRule } from './recurrence';

describe('generateOccurrenceDates', () => {
  it('freq none genera una única ocurrencia', () => {
    const rule: RecurrenceRule = { startDate: '2026-03-10', freq: 'none', intervalCount: 1, endMode: 'never' };
    expect(generateOccurrenceDates(rule, '2027-01-01')).toEqual(['2026-03-10']);
  });

  it('mensual respeta fin de mes sin arrastrar el recorte (31 enero)', () => {
    const rule: RecurrenceRule = { startDate: '2026-01-31', freq: 'monthly', intervalCount: 1, endMode: 'never' };
    const dates = generateOccurrenceDates(rule, '2026-05-01');
    expect(dates).toEqual(['2026-01-31', '2026-02-28', '2026-03-31', '2026-04-30']);
  });

  it('anual respeta el 29 de febrero', () => {
    const rule: RecurrenceRule = { startDate: '2024-02-29', freq: 'yearly', intervalCount: 1, endMode: 'never' };
    const dates = generateOccurrenceDates(rule, '2028-03-01');
    expect(dates).toEqual(['2024-02-29', '2025-02-28', '2026-02-28', '2027-02-28', '2028-02-29']);
  });

  it('semanal con intervalo 2', () => {
    const rule: RecurrenceRule = { startDate: '2026-01-05', freq: 'weekly', intervalCount: 2, endMode: 'never' };
    expect(generateOccurrenceDates(rule, '2026-02-10')).toEqual(['2026-01-05', '2026-01-19', '2026-02-02']);
  });

  it('endMode count limita el número de ocurrencias', () => {
    const rule: RecurrenceRule = { startDate: '2026-01-01', freq: 'monthly', intervalCount: 1, endMode: 'count', endCount: 3 };
    expect(generateOccurrenceDates(rule, '2030-01-01')).toEqual(['2026-01-01', '2026-02-01', '2026-03-01']);
  });

  it('endMode until corta en la fecha indicada', () => {
    const rule: RecurrenceRule = { startDate: '2026-01-01', freq: 'monthly', intervalCount: 1, endMode: 'until', endUntil: '2026-03-15' };
    expect(generateOccurrenceDates(rule, '2030-01-01')).toEqual(['2026-01-01', '2026-02-01', '2026-03-01']);
  });

  it('intervalCount inválido lanza', () => {
    const rule: RecurrenceRule = { startDate: '2026-01-01', freq: 'monthly', intervalCount: 0, endMode: 'never' };
    expect(() => generateOccurrenceDates(rule, '2026-12-31')).toThrow();
  });
});

function occ(partial: Partial<ExistingOccurrence> & Pick<ExistingOccurrence, 'id' | 'originalDate'>): ExistingOccurrence {
  return { date: partial.originalDate, status: 'previsto', isException: false, ...partial };
}

describe('planRegeneration', () => {
  const today = '2026-06-15';

  it('protege ocurrencias pasadas y no las duplica', () => {
    const existing = [occ({ id: 'a', originalDate: '2026-05-01', status: 'completado' })];
    const newDates = ['2026-05-01', '2026-06-01', '2026-07-01'];
    const plan = planRegeneration(existing, newDates, today);
    expect(plan.toKeep.map((o) => o.id)).toEqual(['a']);
    expect(plan.toRemove).toEqual([]);
    expect(plan.toCreateDates).toEqual(['2026-07-01']); // 2026-06-01 queda excluido por estar antes de "today"... ver siguiente test
  });

  it('una ocurrencia futura editada individualmente (excepción) se conserva y no se duplica', () => {
    const existing = [occ({ id: 'b', originalDate: '2026-07-01', date: '2026-07-05', isException: true })];
    const plan = planRegeneration(existing, ['2026-07-01', '2026-08-01'], today);
    expect(plan.toKeep.map((o) => o.id)).toEqual(['b']);
    expect(plan.toCreateDates).toEqual(['2026-08-01']);
  });

  it('una ocurrencia futura normal (sin excepción) se sustituye si la regla cambia', () => {
    const existing = [occ({ id: 'c', originalDate: '2026-07-01' })];
    // La nueva regla ya no genera 2026-07-01 (p. ej. cambió el día del mes)
    const plan = planRegeneration(existing, ['2026-07-15', '2026-08-15'], today);
    expect(plan.toRemove.map((o) => o.id)).toEqual(['c']);
    expect(plan.toKeep).toEqual([]);
    expect(plan.toCreateDates).toEqual(['2026-07-15', '2026-08-15']);
  });

  it('cancelar una ocurrencia (estado cancelado) la protege de la regeneración', () => {
    const existing = [occ({ id: 'd', originalDate: '2026-07-01', status: 'cancelado' })];
    const plan = planRegeneration(existing, ['2026-07-01', '2026-08-01'], today);
    expect(plan.toKeep.map((o) => o.id)).toEqual(['d']);
    expect(plan.toCreateDates).toEqual(['2026-08-01']);
  });
});
