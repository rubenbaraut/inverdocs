import { describe, expect, it } from 'vitest';
import { isMinimizedSelection } from './minimization';

describe('isMinimizedSelection', () => {
  it('accepts one or more allowed fields', () => {
    expect(isMinimizedSelection(['name'])).toBe(true);
    expect(isMinimizedSelection(['name', 'valueCents'])).toBe(true);
  });

  it('rejects an empty selection ("share nothing" is not a valid request)', () => {
    expect(isMinimizedSelection([])).toBe(false);
  });

  it('rejects a field outside the allowed whitelist', () => {
    expect(isMinimizedSelection(['name', 'ownerSsn'])).toBe(false);
  });

  it('rejects a duplicated field', () => {
    expect(isMinimizedSelection(['name', 'name'])).toBe(false);
  });
});
