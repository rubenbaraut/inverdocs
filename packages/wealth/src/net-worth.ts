import { applyOwnership, sumCents } from './money';
import { valueAsOf, type ValuationRow } from './history';
import type { AssetType, LiabilityType } from '@inverdocs/database';

export interface AssetSnapshot {
  id: string;
  type: AssetType;
  ownershipPermille: number;
  valueCents: number; // ya resuelto a una fecha (ver history.ts)
}

export interface LiabilitySnapshot {
  id: string;
  type: LiabilityType;
  ownershipPermille: number;
  valueCents: number; // saldo pendiente, siempre positivo
}

export interface NetWorthBreakdown {
  totalAssetsCents: number;
  totalLiabilitiesCents: number;
  netWorthCents: number;
  debtRatioPermille: number; // pasivos/activos en milésimas; 0 si activos = 0
  assetsByType: Record<string, number>;
  liabilitiesByType: Record<string, number>;
}

/**
 * Calcula el patrimonio neto aplicando el porcentaje de titularidad a cada
 * activo y pasivo por separado antes de sumar, evitando el doble cómputo de
 * deuda y valor que exige DECISIONES.md bloque 2 (p.ej. un inmueble al 50%
 * con una hipoteca asociada también al 50%: cada uno se prorratea por su
 * propia titularidad, no por la del otro).
 */
export function computeNetWorth(assets: readonly AssetSnapshot[], liabilities: readonly LiabilitySnapshot[]): NetWorthBreakdown {
  const assetsByType: Record<string, number> = {};
  const assetOwnedCents = assets.map((a) => {
    const owned = applyOwnership(a.valueCents, a.ownershipPermille);
    assetsByType[a.type] = (assetsByType[a.type] ?? 0) + owned;
    return owned;
  });

  const liabilitiesByType: Record<string, number> = {};
  const liabilityOwnedCents = liabilities.map((l) => {
    const owned = applyOwnership(l.valueCents, l.ownershipPermille);
    liabilitiesByType[l.type] = (liabilitiesByType[l.type] ?? 0) + owned;
    return owned;
  });

  const totalAssetsCents = sumCents(assetOwnedCents);
  const totalLiabilitiesCents = sumCents(liabilityOwnedCents);
  const netWorthCents = totalAssetsCents - totalLiabilitiesCents;
  const debtRatioPermille = totalAssetsCents > 0 ? Math.round((totalLiabilitiesCents * 1000) / totalAssetsCents) : 0;

  return { totalAssetsCents, totalLiabilitiesCents, netWorthCents, debtRatioPermille, assetsByType, liabilitiesByType };
}

// Evolución del patrimonio: a diferencia del "resumen" (una sola fecha), aquí
// se recalcula computeNetWorth en cada fecha en la que CUALQUIER activo o
// pasivo del usuario tiene una valoración, incluidos los archivados — un
// activo archivado sí contó para el patrimonio mientras existió, solo deja
// de contar a partir de su `archivedAt` (en adelante se trata como ausente,
// igual que si nunca hubiera tenido valoración esa fecha).
export interface HistoricalItem {
  id: string;
  type: AssetType | LiabilityType;
  ownershipPermille: number;
  archivedAt: string | null; // 'YYYY-MM-DD', null si sigue activo
  valuations: readonly ValuationRow[];
  // Para pasivos con seguimiento automático (ver @inverdocs/wealth
  // amortization.ts): sustituye el histórico de `valuations` por el saldo
  // calculado por amortización en cada fecha. Opcional para no acoplar este
  // módulo a los detalles de amortización ni a los de un activo/pasivo real.
  resolveValueAsOf?: (date: string) => number | null;
}

export interface NetWorthHistoryPoint {
  date: string;
  totalAssetsCents: number;
  totalLiabilitiesCents: number;
  netWorthCents: number;
}

/**
 * Fechas únicas y ordenadas de un conjunto de históricos, para usar como eje
 * X. `extraDates` permite añadir fechas que no vienen de una valoración
 * manual, como la rejilla mensual de un pasivo con amortización automática.
 */
export function collectHistoryDates(items: readonly HistoricalItem[], extraDates: readonly string[] = []): string[] {
  const dates = new Set<string>();
  for (const item of items) {
    for (const v of item.valuations) dates.add(v.asOfDate);
  }
  for (const d of extraDates) dates.add(d);
  return [...dates].sort();
}

export function computeNetWorthHistory(
  dates: readonly string[],
  assetItems: readonly HistoricalItem[],
  liabilityItems: readonly HistoricalItem[],
): NetWorthHistoryPoint[] {
  const resolveSnapshots = <T extends AssetType | LiabilityType>(items: readonly HistoricalItem[], date: string) =>
    items
      .filter((item) => !item.archivedAt || item.archivedAt > date)
      .map((item) => {
        const valueCents = item.resolveValueAsOf ? item.resolveValueAsOf(date) : valueAsOf(item.valuations, date);
        return valueCents === null ? null : { id: item.id, type: item.type as T, ownershipPermille: item.ownershipPermille, valueCents };
      })
      .filter((snapshot): snapshot is { id: string; type: T; ownershipPermille: number; valueCents: number } => snapshot !== null);

  return dates.map((date) => {
    const assets = resolveSnapshots<AssetType>(assetItems, date);
    const liabilities = resolveSnapshots<LiabilityType>(liabilityItems, date);
    const { totalAssetsCents, totalLiabilitiesCents, netWorthCents } = computeNetWorth(assets, liabilities);
    return { date, totalAssetsCents, totalLiabilitiesCents, netWorthCents };
  });
}
