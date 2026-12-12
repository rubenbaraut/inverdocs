export const OCCURRENCE_STATUSES = [
  'previsto',
  'confirmado',
  'pendiente',
  'en_curso',
  'completado',
  'vencido',
  'pospuesto',
  'cancelado',
] as const;
export type OccurrenceStatus = (typeof OCCURRENCE_STATUSES)[number];

// Estados que representan un desenlace ya decidido por el usuario: nunca se
// sobrescriben automáticamente por el paso del tiempo.
const TERMINAL_OR_MANUAL = new Set<OccurrenceStatus>(['completado', 'cancelado', 'en_curso', 'pospuesto', 'vencido']);

/**
 * "Vencido" separa la certeza operativa (¿pasó la fecha sin resolverse?) del
 * estado guardado: se deriva en lectura en vez de exigir un job que reescriba
 * cada fila cuando pasa la medianoche (fases/04-calendario.md: "derivar
 * vencimiento cuando proceda"). Guardar explícitamente 'vencido' (p. ej. tras
 * un resumen por email) también es válido y se respeta sin recalcular.
 */
export function effectiveStatus(stored: OccurrenceStatus, occurrenceDate: string, todayISO: string): OccurrenceStatus {
  if (TERMINAL_OR_MANUAL.has(stored)) return stored;
  if (occurrenceDate < todayISO) return 'vencido';
  return stored;
}
