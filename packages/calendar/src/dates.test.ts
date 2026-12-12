import { describe, expect, it } from 'vitest';
import { addDays, addMonthsFromAnchor, addYearsFromAnchor, daysInMonth, isLeapYear, parseISODate, toISODate, toEpochDay, fromEpochDay } from './dates';

describe('fin de mes', () => {
  it('31 de enero + 1 mes = 28 de febrero (año no bisiesto)', () => {
    expect(toISODate(addMonthsFromAnchor(2025, 1, 31, 1))).toBe('2025-02-28');
  });

  it('31 de enero + 2 meses = 31 de marzo, no se arrastra el recorte de febrero', () => {
    expect(toISODate(addMonthsFromAnchor(2025, 1, 31, 2))).toBe('2025-03-31');
  });

  it('30 de abril + 1 mes = 30 de mayo', () => {
    expect(toISODate(addMonthsFromAnchor(2025, 4, 30, 1))).toBe('2025-05-30');
  });
});

describe('años bisiestos', () => {
  it('2024 es bisiesto, 2025 no', () => {
    expect(isLeapYear(2024)).toBe(true);
    expect(isLeapYear(2025)).toBe(false);
    expect(isLeapYear(2000)).toBe(true);
    expect(isLeapYear(1900)).toBe(false);
  });

  it('29 de febrero + 1 año = 28 de febrero en año no bisiesto', () => {
    expect(toISODate(addYearsFromAnchor(2024, 2, 29, 1))).toBe('2025-02-28');
  });

  it('29 de febrero + 4 años = 29 de febrero otra vez (próximo bisiesto)', () => {
    expect(toISODate(addYearsFromAnchor(2024, 2, 29, 4))).toBe('2028-02-29');
  });

  it('daysInMonth de febrero refleja el bisiesto', () => {
    expect(daysInMonth(2024, 2)).toBe(29);
    expect(daysInMonth(2025, 2)).toBe(28);
  });
});

describe('round-trip epochDay', () => {
  it('parseISODate -> toEpochDay -> fromEpochDay -> toISODate es identidad', () => {
    for (const iso of ['1970-01-01', '2000-02-29', '2025-12-31', '1900-03-01', '2024-02-29']) {
      const ymd = parseISODate(iso);
      expect(toISODate(fromEpochDay(toEpochDay(ymd)))).toBe(iso);
    }
  });

  it('addDays sobre fin de año', () => {
    expect(toISODate(addDays(parseISODate('2025-12-31'), 1))).toBe('2026-01-01');
  });
});
