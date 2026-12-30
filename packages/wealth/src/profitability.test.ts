import { describe, expect, it } from 'vitest';
import { computePropertyProfitability, estimateTrailingYearMortgageSplit, totalAcquisitionCostCents, type PropertyAcquisitionCosts } from './profitability';
import { monthlyPaymentCents } from './amortization';

const ACQUISITION: PropertyAcquisitionCosts = {
  purchasePriceCents: 100_000_00,
  propertyPurchaseTaxCents: 8_000_00,
  propertyAgencyFeeCents: 2_000_00,
  propertyMortgageFeesCents: 1_000_00,
  propertyNotaryCostCents: 1_000_00,
  propertyRegistryCostCents: 500_00,
  propertyRenovationCostCents: 5_000_00,
  propertyFurnitureCents: 2_500_00,
  propertyAppraisalCostCents: 0,
};

describe('totalAcquisitionCostCents', () => {
  it('suma todos los costes de adquisición', () => {
    expect(totalAcquisitionCostCents(ACQUISITION)).toBe(120_000_00);
  });

  it('incluye el coste de la tasación', () => {
    expect(totalAcquisitionCostCents({ ...ACQUISITION, propertyAppraisalCostCents: 300_00 })).toBe(120_300_00);
  });

  it('trata los campos null como 0', () => {
    expect(
      totalAcquisitionCostCents({
        purchasePriceCents: 100_000_00,
        propertyPurchaseTaxCents: null,
        propertyAgencyFeeCents: null,
        propertyMortgageFeesCents: null,
        propertyNotaryCostCents: null,
        propertyRegistryCostCents: null,
        propertyRenovationCostCents: null,
        propertyFurnitureCents: null,
        propertyAppraisalCostCents: null,
      }),
    ).toBe(100_000_00);
  });
});

describe('computePropertyProfitability', () => {
  it('sin ingresos ni hipoteca, la rentabilidad bruta y neta son 0% y el ROCE usa la inversión total como capital propio', () => {
    const result = computePropertyProfitability({
      acquisition: ACQUISITION,
      fixedAnnualCostsCents: 0,
      rentalIncomeCents: 0,
      recordedExpenseCents: 0,
      mortgageInterestCents: 0,
      mortgagePrincipalCents: 0,
      capitalFinanciadoCents: 0,
    });
    expect(result.inversionTotalCents).toBe(120_000_00);
    expect(result.capitalPropioCents).toBe(120_000_00);
    expect(result.rentabilidadBrutaPct).toBe(0);
    expect(result.rentabilidadNetaAntesFinanciacionPct).toBe(0);
    expect(result.rocePct).toBe(0);
  });

  it('con alquiler real y gastos fijos, calcula la rentabilidad bruta y neta correctamente', () => {
    const result = computePropertyProfitability({
      acquisition: ACQUISITION, // inversión total 120.000€
      fixedAnnualCostsCents: 2_000_00, // IBI + comunidad×12
      rentalIncomeCents: 12_000_00, // 1.000€/mes
      recordedExpenseCents: 1_000_00, // seguros, mantenimiento...
      mortgageInterestCents: 0,
      mortgagePrincipalCents: 0,
      capitalFinanciadoCents: 0,
    });
    expect(result.rentabilidadBrutaPct).toBeCloseTo(10, 5); // 12.000/120.000*100
    expect(result.gastosAnualesCents).toBe(3_000_00);
    expect(result.rentabilidadNetaAntesFinanciacionPct).toBeCloseTo(7.5, 5); // (12.000-3.000)/120.000*100
  });

  it('con hipoteca, el interés reduce la rentabilidad neta después de financiación y el ROCE usa solo el capital propio', () => {
    const result = computePropertyProfitability({
      acquisition: ACQUISITION, // inversión total 120.000€
      fixedAnnualCostsCents: 2_000_00,
      rentalIncomeCents: 12_000_00,
      recordedExpenseCents: 1_000_00,
      mortgageInterestCents: 2_000_00,
      mortgagePrincipalCents: 3_000_00,
      capitalFinanciadoCents: 80_000_00,
    });
    expect(result.capitalPropioCents).toBe(40_000_00); // 120.000 - 80.000 financiado
    expect(result.rentabilidadNetaDespuesFinanciacionPct).toBeCloseTo(5.8333, 3); // (12.000-3.000-2.000)/120.000*100
    // cashflow anual = 12.000 - 3.000 - 2.000 - 3.000 = 4.000€; ROCE = 4.000/40.000*100 = 10%
    expect(result.cashflowAnualCents).toBe(4_000_00);
    expect(result.rocePct).toBeCloseTo(10, 5);
  });

  it('con capital propio casi nulo, el ROCE no se calcula (evita división por cero)', () => {
    const result = computePropertyProfitability({
      acquisition: ACQUISITION,
      fixedAnnualCostsCents: 0,
      rentalIncomeCents: 0,
      recordedExpenseCents: 0,
      mortgageInterestCents: 0,
      mortgagePrincipalCents: 0,
      capitalFinanciadoCents: 120_000_00, // financiado al 100%
    });
    expect(result.capitalPropioCents).toBe(0);
    expect(result.rocePct).toBeNull();
  });
});

describe('estimateTrailingYearMortgageSplit', () => {
  it('con un préstamo ya iniciado hace años, estima interés + amortización cuyo total iguala 12 cuotas', () => {
    const terms = { originalAmountCents: 100_000_00, annualRateBasisPoints: 300, termYears: 20, startDate: '2020-01-01' };
    const result = estimateTrailingYearMortgageSplit(terms, '2026-01-01');
    const cuotaMensual = monthlyPaymentCents(terms.originalAmountCents, terms.annualRateBasisPoints, terms.termYears * 12);
    expect(result.interestCents + result.principalCents).toBeCloseTo(cuotaMensual * 12, 0);
    expect(result.interestCents).toBeGreaterThan(0);
    expect(result.principalCents).toBeGreaterThan(0);
  });

  it('si el préstamo empezó hace menos de un año, solo cuenta los meses transcurridos', () => {
    const terms = { originalAmountCents: 100_000_00, annualRateBasisPoints: 300, termYears: 20, startDate: '2025-07-01' };
    const result = estimateTrailingYearMortgageSplit(terms, '2026-01-01');
    const cuotaMensual = monthlyPaymentCents(terms.originalAmountCents, terms.annualRateBasisPoints, terms.termYears * 12);
    expect(result.interestCents + result.principalCents).toBeCloseTo(cuotaMensual * 6, 0);
  });

  it('si el préstamo empieza hoy mismo, no hay nada pagado todavía', () => {
    const terms = { originalAmountCents: 100_000_00, annualRateBasisPoints: 300, termYears: 20, startDate: '2026-01-01' };
    const result = estimateTrailingYearMortgageSplit(terms, '2026-01-01');
    expect(result.interestCents).toBe(0);
    expect(result.principalCents).toBe(0);
  });
});
