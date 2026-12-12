import { applyOwnership, sumCents } from './money';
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
