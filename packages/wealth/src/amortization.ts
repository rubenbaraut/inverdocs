import { valueAsOf } from './history';

// Amortización francesa (cuota constante), el sistema estándar de las
// hipotecas españolas: permite calcular el saldo pendiente de un préstamo en
// cualquier fecha a partir de sus condiciones (capital, tipo, plazo, fecha de
// inicio), SIN que el usuario tenga que registrar una valoración manual cada
// vez — así, al pasar el tiempo, el pasivo baja (y el patrimonio neto sube)
// automáticamente. Una valoración manual (ver history.ts) sigue pudiendo
// registrarse para casos que esta fórmula no cubre (p.ej. una amortización
// anticipada parcial) y, cuando existe, prevalece sobre el cálculo.
export const BASIS_POINT = 1 / 10_000; // 1 punto básico = 0.01%

export interface AmortizationTerms {
  originalAmountCents: number;
  annualRateBasisPoints: number; // tipo efectivo anual, ya con bonificaciones aplicadas
  termYears: number;
  startDate: string; // 'YYYY-MM-DD'
}

/** Meses completos transcurridos entre dos fechas 'YYYY-MM-DD', nunca negativo. */
export function monthsBetween(startDate: string, asOfDate: string): number {
  const [sy, sm, sd] = startDate.split('-').map(Number);
  const [ay, am, ad] = asOfDate.split('-').map(Number);
  let months = (ay - sy) * 12 + (am - sm);
  if (ad < sd) months -= 1;
  return Math.max(0, months);
}

/** Cuota mensual constante (sistema francés). Tipo 0% → amortización lineal. */
export function monthlyPaymentCents(originalAmountCents: number, annualRateBasisPoints: number, termMonths: number): number {
  if (termMonths <= 0) return 0;
  const i = (annualRateBasisPoints * BASIS_POINT) / 12;
  if (i === 0) return originalAmountCents / termMonths;
  return (originalAmountCents * i) / (1 - Math.pow(1 + i, -termMonths));
}

/** Saldo pendiente tras `paymentsMade` cuotas mensuales (sistema francés). */
export function outstandingBalanceCents(originalAmountCents: number, annualRateBasisPoints: number, termMonths: number, paymentsMade: number): number {
  const k = Math.min(Math.max(0, paymentsMade), termMonths);
  if (termMonths <= 0) return 0;
  const i = (annualRateBasisPoints * BASIS_POINT) / 12;
  if (i === 0) return Math.round((originalAmountCents * (termMonths - k)) / termMonths);
  const factor = Math.pow(1 + i, termMonths);
  const factorK = Math.pow(1 + i, k);
  return Math.round((originalAmountCents * (factor - factorK)) / (factor - 1));
}

/**
 * Saldo pendiente de un préstamo en `asOfDate`, a partir de sus condiciones.
 * Antes del inicio devuelve el capital concedido; al final del plazo, 0.
 */
export function scheduledBalanceCents(terms: AmortizationTerms, asOfDate: string): number {
  if (asOfDate < terms.startDate) return terms.originalAmountCents;
  const termMonths = terms.termYears * 12;
  const paymentsMade = monthsBetween(terms.startDate, asOfDate);
  return outstandingBalanceCents(terms.originalAmountCents, terms.annualRateBasisPoints, termMonths, paymentsMade);
}

/**
 * Serie de fechas mensuales (día 1) entre `startDate` y `endDate`, ambas
 * incluidas su mes. Para alimentar el eje X de la evolución del patrimonio
 * con pasivos en modo automático, que no tienen valoraciones manuales que
 * aporten fechas propias.
 */
export function monthlyDateGrid(startDate: string, endDate: string): string[] {
  if (startDate > endDate) return [];
  const [sy, sm] = startDate.split('-').map(Number);
  const [ey, em] = endDate.split('-').map(Number);
  const dates: string[] = [];
  let y = sy;
  let m = sm;
  while (y < ey || (y === ey && m <= em)) {
    dates.push(`${y}-${String(m).padStart(2, '0')}-01`);
    m += 1;
    if (m > 12) {
      m = 1;
      y += 1;
    }
  }
  return dates;
}

export interface BonificationInput {
  discountBasisPoints: number;
  active: boolean;
}

/** Tipo efectivo tras restar las bonificaciones que se cumplen ahora mismo (nunca por debajo de 0). */
export function effectiveRateBasisPoints(baseRateBasisPoints: number, bonifications: readonly BonificationInput[]): number {
  const discount = bonifications.filter((b) => b.active).reduce((sum, b) => sum + b.discountBasisPoints, 0);
  return Math.max(0, baseRateBasisPoints - discount);
}

export interface LiabilityTrackingInput {
  trackingMode: string; // 'manual' | 'auto'; string porque llega directo de una columna Drizzle sin modo enum
  interestRateBasisPoints: number | null;
  originalAmountCents: number | null;
  termYears: number | null;
  startDate: string | null;
}

/**
 * Saldo pendiente de un pasivo en `asOfDate`: en modo 'auto' (con
 * condiciones completas) se calcula solo por amortización, aplicando el tipo
 * efectivo tras bonificaciones; en cualquier otro caso (modo 'manual', o
 * 'auto' con datos incompletos) se usa el histórico de valoraciones
 * registradas a mano, exactamente como antes de esta funcionalidad.
 */
export function liabilityBalanceAsOf(
  liability: LiabilityTrackingInput,
  valuations: readonly { valueCents: number; asOfDate: string; enteredAt: number }[],
  bonifications: readonly BonificationInput[],
  asOfDate: string,
): number | null {
  if (
    liability.trackingMode === 'auto' &&
    liability.interestRateBasisPoints !== null &&
    liability.originalAmountCents !== null &&
    liability.termYears !== null &&
    liability.startDate !== null
  ) {
    return scheduledBalanceCents(
      {
        originalAmountCents: liability.originalAmountCents,
        annualRateBasisPoints: effectiveRateBasisPoints(liability.interestRateBasisPoints, bonifications),
        termYears: liability.termYears,
        startDate: liability.startDate,
      },
      asOfDate,
    );
  }
  return valueAsOf(valuations, asOfDate);
}
