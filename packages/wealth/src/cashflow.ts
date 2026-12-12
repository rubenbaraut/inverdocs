import type { MovementType } from '@inverdocs/database';
import { sumCents } from './money';

export interface MovementRow {
  type: MovementType;
  amountCents: number; // siempre positivo; el signo lo da `type`
  principalCents?: number | null;
  interestCents?: number | null;
}

export interface CashflowSummary {
  incomeCents: number;
  expenseCents: number;
  // amortización de hipoteca: reduce deuda, no es gasto ni ingreso.
  mortgagePrincipalCents: number;
  // intereses de hipoteca: sí son gasto.
  mortgageInterestCents: number;
  cashflowCents: number; // income - expense - interés de hipoteca
  // Suma de transferencias/aportaciones/retiradas: se reporta aparte porque
  // DECISIONES.md bloque 2 exige que NUNCA se cuenten como ingreso/gasto ni
  // como pérdida/ganancia patrimonial.
  transfersCents: number;
  contributionsCents: number;
  withdrawalsCents: number;
}

/**
 * Clasifica una lista de movimientos en cashflow real vs. movimientos de
 * capital propio (transferencias, aportaciones, retiradas), que nunca deben
 * sumarse como ingreso/gasto (DECISIONES.md bloque 2). Para `mortgage_payment`
 * separa amortización (capital, no es gasto) de interés (sí es gasto).
 */
export function summarizeCashflow(movements: readonly MovementRow[]): CashflowSummary {
  let incomeCents = 0;
  let expenseCents = 0;
  let mortgagePrincipalCents = 0;
  let mortgageInterestCents = 0;
  let transfersCents = 0;
  let contributionsCents = 0;
  let withdrawalsCents = 0;

  for (const m of movements) {
    switch (m.type) {
      case 'income':
        incomeCents += m.amountCents;
        break;
      case 'expense':
        expenseCents += m.amountCents;
        break;
      case 'transfer':
        transfersCents += m.amountCents;
        break;
      case 'contribution':
        contributionsCents += m.amountCents;
        break;
      case 'withdrawal':
        withdrawalsCents += m.amountCents;
        break;
      case 'mortgage_payment': {
        const principal = m.principalCents ?? 0;
        const interest = m.interestCents ?? 0;
        if (principal + interest !== m.amountCents) {
          throw new Error(`mortgage_payment inconsistente: ${principal} + ${interest} != ${m.amountCents}`);
        }
        mortgagePrincipalCents += principal;
        mortgageInterestCents += interest;
        break;
      }
    }
  }

  const cashflowCents = incomeCents - expenseCents - mortgageInterestCents;

  return {
    incomeCents,
    expenseCents,
    mortgagePrincipalCents,
    mortgageInterestCents,
    cashflowCents,
    transfersCents,
    contributionsCents,
    withdrawalsCents,
  };
}

/**
 * Rentabilidad (ver DECISIONES.md: "distinguir flujo de liquidez de
 * rentabilidad y patrimonio"): la variación de valor de un activo entre dos
 * fechas, descontando las aportaciones/retiradas propias del período (que no
 * son ganancia ni pérdida, solo movimiento de capital).
 */
export function computeReturn(startValueCents: number, endValueCents: number, netContributionsCents: number): number {
  return endValueCents - startValueCents - netContributionsCents;
}

export const sumMovementAmounts = sumCents;
