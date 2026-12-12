import { describe, expect, it } from 'vitest';
import { hasBudgetRemaining, startOfMonthUTC } from './budget';

describe('hasBudgetRemaining', () => {
  it('rejects any spend when the budget is zero', () => {
    expect(hasBudgetRemaining(0, 0)).toBe(false);
  });

  it('rejects when spend already reached the cap', () => {
    expect(hasBudgetRemaining(500, 500)).toBe(false);
  });

  it('allows spend below the cap', () => {
    expect(hasBudgetRemaining(499, 500)).toBe(true);
  });

  it('rejects a negative budget', () => {
    expect(hasBudgetRemaining(0, -100)).toBe(false);
  });
});

describe('startOfMonthUTC', () => {
  it('returns the first instant of the UTC month', () => {
    const result = startOfMonthUTC(new Date('2026-03-15T23:59:00Z'));
    expect(result.toISOString()).toBe('2026-03-01T00:00:00.000Z');
  });
});
