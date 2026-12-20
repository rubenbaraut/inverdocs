import { describe, expect, it } from 'vitest';
import { createLiabilitySchema, createLiabilityBonificationSchema, updateLiabilityBonificationSchema } from './wealth';

const baseManual = {
  name: 'Hipoteca piso',
  type: 'hipoteca' as const,
  initialValueCents: 200_000_00,
  asOfDate: '2026-01-01',
};

const fullLoanTerms = {
  interestRateType: 'fixed' as const,
  interestRateBasisPoints: 300,
  originalAmountCents: 240_000_00,
  termYears: 25,
  startDate: '2024-01-01',
};

describe('createLiabilitySchema — modo manual vs automático', () => {
  it('modo manual (por defecto) requiere saldo pendiente inicial y fecha', () => {
    expect(createLiabilitySchema.safeParse(baseManual).success).toBe(true);
    expect(createLiabilitySchema.safeParse({ ...baseManual, initialValueCents: undefined }).success).toBe(false);
  });

  it('modo automático sin condiciones completas del préstamo falla', () => {
    const result = createLiabilitySchema.safeParse({ name: 'Hipoteca', type: 'hipoteca', trackingMode: 'auto' });
    expect(result.success).toBe(false);
  });

  it('modo automático con condiciones completas no requiere saldo manual', () => {
    const result = createLiabilitySchema.safeParse({ name: 'Hipoteca', type: 'hipoteca', trackingMode: 'auto', ...fullLoanTerms });
    expect(result.success).toBe(true);
  });

  it('modo automático con condiciones incompletas (falta el plazo) falla', () => {
    const { termYears, ...incomplete } = fullLoanTerms;
    const result = createLiabilitySchema.safeParse({ name: 'Hipoteca', type: 'hipoteca', trackingMode: 'auto', ...incomplete });
    expect(result.success).toBe(false);
  });
});

describe('createLiabilityBonificationSchema / updateLiabilityBonificationSchema', () => {
  it('crea una bonificación válida, activa por defecto', () => {
    const result = createLiabilityBonificationSchema.parse({ label: 'Nómina domiciliada', discountBasisPoints: 20 });
    expect(result.active).toBe(true);
  });

  it('rechaza un descuento negativo', () => {
    expect(createLiabilityBonificationSchema.safeParse({ label: 'X', discountBasisPoints: -5 }).success).toBe(false);
  });

  it('permite actualizar solo el estado activo', () => {
    const result = updateLiabilityBonificationSchema.safeParse({ active: false });
    expect(result.success).toBe(true);
  });
});
