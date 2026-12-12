import { describe, expect, it } from 'vitest';
import { isTerminalStatus, isValidStatusTransition } from './transitions';

describe('isValidStatusTransition', () => {
  it('allows the normal forward pipeline', () => {
    expect(isValidStatusTransition('solicitado', 'contactado')).toBe(true);
    expect(isValidStatusTransition('contactado', 'oferta')).toBe(true);
    expect(isValidStatusTransition('oferta', 'contratado')).toBe(true);
  });

  it('allows rejecting from any non-terminal step', () => {
    expect(isValidStatusTransition('solicitado', 'rechazado')).toBe(true);
    expect(isValidStatusTransition('contactado', 'rechazado')).toBe(true);
    expect(isValidStatusTransition('oferta', 'rechazado')).toBe(true);
  });

  it('rejects skipping a step', () => {
    expect(isValidStatusTransition('solicitado', 'oferta')).toBe(false);
    expect(isValidStatusTransition('solicitado', 'contratado')).toBe(false);
  });

  it('rejects going backwards', () => {
    expect(isValidStatusTransition('oferta', 'contactado')).toBe(false);
    expect(isValidStatusTransition('contactado', 'solicitado')).toBe(false);
  });

  it('rejects any transition out of a terminal status', () => {
    expect(isValidStatusTransition('contratado', 'rechazado')).toBe(false);
    expect(isValidStatusTransition('rechazado', 'solicitado')).toBe(false);
  });
});

describe('isTerminalStatus', () => {
  it('marks contratado and rechazado as terminal', () => {
    expect(isTerminalStatus('contratado')).toBe(true);
    expect(isTerminalStatus('rechazado')).toBe(true);
  });

  it('marks the rest as non-terminal', () => {
    expect(isTerminalStatus('solicitado')).toBe(false);
    expect(isTerminalStatus('contactado')).toBe(false);
    expect(isTerminalStatus('oferta')).toBe(false);
  });
});
