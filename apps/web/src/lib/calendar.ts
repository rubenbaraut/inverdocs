import { and, eq, inArray } from 'drizzle-orm';
import { createDb, calendarOccurrences, calendarSeries, type CalendarFrequency, type CalendarSource } from '@inverdocs/database';
import { generateOccurrenceDates, planRegeneration, parseISODate, toISODate, addMonthsFromAnchor, compareYMD, daysInMonth, type ExistingOccurrence, type RecurrenceRule } from '@inverdocs/calendar';

/** Horizonte de materialización: hasta 2 años vista, para no generar ocurrencias sin límite para una serie "never". */
export function horizonEnd(todayISO: string): string {
  const [y, m, d] = todayISO.split('-').map(Number);
  return `${y + 2}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

/** Próxima fecha (>= hoy) en que cae el día `day` del mes (recortado al último día del mes si no existe). */
export function nextMonthlyDayOnOrAfter(today: string, day: number): string {
  const t = parseISODate(today);
  const thisMonth = { year: t.year, month: t.month, day: Math.min(day, daysInMonth(t.year, t.month)) };
  if (compareYMD(thisMonth, t) >= 0) return toISODate(thisMonth);
  return toISODate(addMonthsFromAnchor(t.year, t.month, day, 1));
}

/** Primera ocurrencia (>= hoy) de un ciclo que se repite cada `intervalMonths` meses desde `anchorDate`. */
export function nextRecurrenceOnOrAfter(anchorDate: string, intervalMonths: number, today: string): string {
  const anchor = parseISODate(anchorDate);
  const t = parseISODate(today);
  let n = 0;
  let candidate = addMonthsFromAnchor(anchor.year, anchor.month, anchor.day, 0);
  while (compareYMD(candidate, t) < 0) {
    n += 1;
    candidate = addMonthsFromAnchor(anchor.year, anchor.month, anchor.day, n * intervalMonths);
  }
  return toISODate(candidate);
}

/** "Hoy" en la zona horaria del usuario (no la del Worker), para recordatorios. */
export function todayInTimezone(timezone: string): string {
  try {
    return new Intl.DateTimeFormat('en-CA', { timeZone: timezone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  } catch {
    return todayISO(); // huso horario inválido: se degrada a UTC en vez de fallar el job completo
  }
}

type Db = ReturnType<typeof createDb>;

/**
 * D1 limita a 100 variables ligadas por sentencia: una serie "never"
 * generando 2 años de ocurrencias diarias/semanales fácilmente supera eso en
 * un único INSERT ... VALUES. Se trocea en lotes seguros en vez de insertar
 * todo de una vez (visto en vivo al probar una hipoteca mensual a 35 meses:
 * 8 columnas ligadas × 35 filas = 280 variables, por encima del límite).
 */
async function insertOccurrencesChunked(
  db: Db,
  rows: { id: string; seriesId: string; userId: string; date: string; originalDate: string; amountCents: number | null }[],
): Promise<void> {
  const CHUNK_SIZE = 12;
  for (let i = 0; i < rows.length; i += CHUNK_SIZE) {
    await db.insert(calendarOccurrences).values(rows.slice(i, i + CHUNK_SIZE));
  }
}

/** Crea una serie y materializa sus ocurrencias hasta el horizonte. Usado al crear. */
export async function createSeriesWithOccurrences(
  db: Db,
  userId: string,
  series: {
    title: string;
    category: string;
    cashflowKind: string;
    assetId?: string;
    liabilityId?: string;
    amountCents?: number;
    amountCertain: boolean;
    dateCertain: boolean;
    startDate: string;
    freq: CalendarFrequency;
    intervalCount: number;
    endMode: string;
    endCount?: number;
    endUntil?: string;
    notes?: string;
    source?: CalendarSource;
    templateKey?: string;
  },
): Promise<string> {
  const seriesId = crypto.randomUUID();
  await db.insert(calendarSeries).values({ id: seriesId, userId, ...series });

  const rule: RecurrenceRule = {
    startDate: series.startDate,
    freq: series.freq,
    intervalCount: series.intervalCount,
    endMode: series.endMode as RecurrenceRule['endMode'],
    endCount: series.endCount ?? null,
    endUntil: series.endUntil ?? null,
  };
  const dates = generateOccurrenceDates(rule, horizonEnd(todayISO()));
  await insertOccurrencesChunked(
    db,
    dates.map((date) => ({
      id: crypto.randomUUID(),
      seriesId,
      userId,
      date,
      originalDate: date,
      amountCents: series.amountCents ?? null,
    })),
  );
  return seriesId;
}

/**
 * Tras editar la regla de una serie: regenera solo las ocurrencias futuras
 * "normales" (sin tocar histórico, excepciones individuales o estados
 * terminales) según `planRegeneration` (fases/04-calendario.md).
 */
export async function regenerateSeriesOccurrences(
  db: Db,
  seriesId: string,
  userId: string,
  rule: RecurrenceRule,
  defaultAmountCents: number | null,
): Promise<void> {
  const existingRows = await db
    .select()
    .from(calendarOccurrences)
    .where(and(eq(calendarOccurrences.seriesId, seriesId), eq(calendarOccurrences.userId, userId)));

  const existing: ExistingOccurrence[] = existingRows.map((o) => ({
    id: o.id,
    originalDate: o.originalDate,
    date: o.date,
    status: o.status,
    isException: o.isException,
  }));

  const newDates = generateOccurrenceDates(rule, horizonEnd(todayISO()));
  const plan = planRegeneration(existing, newDates, todayISO());

  const DELETE_CHUNK_SIZE = 50;
  for (let i = 0; i < plan.toRemove.length; i += DELETE_CHUNK_SIZE) {
    const ids = plan.toRemove.slice(i, i + DELETE_CHUNK_SIZE).map((o) => o.id);
    await db.delete(calendarOccurrences).where(inArray(calendarOccurrences.id, ids));
  }
  await insertOccurrencesChunked(
    db,
    plan.toCreateDates.map((date) => ({
      id: crypto.randomUUID(),
      seriesId,
      userId,
      date,
      originalDate: date,
      amountCents: defaultAmountCents,
    })),
  );
}
