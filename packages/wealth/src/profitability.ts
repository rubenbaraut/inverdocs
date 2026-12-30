import { monthsBetween, monthlyPaymentCents, scheduledBalanceCents, type AmortizationTerms } from './amortization';

// Rentabilidad de un inmueble, con las mismas fórmulas que la calculadora de
// Invertools (rentabilidadBruta, rentabilidadNeta antes/después de
// financiación, ROCE), pero a partir de datos reales ya registrados en
// InverDocs en vez de un simulador de compra: el coste de adquisición son los
// campos de la ficha del inmueble, el ingreso/gasto anual son los movimientos
// reales de los últimos 12 meses, y la hipoteca es el pasivo vinculado
// (`linkedAssetId`) si existe. Ver docs/progress.md para la decisión de no
// replicar los campos que no tenemos (ITP ya se añade; TIR/simulación de
// compra se queda fuera).
export interface PropertyAcquisitionCosts {
  purchasePriceCents: number | null;
  propertyPurchaseTaxCents: number | null; // ITP/IVA
  propertyAgencyFeeCents: number | null; // comisión inmobiliaria/PSI
  propertyMortgageFeesCents: number | null; // gastos de hipoteca/broker
  propertyNotaryCostCents: number | null;
  propertyRegistryCostCents: number | null;
  propertyRenovationCostCents: number | null;
  propertyFurnitureCents: number | null;
  propertyAppraisalCostCents: number | null; // tasación
}

export function totalAcquisitionCostCents(c: PropertyAcquisitionCosts): number {
  return (
    (c.purchasePriceCents ?? 0) +
    (c.propertyPurchaseTaxCents ?? 0) +
    (c.propertyAgencyFeeCents ?? 0) +
    (c.propertyMortgageFeesCents ?? 0) +
    (c.propertyNotaryCostCents ?? 0) +
    (c.propertyRegistryCostCents ?? 0) +
    (c.propertyRenovationCostCents ?? 0) +
    (c.propertyFurnitureCents ?? 0) +
    (c.propertyAppraisalCostCents ?? 0)
  );
}

export interface PropertyProfitabilityInput {
  acquisition: PropertyAcquisitionCosts;
  fixedAnnualCostsCents: number; // IBI anual + comunidad×12 (campos fijos de la ficha)
  rentalIncomeCents: number; // ingresos 'income' de los últimos 12 meses ligados al activo
  recordedExpenseCents: number; // gastos 'expense' de los últimos 12 meses ligados al activo
  mortgageInterestCents: number; // interés de hipoteca de los últimos 12 meses (real o estimado)
  mortgagePrincipalCents: number; // amortización de capital de los últimos 12 meses (real o estimada)
  capitalFinanciadoCents: number; // importe original de la hipoteca vinculada, 0 si no hay
}

export interface PropertyProfitability {
  inversionTotalCents: number;
  capitalFinanciadoCents: number;
  capitalPropioCents: number;
  ingresoAnualCents: number;
  gastosAnualesCents: number; // fijos + registrados, sin interés de hipoteca
  interesAnualHipotecaCents: number;
  cashflowAnualCents: number; // ingreso - gastos - interés - amortización de capital
  rentabilidadBrutaPct: number | null;
  rentabilidadNetaAntesFinanciacionPct: number | null;
  rentabilidadNetaDespuesFinanciacionPct: number | null;
  rocePct: number | null;
}

function isoDateMinusDays(dateISO: string, days: number): string {
  const d = new Date(`${dateISO}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - days);
  return d.toISOString().slice(0, 10);
}

/**
 * Estima el interés y la amortización de capital pagados en los últimos 12
 * meses de una hipoteca con condiciones completas (trackingMode='auto'),
 * cuando no hay movimientos `mortgage_payment` reales registrados. Se usa
 * solo como respaldo: si existen movimientos reales, siempre prevalecen
 * (ver assets/[id].astro).
 */
export function estimateTrailingYearMortgageSplit(terms: AmortizationTerms, asOfDate: string): { interestCents: number; principalCents: number } {
  const yearAgo = isoDateMinusDays(asOfDate, 365);
  const windowStart = terms.startDate > yearAgo ? terms.startDate : yearAgo;
  if (windowStart >= asOfDate) return { interestCents: 0, principalCents: 0 };

  const balanceStart = scheduledBalanceCents(terms, windowStart);
  const balanceEnd = scheduledBalanceCents(terms, asOfDate);
  const principalCents = Math.max(0, balanceStart - balanceEnd);

  const monthsInWindow = monthsBetween(windowStart, asOfDate);
  const cuotaMensualCents = monthlyPaymentCents(terms.originalAmountCents, terms.annualRateBasisPoints, terms.termYears * 12);
  const totalPaidCents = cuotaMensualCents * monthsInWindow;
  const interestCents = Math.max(0, Math.round(totalPaidCents - principalCents));

  return { interestCents, principalCents: Math.round(principalCents) };
}

const MIN_CAPITAL_PROPIO_CENTS = 100; // 1€: evita división por (casi) cero en ROCE

export function computePropertyProfitability(input: PropertyProfitabilityInput): PropertyProfitability {
  const inversionTotalCents = totalAcquisitionCostCents(input.acquisition);
  const capitalPropioCents = Math.max(0, inversionTotalCents - input.capitalFinanciadoCents);
  const gastosAnualesCents = input.fixedAnnualCostsCents + input.recordedExpenseCents;
  const cashflowAnualCents = input.rentalIncomeCents - gastosAnualesCents - input.mortgageInterestCents - input.mortgagePrincipalCents;

  const pct = (numerator: number) => (inversionTotalCents > 0 ? (numerator / inversionTotalCents) * 100 : null);

  return {
    inversionTotalCents,
    capitalFinanciadoCents: input.capitalFinanciadoCents,
    capitalPropioCents,
    ingresoAnualCents: input.rentalIncomeCents,
    gastosAnualesCents,
    interesAnualHipotecaCents: input.mortgageInterestCents,
    cashflowAnualCents,
    rentabilidadBrutaPct: pct(input.rentalIncomeCents),
    rentabilidadNetaAntesFinanciacionPct: pct(input.rentalIncomeCents - gastosAnualesCents),
    rentabilidadNetaDespuesFinanciacionPct: pct(input.rentalIncomeCents - gastosAnualesCents - input.mortgageInterestCents),
    rocePct: capitalPropioCents >= MIN_CAPITAL_PROPIO_CENTS ? (cashflowAnualCents / capitalPropioCents) * 100 : null,
  };
}
