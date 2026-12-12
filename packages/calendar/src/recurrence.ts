import { addDays, addMonthsFromAnchor, addYearsFromAnchor, compareYMD, parseISODate, toISODate, type YMD } from './dates';

export type Frequency = 'none' | 'daily' | 'weekly' | 'monthly' | 'yearly';
export type EndMode = 'never' | 'count' | 'until';

export interface RecurrenceRule {
  startDate: string; // 'YYYY-MM-DD'
  freq: Frequency;
  intervalCount: number; // >= 1
  endMode: EndMode;
  endCount?: number | null; // requerido si endMode === 'count'
  endUntil?: string | null; // requerido si endMode === 'until'
}

const MAX_OCCURRENCES = 10_000; // salvaguarda: una regla mal configurada (p. ej. intervalo 0) no puede generar sin límite

function occurrenceAt(anchor: YMD, freq: Frequency, interval: number, n: number): YMD {
  switch (freq) {
    case 'none':
      return anchor;
    case 'daily':
      return addDays(anchor, n * interval);
    case 'weekly':
      return addDays(anchor, n * interval * 7);
    case 'monthly':
      return addMonthsFromAnchor(anchor.year, anchor.month, anchor.day, n * interval);
    case 'yearly':
      return addYearsFromAnchor(anchor.year, anchor.month, anchor.day, n * interval);
  }
}

/**
 * Genera las fechas de ocurrencia de una regla hasta `horizonEnd` (inclusive)
 * o hasta su propio fin (`count`/`until`), lo que ocurra antes. Cada fecha se
 * recalcula desde la fecha de inicio (el "ancla"), nunca desde la anterior,
 * para que el recorte de fin de mes no se arrastre (ver `addMonthsFromAnchor`).
 */
export function generateOccurrenceDates(rule: RecurrenceRule, horizonEnd: string): string[] {
  if (rule.intervalCount < 1 || !Number.isInteger(rule.intervalCount)) {
    throw new Error('intervalCount debe ser un entero >= 1');
  }
  const anchor = parseISODate(rule.startDate);
  const horizon = parseISODate(horizonEnd);
  const until = rule.endMode === 'until' && rule.endUntil ? parseISODate(rule.endUntil) : null;
  const dates: string[] = [];
  for (let n = 0; n < MAX_OCCURRENCES; n++) {
    if (rule.freq === 'none' && n > 0) break;
    if (rule.endMode === 'count' && rule.endCount != null && n >= rule.endCount) break;
    const date = occurrenceAt(anchor, rule.freq, rule.intervalCount, n);
    if (until && compareYMD(date, until) > 0) break;
    if (compareYMD(date, horizon) > 0) break;
    dates.push(toISODate(date));
  }
  return dates;
}

export interface ExistingOccurrence {
  id: string;
  originalDate: string;
  date: string;
  status: string;
  isException: boolean;
}

export interface RegenerationPlan<T extends ExistingOccurrence> {
  /** Ocurrencias que se conservan tal cual (pasadas, completadas/canceladas, o editadas individualmente). */
  toKeep: T[];
  /** Ocurrencias futuras generadas por la regla anterior que ya no corresponden y se eliminan. */
  toRemove: T[];
  /** Fechas nuevas (futuras) que hay que materializar como ocurrencia. */
  toCreateDates: string[];
}

const PROTECTED_STATUSES = new Set(['completado', 'cancelado']);

/**
 * Decide qué hacer al editar la regla de una serie: el histórico (pasado,
 * completado/cancelado o editado como excepción individual) nunca se toca;
 * solo las ocurrencias futuras "normales" (generadas por la regla, aún sin
 * resolver) se sustituyen por las que marque la regla nueva, sin duplicar una
 * fecha que ya esté protegida (fases/04-calendario.md: "sin alterar histórico
 * ni duplicar").
 */
export function planRegeneration<T extends ExistingOccurrence>(
  existing: readonly T[],
  newOriginalDates: readonly string[],
  todayISO: string,
): RegenerationPlan<T> {
  const isProtected = (o: T) => o.isException || PROTECTED_STATUSES.has(o.status) || o.originalDate < todayISO || o.date < todayISO;
  const toKeep = existing.filter(isProtected);
  const toRemove = existing.filter((o) => !isProtected(o));
  const protectedDates = new Set(toKeep.map((o) => o.originalDate));
  const toCreateDates = newOriginalDates.filter((d) => d >= todayISO && !protectedDates.has(d));
  return { toKeep, toRemove, toCreateDates };
}
