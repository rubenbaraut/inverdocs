import { describe, expect, it } from 'vitest';
import { ruleMatchesContext, sortByDisplayOrder, type CollaboratorRule } from './visibility';

describe('ruleMatchesContext', () => {
  const base: CollaboratorRule = { collaboratorId: 'c1', assetType: null, liabilityType: null, hidden: false, displayOrder: 0 };

  it('matches any context when both types are unrestricted', () => {
    expect(ruleMatchesContext(base, { assetType: 'inmueble' })).toBe(true);
    expect(ruleMatchesContext(base, {})).toBe(true);
  });

  it('matches only the restricted asset type', () => {
    const rule = { ...base, assetType: 'inmueble' };
    expect(ruleMatchesContext(rule, { assetType: 'inmueble' })).toBe(true);
    expect(ruleMatchesContext(rule, { assetType: 'cuenta' })).toBe(false);
    expect(ruleMatchesContext(rule, {})).toBe(false);
  });

  it('matches only the restricted liability type', () => {
    const rule = { ...base, liabilityType: 'hipoteca' };
    expect(ruleMatchesContext(rule, { liabilityType: 'hipoteca' })).toBe(true);
    expect(ruleMatchesContext(rule, { liabilityType: 'prestamo' })).toBe(false);
  });

  it('never matches when hidden, regardless of type restrictions', () => {
    const rule = { ...base, hidden: true };
    expect(ruleMatchesContext(rule, {})).toBe(false);
  });
});

describe('sortByDisplayOrder', () => {
  it('sorts by displayOrder ascending, then by name', () => {
    const result = sortByDisplayOrder([
      { id: 'b', name: 'Beta', category: 'seguros', displayOrder: 1 },
      { id: 'a', name: 'Alpha', category: 'seguros', displayOrder: 0 },
      { id: 'c', name: 'Charlie', category: 'seguros', displayOrder: 1 },
    ]);
    expect(result.map((c) => c.id)).toEqual(['a', 'b', 'c']);
  });
});
