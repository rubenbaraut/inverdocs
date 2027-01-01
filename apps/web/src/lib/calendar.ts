import { and, eq, inArray, isNull } from 'drizzle-orm';
import {
  createDb,
  users,
  calendarOccurrences,
  calendarSeries,
  reminderTemplates,
  type CalendarFrequency,
  type CalendarSource,
  type ReminderTemplateScope,
  type RentalRenewalUnit,
} from '@inverdocs/database';
import {
  generateOccurrenceDates,
  planRegeneration,
  parseISODate,
  toISODate,
  addDays,
  addMonthsFromAnchor,
  addYearsFromAnchor,
  compareYMD,
  daysInMonth,
  type ExistingOccurrence,
  type RecurrenceRule,
} from '@inverdocs/calendar';
import { dictionaries, isLocale, DEFAULT_LOCALE } from '@inverdocs/i18n';

/**
 * Título de una entrada de calendario creada automáticamente (alquiler, IBI,
 * seguro, cuota...), en el idioma del usuario (ver users.locale) en vez de
 * siempre en castellano — ver dict.calendar.autoTitles de cada idioma.
 */
function autoTitle(locale: string, key: keyof (typeof dictionaries)[typeof DEFAULT_LOCALE]['calendar']['autoTitles'], name: string): string {
  const resolvedLocale = isLocale(locale) ? locale : DEFAULT_LOCALE;
  return dictionaries[resolvedLocale].calendar.autoTitles[key].replace('{name}', name);
}

/**
 * Idioma preferido del usuario (ver users.locale, elegido en el desplegable
 * de usuario), para localizar los títulos de las entradas de calendario
 * creadas automáticamente desde un endpoint de API (que no tiene, a
 * diferencia de una página Astro, el locale de la URL actual).
 */
export async function resolveUserLocale(db: Db, userId: string): Promise<string> {
  const rows = await db.select({ locale: users.locale }).from(users).where(eq(users.id, userId)).limit(1);
  return rows[0]?.locale ?? DEFAULT_LOCALE;
}

/** Mapea la unidad elegida por el usuario para "se renueva cada ___" a la frecuencia de la serie de calendario. */
const RENTAL_RENEWAL_UNIT_TO_FREQ: Record<RentalRenewalUnit, CalendarFrequency> = {
  days: 'daily',
  weeks: 'weekly',
  months: 'monthly',
  years: 'yearly',
};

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

/**
 * Igual que `nextRecurrenceOnOrAfter`, pero para cualquier frecuencia
 * (días/semanas/meses/años), no solo meses — necesaria desde que la
 * renovación del alquiler admite elegir la unidad (ver RENTAL_RENEWAL_UNITS).
 */
export function nextRecurrenceOnOrAfterByFreq(anchorDate: string, freq: CalendarFrequency, intervalCount: number, today: string): string {
  const anchor = parseISODate(anchorDate);
  const t = parseISODate(today);
  const at = (n: number) => {
    switch (freq) {
      case 'daily':
        return addDays(anchor, n * intervalCount);
      case 'weekly':
        return addDays(anchor, n * intervalCount * 7);
      case 'yearly':
        return addYearsFromAnchor(anchor.year, anchor.month, anchor.day, n * intervalCount);
      case 'monthly':
      default:
        return addMonthsFromAnchor(anchor.year, anchor.month, anchor.day, n * intervalCount);
    }
  };
  let n = 0;
  let candidate = at(0);
  while (compareYMD(candidate, t) < 0) {
    n += 1;
    candidate = at(n);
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
 * Valores por defecto pedidos por el propietario (2026-12-28): se crean para
 * cada usuario la primera vez que hacen falta (ensureDefaultReminderTemplates),
 * nunca al vuelo en el schema, para que cada usuario pueda editar o desactivar
 * los suyos sin afectar a los demás.
 */
const DEFAULT_REMINDER_TEMPLATES: {
  scope: ReminderTemplateScope;
  scopeValue: string;
  eventType: string;
  label: string;
  leadDays: number;
}[] = [
  { scope: 'asset_type', scopeValue: 'inmueble', eventType: 'rental_contract_end', label: 'Fin del contrato de alquiler', leadDays: 60 },
  { scope: 'asset_type', scopeValue: 'inmueble', eventType: 'rental_price_review', label: 'Revisar el precio del alquiler', leadDays: 60 },
  { scope: 'asset_type', scopeValue: 'inmueble', eventType: 'ibi_payment', label: 'Pago del IBI', leadDays: 7 },
  { scope: 'insurance_category', scopeValue: 'hogar', eventType: 'insurance_renewal', label: 'Renovación del seguro de hogar', leadDays: 45 },
  { scope: 'insurance_category', scopeValue: 'vida', eventType: 'insurance_renewal', label: 'Renovación del seguro de vida', leadDays: 45 },
  { scope: 'insurance_category', scopeValue: 'coche', eventType: 'insurance_renewal', label: 'Renovación del seguro de coche', leadDays: 45 },
  { scope: 'insurance_category', scopeValue: 'salud', eventType: 'insurance_renewal', label: 'Renovación del seguro de salud', leadDays: 45 },
  { scope: 'insurance_category', scopeValue: 'decesos', eventType: 'insurance_renewal', label: 'Renovación del seguro de decesos', leadDays: 45 },
  { scope: 'insurance_category', scopeValue: 'otro', eventType: 'insurance_renewal', label: 'Renovación del seguro', leadDays: 45 },
];

/** Crea las plantillas por defecto que aún le falten al usuario (idempotente, nunca sobrescribe las que ya editó). */
export async function ensureDefaultReminderTemplates(db: Db, userId: string): Promise<void> {
  const existing = await db.select({ scope: reminderTemplates.scope, scopeValue: reminderTemplates.scopeValue, eventType: reminderTemplates.eventType }).from(reminderTemplates).where(eq(reminderTemplates.userId, userId));
  const existingKeys = new Set(existing.map((r) => `${r.scope}:${r.scopeValue}:${r.eventType}`));
  const missing = DEFAULT_REMINDER_TEMPLATES.filter((t) => !existingKeys.has(`${t.scope}:${t.scopeValue}:${t.eventType}`));
  if (missing.length === 0) return;
  await db.insert(reminderTemplates).values(
    missing.map((t) => ({
      id: crypto.randomUUID(),
      userId,
      scope: t.scope,
      scopeValue: t.scopeValue,
      eventType: t.eventType,
      label: t.label,
      leadDays: t.leadDays,
    })),
  );
}

/** Busca la plantilla de aviso activa del usuario para este evento, si existe. */
async function findReminderLeadDays(db: Db, userId: string, scope: ReminderTemplateScope, scopeValue: string, eventType: string): Promise<number | null> {
  const rows = await db
    .select({ leadDays: reminderTemplates.leadDays, active: reminderTemplates.active })
    .from(reminderTemplates)
    .where(and(eq(reminderTemplates.userId, userId), eq(reminderTemplates.scope, scope), eq(reminderTemplates.scopeValue, scopeValue), eq(reminderTemplates.eventType, eventType)))
    .limit(1);
  const row = rows[0];
  if (!row || !row.active) return null;
  return row.leadDays;
}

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
    reminderLeadDays?: number | null;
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

/** Archiva (nunca borra) cualquier serie activa con esa templateKey, p.ej. al desactivar un alquiler o archivar una póliza. */
async function archiveSeriesByTemplateKey(db: Db, userId: string, templateKey: string): Promise<void> {
  await db
    .update(calendarSeries)
    .set({ archivedAt: new Date() })
    .where(and(eq(calendarSeries.userId, userId), eq(calendarSeries.templateKey, templateKey), isNull(calendarSeries.archivedAt)));
}

async function createSeriesIfMissing(
  db: Db,
  userId: string,
  series: Parameters<typeof createSeriesWithOccurrences>[2],
): Promise<void> {
  const existing = await db
    .select({ id: calendarSeries.id })
    .from(calendarSeries)
    .where(and(eq(calendarSeries.userId, userId), eq(calendarSeries.templateKey, series.templateKey!), isNull(calendarSeries.archivedAt)))
    .limit(1);
  if (existing.length > 0) return; // ya existe (idempotente): no se duplica ni se actualiza aquí, ver docs/known-issues.md
  await createSeriesWithOccurrences(db, userId, series);
}

/**
 * El usuario pidió ver el aviso (leadDays) como una entrada aparte y visible
 * en el propio Calendario, no solo como metadato para un email manual (ver
 * reminderLeadDays / /api/v1/calendar/reminders/run): crea una entrada
 * suelta (sin repetición) en la fecha exacta del aviso, con su propio
 * templateKey derivado del de la serie original para poder archivarla junto
 * a ella. Si la fecha del aviso ya ha pasado, no se crea (no aporta nada).
 */
async function createLeadReminderEntry(
  db: Db,
  userId: string,
  locale: string,
  opts: { parentTemplateKey: string; title: string; anchorDate: string; leadDays: number | null; assetId?: string; liabilityId?: string },
): Promise<void> {
  if (!opts.leadDays || opts.leadDays <= 0) return;
  const reminderDate = toISODate(addDays(parseISODate(opts.anchorDate), -opts.leadDays));
  if (compareYMD(parseISODate(reminderDate), parseISODate(todayISO())) < 0) return;
  await createSeriesIfMissing(db, userId, {
    title: autoTitle(locale, 'reminderPrefix', opts.title),
    category: 'preaviso',
    cashflowKind: 'none',
    assetId: opts.assetId,
    liabilityId: opts.liabilityId,
    amountCertain: false,
    dateCertain: true,
    startDate: reminderDate,
    freq: 'none',
    intervalCount: 1,
    endMode: 'count',
    endCount: 1,
    source: 'suggested',
    templateKey: `${opts.parentTemplateKey}_aviso`,
  });
}

async function archiveLeadReminderEntry(db: Db, userId: string, parentTemplateKey: string): Promise<void> {
  await archiveSeriesByTemplateKey(db, userId, `${parentTemplateKey}_aviso`);
}

/**
 * Al guardar un inmueble como alquilado (con los datos suficientes), crea
 * directamente las entradas de calendario del cobro mensual y de la
 * renovación del contrato — a diferencia de la hipoteca, el propietario pidió
 * que esto se cree solo, sin tener que confirmarlo aparte en Calendario. Si
 * se desactiva el alquiler, se archivan (nunca se borran).
 */
export async function syncRentalCalendarEntries(
  db: Db,
  userId: string,
  asset: {
    id: string;
    name: string;
    propertyIsRented: boolean;
    propertyRentAmountCents: number | null;
    propertyRentCollectionDay: number | null;
    propertyRentalContractDate: string | null;
    propertyRentalRenewalMonths: number | null;
    propertyRentalRenewalUnit: string | null;
  },
  locale: string,
): Promise<void> {
  await ensureDefaultReminderTemplates(db, userId);
  const rentKey = `alquiler_cobro_${asset.id}`;
  const renewalKey = `alquiler_contrato_${asset.id}`;
  const priceReviewKey = `alquiler_revision_precio_${asset.id}`;
  const today = todayISO();

  if (asset.propertyIsRented && asset.propertyRentAmountCents != null && asset.propertyRentCollectionDay != null) {
    await createSeriesIfMissing(db, userId, {
      title: autoTitle(locale, 'rentCollection', asset.name),
      category: 'alquiler',
      cashflowKind: 'income',
      assetId: asset.id,
      amountCents: asset.propertyRentAmountCents,
      amountCertain: true,
      dateCertain: true,
      startDate: nextMonthlyDayOnOrAfter(today, asset.propertyRentCollectionDay),
      freq: 'monthly',
      intervalCount: 1,
      endMode: 'never',
      source: 'suggested',
      templateKey: rentKey,
    });
  } else {
    await archiveSeriesByTemplateKey(db, userId, rentKey);
  }

  if (asset.propertyIsRented && asset.propertyRentalContractDate && asset.propertyRentalRenewalMonths) {
    // La unidad elegida por el usuario (días/semanas/meses/años) se mapea
    // directamente a la frecuencia de la serie; sin unidad (datos previos a
    // este campo) se asume 'months', como siempre se había guardado.
    const renewalUnit = (asset.propertyRentalRenewalUnit ?? 'months') as RentalRenewalUnit;
    const renewalFreq: CalendarFrequency = RENTAL_RENEWAL_UNIT_TO_FREQ[renewalUnit];
    const renewalInterval = asset.propertyRentalRenewalMonths;
    const renewalStart = nextRecurrenceOnOrAfterByFreq(asset.propertyRentalContractDate, renewalFreq, renewalInterval, today);
    const contractLeadDays = await findReminderLeadDays(db, userId, 'asset_type', 'inmueble', 'rental_contract_end');
    await createSeriesIfMissing(db, userId, {
      title: autoTitle(locale, 'contractRenewal', asset.name),
      category: 'contrato',
      cashflowKind: 'none',
      assetId: asset.id,
      amountCertain: false,
      dateCertain: true,
      startDate: renewalStart,
      freq: renewalFreq,
      intervalCount: renewalInterval,
      endMode: 'never',
      source: 'suggested',
      templateKey: renewalKey,
      reminderLeadDays: contractLeadDays,
    });
    await createLeadReminderEntry(db, userId, locale, {
      parentTemplateKey: renewalKey,
      title: autoTitle(locale, 'contractRenewal', asset.name),
      anchorDate: renewalStart,
      leadDays: contractLeadDays,
      assetId: asset.id,
    });

    // La revisión del precio es siempre anual (subida de la renta al cumplirse
    // cada año de contrato), independiente de cada cuántos años toque renovar
    // el contrato en sí: primera ocurrencia al cumplirse 1 año de la firma, y
    // luego cada año sin fin (no se detiene en la fecha de renovación).
    const priceReviewStart = nextRecurrenceOnOrAfter(asset.propertyRentalContractDate, 12, today);
    const priceReviewLeadDays = await findReminderLeadDays(db, userId, 'asset_type', 'inmueble', 'rental_price_review');
    await createSeriesIfMissing(db, userId, {
      title: autoTitle(locale, 'priceReview', asset.name),
      category: 'preaviso',
      cashflowKind: 'none',
      assetId: asset.id,
      amountCertain: false,
      dateCertain: true,
      startDate: priceReviewStart,
      freq: 'yearly',
      intervalCount: 1,
      endMode: 'never',
      source: 'suggested',
      templateKey: priceReviewKey,
      reminderLeadDays: priceReviewLeadDays,
    });
    await createLeadReminderEntry(db, userId, locale, {
      parentTemplateKey: priceReviewKey,
      title: autoTitle(locale, 'priceReview', asset.name),
      anchorDate: priceReviewStart,
      leadDays: priceReviewLeadDays,
      assetId: asset.id,
    });
  } else {
    await archiveSeriesByTemplateKey(db, userId, renewalKey);
    await archiveSeriesByTemplateKey(db, userId, priceReviewKey);
    await archiveLeadReminderEntry(db, userId, renewalKey);
    await archiveLeadReminderEntry(db, userId, priceReviewKey);
  }
}

/**
 * El IBI se cobra cada año en el mismo día y mes, nunca en un año concreto
 * (no tendría sentido pedirle al propietario que elija un año): los campos
 * propertyIbiPaymentDate/2 se guardan como 'MM-DD'. Para reutilizar
 * nextRecurrenceOnOrAfter (que espera una fecha completa) se construye un
 * ancla con el año de hoy; el propio bucle de nextRecurrenceOnOrAfter avanza
 * al año que corresponda si ese día ya pasó este año.
 */
function monthDayToAnchorDate(monthDay: string, today: string): string {
  return `${today.slice(0, 4)}-${monthDay}`;
}

/**
 * Al guardar la(s) fecha(s) de pago del IBI de un inmueble, crea directamente
 * la(s) serie(s) anual(es) correspondiente(s) (independiente de si está
 * alquilado). El IBI a veces se puede fraccionar en dos recibos (p. ej.
 * ayuntamientos que permiten pagarlo en dos plazos): si hay segunda fecha, se
 * crean dos series distintas, cada una con su propio aviso; si se borra una
 * fecha, se archiva solo esa serie (nunca se borran).
 */
export async function syncPropertyIbiCalendarEntries(
  db: Db,
  userId: string,
  asset: { id: string; name: string; propertyIbiPaymentDate: string | null; propertyIbiPaymentDate2: string | null },
  locale: string,
): Promise<void> {
  await ensureDefaultReminderTemplates(db, userId);
  const ibiKey1 = `ibi_pago_${asset.id}`;
  const ibiKey2 = `ibi_pago_2_${asset.id}`;
  const hasSecondInstallment = Boolean(asset.propertyIbiPaymentDate2);
  const leadDays = await findReminderLeadDays(db, userId, 'asset_type', 'inmueble', 'ibi_payment');
  const baseTitle = autoTitle(locale, 'ibiPayment', asset.name);

  if (asset.propertyIbiPaymentDate) {
    const startDate1 = nextRecurrenceOnOrAfter(monthDayToAnchorDate(asset.propertyIbiPaymentDate, todayISO()), 12, todayISO());
    const title1 = hasSecondInstallment ? `${baseTitle} (1/2)` : baseTitle;
    await createSeriesIfMissing(db, userId, {
      title: title1,
      category: 'ibi',
      cashflowKind: 'expense',
      assetId: asset.id,
      amountCertain: false,
      dateCertain: true,
      startDate: startDate1,
      freq: 'monthly',
      intervalCount: 12,
      endMode: 'never',
      source: 'suggested',
      templateKey: ibiKey1,
      reminderLeadDays: leadDays,
    });
    await createLeadReminderEntry(db, userId, locale, { parentTemplateKey: ibiKey1, title: title1, anchorDate: startDate1, leadDays, assetId: asset.id });
  } else {
    await archiveSeriesByTemplateKey(db, userId, ibiKey1);
    await archiveLeadReminderEntry(db, userId, ibiKey1);
  }

  if (asset.propertyIbiPaymentDate2) {
    const startDate2 = nextRecurrenceOnOrAfter(monthDayToAnchorDate(asset.propertyIbiPaymentDate2, todayISO()), 12, todayISO());
    const title2 = `${baseTitle} (2/2)`;
    await createSeriesIfMissing(db, userId, {
      title: title2,
      category: 'ibi',
      cashflowKind: 'expense',
      assetId: asset.id,
      amountCertain: false,
      dateCertain: true,
      startDate: startDate2,
      freq: 'monthly',
      intervalCount: 12,
      endMode: 'never',
      source: 'suggested',
      templateKey: ibiKey2,
      reminderLeadDays: leadDays,
    });
    await createLeadReminderEntry(db, userId, locale, { parentTemplateKey: ibiKey2, title: title2, anchorDate: startDate2, leadDays, assetId: asset.id });
  } else {
    await archiveSeriesByTemplateKey(db, userId, ibiKey2);
    await archiveLeadReminderEntry(db, userId, ibiKey2);
  }
}

/**
 * Al crear una póliza de seguro, crea directamente las entradas de
 * calendario del pago de la prima y del vencimiento/renovación — igual que
 * el alquiler, sin sugerencia aparte que haya que confirmar.
 */
export async function createInsuranceCalendarEntries(
  db: Db,
  userId: string,
  policy: {
    id: string;
    name: string;
    category: string | null;
    assetId: string | null;
    liabilityId: string | null;
    premiumCents: number;
    paymentFrequency: string;
    renewalDate: string;
    autoRenews: boolean;
  },
  locale: string,
): Promise<void> {
  await ensureDefaultReminderTemplates(db, userId);
  const renewalLeadDays = await findReminderLeadDays(db, userId, 'insurance_category', policy.category ?? 'otro', 'insurance_renewal');

  await createSeriesIfMissing(db, userId, {
    title: autoTitle(locale, 'insurancePremium', policy.name),
    category: 'seguro',
    cashflowKind: 'expense',
    assetId: policy.assetId ?? undefined,
    liabilityId: policy.liabilityId ?? undefined,
    amountCents: policy.premiumCents,
    amountCertain: true,
    dateCertain: true,
    startDate: policy.renewalDate,
    freq: policy.paymentFrequency === 'monthly' ? 'monthly' : 'yearly',
    intervalCount: 1,
    endMode: policy.autoRenews ? 'never' : 'count',
    endCount: policy.autoRenews ? undefined : 1,
    source: 'suggested',
    templateKey: `seguro_prima_${policy.id}`,
  });

  const renewalKey = `seguro_vencimiento_${policy.id}`;
  const renewalTitle = autoTitle(locale, 'insuranceRenewal', policy.name);
  await createSeriesIfMissing(db, userId, {
    title: renewalTitle,
    category: 'vencimiento',
    cashflowKind: 'none',
    assetId: policy.assetId ?? undefined,
    liabilityId: policy.liabilityId ?? undefined,
    amountCertain: false,
    dateCertain: true,
    startDate: policy.renewalDate,
    freq: policy.autoRenews ? 'yearly' : 'none',
    intervalCount: 1,
    endMode: 'never',
    source: 'suggested',
    templateKey: renewalKey,
    reminderLeadDays: renewalLeadDays,
  });
  await createLeadReminderEntry(db, userId, locale, {
    parentTemplateKey: renewalKey,
    title: renewalTitle,
    anchorDate: policy.renewalDate,
    leadDays: renewalLeadDays,
    assetId: policy.assetId ?? undefined,
    liabilityId: policy.liabilityId ?? undefined,
  });
}

/** Al archivar una póliza, archiva también sus entradas de calendario asociadas (nunca se borran). */
export async function archiveInsuranceCalendarEntries(db: Db, userId: string, policyId: string): Promise<void> {
  await archiveSeriesByTemplateKey(db, userId, `seguro_prima_${policyId}`);
  await archiveSeriesByTemplateKey(db, userId, `seguro_vencimiento_${policyId}`);
  await archiveLeadReminderEntry(db, userId, `seguro_vencimiento_${policyId}`);
}

// Días de aviso fijos para la revisión de un pasivo (p.ej. revisión anual del
// tipo de interés): el propietario pidió "un mes i mig abans", sin que sea
// configurable por el usuario (a diferencia del aviso de seguros, que sí usa
// una plantilla de recordatorio propia).
const LIABILITY_REVIEW_LEAD_DAYS = 45;

/**
 * Fecha de revisión de un pasivo (p.ej. revisión del tipo de interés de una
 * hipoteca variable): crea un evento en esa fecha y, si aún no ha pasado, un
 * aviso visible 45 días antes. Se repite cada año porque este tipo de
 * revisión suele ser periódica.
 */
export async function syncLiabilityReviewCalendarEntries(
  db: Db,
  userId: string,
  liability: { id: string; name: string; reviewDate: string | null },
  locale: string,
): Promise<void> {
  const reviewKey = `pasivo_revision_${liability.id}`;
  if (!liability.reviewDate) {
    await archiveSeriesByTemplateKey(db, userId, reviewKey);
    await archiveLeadReminderEntry(db, userId, reviewKey);
    return;
  }
  const reviewTitle = autoTitle(locale, 'liabilityReview', liability.name);
  await createSeriesIfMissing(db, userId, {
    title: reviewTitle,
    category: 'revision_tipo',
    cashflowKind: 'none',
    liabilityId: liability.id,
    amountCertain: false,
    dateCertain: true,
    startDate: liability.reviewDate,
    freq: 'yearly',
    intervalCount: 1,
    endMode: 'never',
    source: 'suggested',
    templateKey: reviewKey,
  });
  await createLeadReminderEntry(db, userId, locale, {
    parentTemplateKey: reviewKey,
    title: reviewTitle,
    anchorDate: liability.reviewDate,
    leadDays: LIABILITY_REVIEW_LEAD_DAYS,
    liabilityId: liability.id,
  });
}
