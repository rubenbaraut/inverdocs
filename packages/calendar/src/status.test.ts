import { describe, expect, it } from 'vitest';
import { effectiveStatus } from './status';

describe('effectiveStatus', () => {
  it('previsto en el pasado se deriva como vencido', () => {
    expect(effectiveStatus('previsto', '2026-01-01', '2026-06-01')).toBe('vencido');
  });

  it('confirmado en el pasado también se deriva como vencido', () => {
    expect(effectiveStatus('confirmado', '2026-01-01', '2026-06-01')).toBe('vencido');
  });

  it('previsto en el futuro no cambia', () => {
    expect(effectiveStatus('previsto', '2026-12-01', '2026-06-01')).toBe('previsto');
  });

  it('completado en el pasado permanece completado (no se sobrescribe)', () => {
    expect(effectiveStatus('completado', '2026-01-01', '2026-06-01')).toBe('completado');
  });

  it('cancelado en el pasado permanece cancelado', () => {
    expect(effectiveStatus('cancelado', '2026-01-01', '2026-06-01')).toBe('cancelado');
  });

  it('pospuesto es una decisión manual, no se convierte en vencido', () => {
    expect(effectiveStatus('pospuesto', '2026-01-01', '2026-06-01')).toBe('pospuesto');
  });
});
