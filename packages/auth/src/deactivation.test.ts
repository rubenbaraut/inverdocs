import { describe, expect, it } from 'vitest';
import { isPastRecoveryWindow } from './deactivation';

describe('isPastRecoveryWindow', () => {
  const disabledAt = new Date('2026-01-01T00:00:00Z');

  it('is not past the window right after deactivation', () => {
    expect(isPastRecoveryWindow(disabledAt, disabledAt)).toBe(false);
  });

  it('is not past the window at exactly 30 days', () => {
    const now = new Date(disabledAt.getTime() + 30 * 24 * 60 * 60 * 1000);
    expect(isPastRecoveryWindow(disabledAt, now)).toBe(false);
  });

  it('is past the window at 30 days and one millisecond', () => {
    const now = new Date(disabledAt.getTime() + 30 * 24 * 60 * 60 * 1000 + 1);
    expect(isPastRecoveryWindow(disabledAt, now)).toBe(true);
  });

  it('is clearly past the window after 60 days', () => {
    const now = new Date(disabledAt.getTime() + 60 * 24 * 60 * 60 * 1000);
    expect(isPastRecoveryWindow(disabledAt, now)).toBe(true);
  });
});
