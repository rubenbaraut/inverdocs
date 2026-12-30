import type { SpanishProvince } from '@inverdocs/database';

// Estimación orientativa del ITP (transmisiones patrimoniales, vivienda
// usada) a partir del tipo GENERAL de cada comunidad autónoma. El usuario
// pidió esto explícitamente sabiendo que es una estimación: los tipos reales
// tienen tramos por valor y bonificaciones (vivienda habitual, jóvenes,
// familia numerosa...) que esta app no modela — ver AskUserQuestion de esta
// sesión. El campo de ITP de la ficha siempre queda editable; esto solo
// prellena un valor de partida.
const ITP_RATE_BASIS_POINTS_BY_PROVINCE: Record<SpanishProvince, number> = {
  // Andalucía 7%
  Almería: 700, Cádiz: 700, Córdoba: 700, Granada: 700, Huelva: 700, Jaén: 700, Málaga: 700, Sevilla: 700,
  // Aragón 8%
  Huesca: 800, Teruel: 800, Zaragoza: 800,
  // Asturias 8%
  Asturias: 800,
  // Illes Balears 8%
  'Illes Balears': 800,
  // Canarias 6.5%
  'Las Palmas': 650, 'Santa Cruz de Tenerife': 650,
  // Cantabria 9%
  Cantabria: 900,
  // Castilla-La Mancha 9%
  Albacete: 900, 'Ciudad Real': 900, Cuenca: 900, Guadalajara: 900, Toledo: 900,
  // Castilla y León 8%
  Ávila: 800, Burgos: 800, León: 800, Palencia: 800, Salamanca: 800, Segovia: 800, Soria: 800, Valladolid: 800, Zamora: 800,
  // Catalunya 10%
  Barcelona: 1000, Girona: 1000, Lleida: 1000, Tarragona: 1000,
  // Comunitat Valenciana 10%
  Alicante: 1000, Castellón: 1000, Valencia: 1000,
  // Extremadura 8%
  Badajoz: 800, Cáceres: 800,
  // Galicia 8%
  'A Coruña': 800, Lugo: 800, Ourense: 800, Pontevedra: 800,
  // Madrid 6%
  Madrid: 600,
  // Murcia 8%
  Murcia: 800,
  // Navarra 6%
  Navarra: 600,
  // País Vasco (varía por territorio histórico)
  'Álava/Araba': 700, Bizkaia: 400, Gipuzkoa: 400,
  // La Rioja 7%
  'La Rioja': 700,
  // Ceuta y Melilla 6%
  Ceuta: 600, Melilla: 600,
};

export function estimateItpRateBasisPoints(province: SpanishProvince | string | null | undefined): number | null {
  if (!province) return null;
  return ITP_RATE_BASIS_POINTS_BY_PROVINCE[province as SpanishProvince] ?? null;
}

export function estimateItpCents(purchasePriceCents: number | null | undefined, province: SpanishProvince | string | null | undefined): number | null {
  const rate = estimateItpRateBasisPoints(province);
  if (rate === null || !purchasePriceCents) return null;
  return Math.round((purchasePriceCents * rate) / 10_000);
}
