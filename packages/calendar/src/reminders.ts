import { parseISODate, toEpochDay } from './dates';

/**
 * ¿Toca avisar hoy de esta ocurrencia? `reminderDaysBefore` cuenta días de
 * calendario (no horas), así que el cambio de hora (DST) no lo afecta: todo
 * son fechas, nunca instantes. Un aviso por ocurrencia se dedupe por el par
 * (ocurrencia, fecha programada) en `calendar_reminder_log` (índice único),
 * no aquí; esta función solo decide si hoy es el día.
 */
export function isOccurrenceReminderDue(occurrenceDateISO: string, todayISO: string, reminderDaysBefore: number): boolean {
  const days = toEpochDay(parseISODate(occurrenceDateISO)) - toEpochDay(parseISODate(todayISO));
  return days === reminderDaysBefore;
}

/** Resumen semanal: siempre el lunes, identificado por la fecha de ese lunes (clave de deduplicación). */
export function isWeeklySummaryDay(todayISO: string): boolean {
  // toEpochDay: el día 0 es 1970-01-01 (jueves). 1970-01-05 (lunes) es epochDay 4,
  // así que epochDay % 7 === 4 identifica cualquier lunes (comprobado con test).
  return ((toEpochDay(parseISODate(todayISO)) % 7) + 7) % 7 === 4;
}

/** Resumen mensual: siempre el día 1. */
export function isMonthlySummaryDay(todayISO: string): boolean {
  return parseISODate(todayISO).day === 1;
}

const MAX_REMINDER_ATTEMPTS = 3;

/** Tras un fallo de envío, ¿se reintenta en la siguiente pasada del job? */
export function shouldRetryReminder(previousAttempts: number): boolean {
  return previousAttempts < MAX_REMINDER_ATTEMPTS;
}
