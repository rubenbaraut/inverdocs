import { describe, expect, it } from 'vitest';
import { monthsBetween, monthlyPaymentCents, outstandingBalanceCents, scheduledBalanceCents, effectiveRateBasisPoints, liabilityBalanceAsOf, monthlyDateGrid } from './amortization';

describe('monthsBetween', () => {
  it('cuenta meses completos, nunca negativos', () => {
    expect(monthsBetween('2024-01-15', '2024-01-15')).toBe(0);
    expect(monthsBetween('2024-01-15', '2024-02-14')).toBe(0); // no ha llegado el día 15
    expect(monthsBetween('2024-01-15', '2024-02-15')).toBe(1);
    expect(monthsBetween('2024-01-15', '2026-01-15')).toBe(24);
    expect(monthsBetween('2024-06-01', '2024-01-01')).toBe(0); // fecha pasada: nunca negativo
  });
});

describe('monthlyPaymentCents — cuota constante (sistema francés)', () => {
  it('con tipo 0%, la cuota es el capital entre el número de meses', () => {
    expect(monthlyPaymentCents(120_000_00, 0, 120)).toBeCloseTo(1_000_00, 0);
  });

  it('con tipo > 0%, coincide con la fórmula estándar de anualidades', () => {
    // 300.000€ al 3% anual (300pb), 30 años (360 meses): cuota ~1.264,81€/mes.
    const payment = monthlyPaymentCents(300_000_00, 300, 360);
    expect(payment / 100).toBeCloseTo(1264.81, 1);
  });
});

describe('outstandingBalanceCents', () => {
  it('antes de pagar nada, el saldo es el capital completo', () => {
    expect(outstandingBalanceCents(100_000_00, 300, 120, 0)).toBe(100_000_00);
  });

  it('al terminar el plazo, el saldo es 0', () => {
    expect(outstandingBalanceCents(100_000_00, 300, 120, 120)).toBe(0);
  });

  it('a mitad de un préstamo sin interés, el saldo es la mitad', () => {
    expect(outstandingBalanceCents(100_000_00, 0, 100, 50)).toBe(50_000_00);
  });

  it('con interés, el saldo baja más despacio al principio (la mayor parte de la cuota es interés)', () => {
    const termMonths = 360;
    const halfway = outstandingBalanceCents(300_000_00, 300, termMonths, 180);
    // A mitad del plazo en tiempo, queda MÁS de la mitad del capital por amortizaciones compuestas.
    expect(halfway).toBeGreaterThan(150_000_00);
  });
});

describe('scheduledBalanceCents', () => {
  const terms = { originalAmountCents: 240_000_00, annualRateBasisPoints: 250, termYears: 20, startDate: '2024-01-01' };

  it('antes del inicio, el saldo es el capital concedido', () => {
    expect(scheduledBalanceCents(terms, '2023-12-01')).toBe(240_000_00);
  });

  it('justo al inicio, no se ha amortizado nada', () => {
    expect(scheduledBalanceCents(terms, '2024-01-01')).toBe(240_000_00);
  });

  it('al cabo de los años del plazo, el saldo es 0', () => {
    expect(scheduledBalanceCents(terms, '2044-01-01')).toBe(0);
  });

  it('el saldo decrece de forma monótona mes a mes', () => {
    const a = scheduledBalanceCents(terms, '2026-01-01');
    const b = scheduledBalanceCents(terms, '2026-06-01');
    expect(b).toBeLessThan(a);
  });
});

describe('effectiveRateBasisPoints — bonificaciones', () => {
  it('resta solo los descuentos activos', () => {
    const result = effectiveRateBasisPoints(300, [
      { discountBasisPoints: 20, active: true },
      { discountBasisPoints: 50, active: false },
      { discountBasisPoints: 10, active: true },
    ]);
    expect(result).toBe(270); // 300 - 20 - 10, el inactivo no cuenta
  });

  it('nunca baja de 0, aunque las bonificaciones superen el tipo base', () => {
    const result = effectiveRateBasisPoints(30, [{ discountBasisPoints: 100, active: true }]);
    expect(result).toBe(0);
  });
});

describe('liabilityBalanceAsOf — modo manual vs automático', () => {
  const autoLiability = {
    trackingMode: 'auto' as const,
    interestRateBasisPoints: 300,
    originalAmountCents: 240_000_00,
    termYears: 20,
    startDate: '2024-01-01',
  };

  it('en modo auto, ignora las valoraciones manuales y calcula por amortización', () => {
    const result = liabilityBalanceAsOf(autoLiability, [{ valueCents: 999_999_00, asOfDate: '2024-01-01', enteredAt: 1 }], [], '2026-01-01');
    expect(result).not.toBe(999_999_00);
    expect(result).toBe(
      scheduledBalanceCents({ originalAmountCents: autoLiability.originalAmountCents, annualRateBasisPoints: autoLiability.interestRateBasisPoints, termYears: autoLiability.termYears, startDate: autoLiability.startDate }, '2026-01-01'),
    );
  });

  it('en modo auto, una bonificación activa reduce el tipo aplicado y por tanto el saldo', () => {
    const withoutBonification = liabilityBalanceAsOf(autoLiability, [], [], '2030-01-01');
    const withBonification = liabilityBalanceAsOf(autoLiability, [], [{ discountBasisPoints: 50, active: true }], '2030-01-01');
    expect(withBonification).toBeLessThan(withoutBonification as number);
  });

  it('en modo manual, usa la última valoración registrada, no la amortización', () => {
    const manualLiability = { ...autoLiability, trackingMode: 'manual' as const };
    const result = liabilityBalanceAsOf(manualLiability, [{ valueCents: 150_000_00, asOfDate: '2024-01-01', enteredAt: 1 }], [], '2030-01-01');
    expect(result).toBe(150_000_00);
  });

  it('en modo auto con condiciones incompletas, cae de vuelta al histórico manual', () => {
    const incomplete = { ...autoLiability, termYears: null };
    const result = liabilityBalanceAsOf(incomplete, [{ valueCents: 180_000_00, asOfDate: '2025-01-01', enteredAt: 1 }], [], '2026-01-01');
    expect(result).toBe(180_000_00);
  });
});

describe('monthlyDateGrid', () => {
  it('genera una fecha por mes, día 1, entre inicio y fin incluidos', () => {
    expect(monthlyDateGrid('2024-03-15', '2024-06-01')).toEqual(['2024-03-01', '2024-04-01', '2024-05-01', '2024-06-01']);
  });

  it('cruza el cambio de año correctamente', () => {
    expect(monthlyDateGrid('2024-11-01', '2025-02-01')).toEqual(['2024-11-01', '2024-12-01', '2025-01-01', '2025-02-01']);
  });

  it('devuelve vacío si el inicio es posterior al fin', () => {
    expect(monthlyDateGrid('2025-01-01', '2024-01-01')).toEqual([]);
  });
});
