// Fechas como enteros (año, mes 1-12, día) para no depender del huso horario
// del entorno: toda la serie de funciones de este archivo trabaja en UTC
// "de calendario" puro, nunca con `Date` local. Esto es lo que hace que el
// cambio de hora (DST) no afecte: no se almacenan horas, solo fechas.

export interface YMD {
  year: number;
  month: number; // 1-12
  day: number;
}

const ISO_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

export function parseISODate(iso: string): YMD {
  const m = ISO_RE.exec(iso);
  if (!m) throw new Error(`fecha inválida: ${iso}`);
  return { year: Number(m[1]), month: Number(m[2]), day: Number(m[3]) };
}

export function toISODate({ year, month, day }: YMD): string {
  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function daysInMonth(year: number, month: number): number {
  const lengths = [31, isLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return lengths[((month - 1) % 12 + 12) % 12];
}

/** Días desde una época arbitraria fija (día 0 = 0001-01-01 proléptico); solo para comparar/sumar días. */
export function toEpochDay({ year, month, day }: YMD): number {
  // Algoritmo de Howard Hinnant (days_from_civil), válido para calendario gregoriano proléptico.
  const y = month <= 2 ? year - 1 : year;
  const era = Math.floor((y >= 0 ? y : y - 399) / 400);
  const yoe = y - era * 400;
  const mp = (month + 9) % 12;
  const doy = Math.floor((153 * mp + 2) / 5) + day - 1;
  const doe = yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
  return era * 146097 + doe - 719468;
}

export function fromEpochDay(epochDay: number): YMD {
  const z = epochDay + 719468;
  const era = Math.floor((z >= 0 ? z : z - 146096) / 146097);
  const doe = z - era * 146097;
  const yoe = Math.floor((doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365);
  const y = yoe + era * 400;
  const doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100));
  const mp = Math.floor((5 * doy + 2) / 153);
  const day = doy - Math.floor((153 * mp + 2) / 5) + 1;
  const month = mp < 10 ? mp + 3 : mp - 9;
  const year = month <= 2 ? y + 1 : y;
  return { year, month, day };
}

export function addDays(date: YMD, days: number): YMD {
  return fromEpochDay(toEpochDay(date) + days);
}

export function compareYMD(a: YMD, b: YMD): number {
  return toEpochDay(a) - toEpochDay(b);
}

/**
 * Suma `n` meses al ancla `(year, month, anchorDay)`, recortando el día al
 * último del mes resultante si no existe (p. ej. 31 de enero + 1 mes = 28/29
 * de febrero, nunca el 3 de marzo). Recalcula siempre desde el ancla original,
 * no desde la ocurrencia anterior, para que el recorte de un mes corto no se
 * "arrastre" a los siguientes (evita el error clásico 31→28→28→28...).
 */
export function addMonthsFromAnchor(anchorYear: number, anchorMonth: number, anchorDay: number, n: number): YMD {
  const totalMonths = (anchorMonth - 1) + n;
  const year = anchorYear + Math.floor(totalMonths / 12);
  const month = ((totalMonths % 12) + 12) % 12 + 1;
  const day = Math.min(anchorDay, daysInMonth(year, month));
  return { year, month, day };
}

/** Igual que `addMonthsFromAnchor` pero en años: recorta el 29 de febrero a 28 en años no bisiestos. */
export function addYearsFromAnchor(anchorYear: number, anchorMonth: number, anchorDay: number, n: number): YMD {
  return addMonthsFromAnchor(anchorYear, anchorMonth, anchorDay, n * 12);
}
