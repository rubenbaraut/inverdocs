import { describe, expect, it } from 'vitest';
import { computeNetWorth, type AssetSnapshot, type LiabilitySnapshot } from './net-worth';

describe('computeNetWorth — titularidad y deuda', () => {
  it('un activo y un pasivo al 100% se restan directamente', () => {
    const assets: AssetSnapshot[] = [{ id: 'a1', type: 'inmueble', ownershipPermille: 1000, valueCents: 30_000_000 }];
    const liabilities: LiabilitySnapshot[] = [{ id: 'l1', type: 'hipoteca', ownershipPermille: 1000, valueCents: 20_000_000 }];
    const result = computeNetWorth(assets, liabilities);
    expect(result.totalAssetsCents).toBe(30_000_000);
    expect(result.totalLiabilitiesCents).toBe(20_000_000);
    expect(result.netWorthCents).toBe(10_000_000);
  });

  it('inmueble y su hipoteca al 50% de titularidad no duplican ni anulan la deuda del otro', () => {
    // Piso de 300.000€ compartido al 50%, con hipoteca de 200.000€ también al 50%.
    const assets: AssetSnapshot[] = [{ id: 'a1', type: 'inmueble', ownershipPermille: 500, valueCents: 30_000_000 }];
    const liabilities: LiabilitySnapshot[] = [{ id: 'l1', type: 'hipoteca', ownershipPermille: 500, valueCents: 20_000_000 }];
    const result = computeNetWorth(assets, liabilities);
    expect(result.totalAssetsCents).toBe(15_000_000); // 150.000€
    expect(result.totalLiabilitiesCents).toBe(10_000_000); // 100.000€
    expect(result.netWorthCents).toBe(5_000_000); // 50.000€, no 25.000€ ni 100.000€
  });

  it('titularidades distintas en activo y pasivo se prorratean cada una por separado', () => {
    // Titularidad del inmueble (60%) y de la hipoteca (40%) no tienen por qué coincidir.
    const assets: AssetSnapshot[] = [{ id: 'a1', type: 'inmueble', ownershipPermille: 600, valueCents: 10_000_000 }];
    const liabilities: LiabilitySnapshot[] = [{ id: 'l1', type: 'hipoteca', ownershipPermille: 400, valueCents: 5_000_000 }];
    const result = computeNetWorth(assets, liabilities);
    expect(result.totalAssetsCents).toBe(6_000_000);
    expect(result.totalLiabilitiesCents).toBe(2_000_000);
    expect(result.netWorthCents).toBe(4_000_000);
  });

  it('agrupa por tipo de activo/pasivo para las gráficas de distribución', () => {
    const assets: AssetSnapshot[] = [
      { id: 'a1', type: 'inmueble', ownershipPermille: 1000, valueCents: 10_000 },
      { id: 'a2', type: 'cuenta', ownershipPermille: 1000, valueCents: 5_000 },
      { id: 'a3', type: 'cuenta', ownershipPermille: 1000, valueCents: 2_000 },
    ];
    const result = computeNetWorth(assets, []);
    expect(result.assetsByType).toEqual({ inmueble: 10_000, cuenta: 7_000 });
  });

  it('el ratio de endeudamiento es 0 si no hay activos, no una división por cero', () => {
    const result = computeNetWorth([], [{ id: 'l1', type: 'prestamo', ownershipPermille: 1000, valueCents: 1000 }]);
    expect(result.debtRatioPermille).toBe(0);
  });

  it('calcula el ratio de endeudamiento en milésimas', () => {
    const assets: AssetSnapshot[] = [{ id: 'a1', type: 'cuenta', ownershipPermille: 1000, valueCents: 10_000 }];
    const liabilities: LiabilitySnapshot[] = [{ id: 'l1', type: 'prestamo', ownershipPermille: 1000, valueCents: 2_500 }];
    const result = computeNetWorth(assets, liabilities);
    expect(result.debtRatioPermille).toBe(250); // 25.0%
  });
});
