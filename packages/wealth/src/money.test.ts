import { describe, expect, it } from 'vitest';
import { applyOwnership, sumCents } from './money';

describe('applyOwnership', () => {
  it('devuelve el valor completo al 100% de titularidad', () => {
    expect(applyOwnership(30000000, 1000)).toBe(30000000);
  });

  it('prorratea un 50% exacto sin resto', () => {
    expect(applyOwnership(30000000, 500)).toBe(15000000);
  });

  it('redondea medio céntimo hacia arriba de forma determinista', () => {
    // 1 céntimo * 50.0% = 0.5 céntimos -> redondea a 1
    expect(applyOwnership(1, 500)).toBe(1);
    // 3 céntimos * 33.3% = 0.999 céntimos -> redondea a 1
    expect(applyOwnership(3, 333)).toBe(1);
    // 100 céntimos * 33.3% = 33.3 -> redondea a 33
    expect(applyOwnership(100, 333)).toBe(33);
  });

  it('rechaza porcentajes fuera de rango', () => {
    expect(() => applyOwnership(100, -1)).toThrow();
    expect(() => applyOwnership(100, 1001)).toThrow();
  });

  it('rechaza importes no enteros', () => {
    expect(() => applyOwnership(100.5, 500)).toThrow();
  });
});

describe('sumCents', () => {
  it('suma una lista de céntimos', () => {
    expect(sumCents([100, 200, -50])).toBe(250);
  });

  it('devuelve 0 para una lista vacía', () => {
    expect(sumCents([])).toBe(0);
  });
});
