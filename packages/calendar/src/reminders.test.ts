import { describe, expect, it } from 'vitest';
import { isMonthlySummaryDay, isOccurrenceReminderDue, isWeeklySummaryDay, shouldRetryReminder } from './reminders';

describe('isOccurrenceReminderDue', () => {
  it('avisa exactamente a los N días configurados de anticipación', () => {
    expect(isOccurrenceReminderDue('2026-07-10', '2026-07-07', 3)).toBe(true);
    expect(isOccurrenceReminderDue('2026-07-10', '2026-07-08', 3)).toBe(false);
    expect(isOccurrenceReminderDue('2026-07-10', '2026-07-06', 3)).toBe(false);
  });

  it('con 0 días de anticipación avisa el mismo día', () => {
    expect(isOccurrenceReminderDue('2026-07-10', '2026-07-10', 0)).toBe(true);
  });
});

describe('isWeeklySummaryDay', () => {
  it('identifica lunes conocidos', () => {
    // 2026-07-06 es lunes (comprobado con un calendario real).
    expect(isWeeklySummaryDay('2026-07-06')).toBe(true);
    expect(isWeeklySummaryDay('2026-07-07')).toBe(false);
    expect(isWeeklySummaryDay('2026-07-05')).toBe(false);
  });
});

describe('isMonthlySummaryDay', () => {
  it('solo el día 1', () => {
    expect(isMonthlySummaryDay('2026-07-01')).toBe(true);
    expect(isMonthlySummaryDay('2026-07-02')).toBe(false);
    expect(isMonthlySummaryDay('2026-02-01')).toBe(true);
  });
});

describe('shouldRetryReminder', () => {
  it('reintenta hasta el límite de intentos', () => {
    expect(shouldRetryReminder(0)).toBe(true);
    expect(shouldRetryReminder(2)).toBe(true);
    expect(shouldRetryReminder(3)).toBe(false);
    expect(shouldRetryReminder(10)).toBe(false);
  });
});
