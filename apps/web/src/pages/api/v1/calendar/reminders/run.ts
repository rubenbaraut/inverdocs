import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq, gte, isNull, lte } from 'drizzle-orm';
import { createDb, calendarPreferences, calendarOccurrences, calendarSeries, calendarReminderLog } from '@inverdocs/database';
import { isOccurrenceReminderDue, isWeeklySummaryDay, isMonthlySummaryDay, shouldRetryReminder, effectiveStatus, type OccurrenceStatus } from '@inverdocs/calendar';
import { createEmailProvider, renderCalendarReminderEmail, type CalendarReminderItem } from '@inverdocs/email';
import { requireSession, isSession, jsonResponse } from '../../../../../lib/api';
import { todayInTimezone } from '../../../../../lib/calendar';

export const prerender = false;

/**
 * Ejecuta los recordatorios pendientes DEL USUARIO DE LA SESIÓN. Sustituye,
 * por ahora, a un Cron Trigger real (que requeriría desplegar a Cloudflare
 * con autorización explícita — ver CLAUDE.md): la lógica de deduplicación y
 * reintentos es la misma que usaría un job nocturno sobre todos los usuarios,
 * solo cambia qué la dispara. Ver docs/known-issues.md.
 */
export const POST: APIRoute = async ({ request }) => {
  const sessionOrResponse = await requireSession(request);
  if (!isSession(sessionOrResponse)) return sessionOrResponse;
  const session = sessionOrResponse; // la estrecha a SessionData para los closures de más abajo

  const db = createDb(env.DB);
  const prefsRows = await db.select().from(calendarPreferences).where(eq(calendarPreferences.userId, session.userId)).limit(1);
  const prefs = prefsRows[0] ?? {
    timezone: 'Europe/Madrid',
    reminderDaysBefore: 3,
    emailRemindersEnabled: true,
    weeklySummaryEnabled: false,
    monthlySummaryEnabled: true,
  };

  const today = todayInTimezone(prefs.timezone);
  const url = new URL(request.url);
  const calendarUrl = `${url.origin}/ca/app/calendar`;
  const provider = createEmailProvider(env);

  const sent: string[] = [];
  const skipped: string[] = [];

  async function attemptSend(kind: 'occurrence' | 'weekly_summary' | 'monthly_summary', occurrenceId: string | null, scheduledFor: string, items: CalendarReminderItem[]) {
    if (items.length === 0) return;
    const existing = await db
      .select()
      .from(calendarReminderLog)
      .where(
        and(
          eq(calendarReminderLog.userId, session.userId),
          eq(calendarReminderLog.kind, kind),
          occurrenceId ? eq(calendarReminderLog.occurrenceId, occurrenceId) : isNull(calendarReminderLog.occurrenceId),
          eq(calendarReminderLog.scheduledFor, scheduledFor),
        ),
      )
      .limit(1);
    const prior = existing[0];
    if (prior && (prior.status === 'sent' || !shouldRetryReminder(prior.attempts))) {
      skipped.push(`${kind}:${scheduledFor}`);
      return;
    }

    const email = renderCalendarReminderEmail('ca', kind, items, calendarUrl);
    const result = await provider.send({ to: session.email, ...email });

    if (prior) {
      await db
        .update(calendarReminderLog)
        .set({ status: result.ok ? 'sent' : 'failed', attempts: prior.attempts + 1, sentAt: new Date() })
        .where(eq(calendarReminderLog.id, prior.id));
    } else {
      await db.insert(calendarReminderLog).values({
        id: crypto.randomUUID(),
        userId: session.userId,
        kind,
        occurrenceId,
        scheduledFor,
        status: result.ok ? 'sent' : 'failed',
        attempts: 1,
      });
    }
    if (result.ok) sent.push(`${kind}:${scheduledFor}`);
  }

  if (prefs.emailRemindersEnabled) {
    // 365 días cubre de sobra tanto el máximo global (calendarPreferencesSchema, 60)
    // como el de una plantilla de aviso por serie (updateReminderTemplateSchema, 365).
    const horizon = addDaysISO(today, 365);
    const candidates = await db
      .select({
        id: calendarOccurrences.id,
        date: calendarOccurrences.date,
        status: calendarOccurrences.status,
        title: calendarSeries.title,
        reminderLeadDays: calendarSeries.reminderLeadDays,
      })
      .from(calendarOccurrences)
      .innerJoin(calendarSeries, eq(calendarOccurrences.seriesId, calendarSeries.id))
      .where(and(eq(calendarOccurrences.userId, session.userId), gte(calendarOccurrences.date, today), lte(calendarOccurrences.date, horizon)));

    for (const occ of candidates) {
      const status = effectiveStatus(occ.status as OccurrenceStatus, occ.date, today);
      if (status === 'completado' || status === 'cancelado') continue;
      const leadDays = occ.reminderLeadDays ?? prefs.reminderDaysBefore;
      if (!isOccurrenceReminderDue(occ.date, today, leadDays)) continue;
      await attemptSend('occurrence', occ.id, occ.date, [{ title: occ.title, date: occ.date }]);
    }
  }

  if (prefs.weeklySummaryEnabled && isWeeklySummaryDay(today)) {
    const weekEnd = addDaysISO(today, 6);
    const items = await upcomingItems(db, session.userId, today, weekEnd);
    await attemptSend('weekly_summary', null, today, items);
  }

  if (prefs.monthlySummaryEnabled && isMonthlySummaryDay(today)) {
    const monthEnd = endOfMonthISO(today);
    const items = await upcomingItems(db, session.userId, today, monthEnd);
    await attemptSend('monthly_summary', null, today, items);
  }

  return jsonResponse({ ok: true, sent, skipped }, 200);
};

async function upcomingItems(db: ReturnType<typeof createDb>, userId: string, fromISO: string, toISO: string): Promise<CalendarReminderItem[]> {
  const rows = await db
    .select({ date: calendarOccurrences.date, status: calendarOccurrences.status, title: calendarSeries.title })
    .from(calendarOccurrences)
    .innerJoin(calendarSeries, eq(calendarOccurrences.seriesId, calendarSeries.id))
    .where(and(eq(calendarOccurrences.userId, userId), gte(calendarOccurrences.date, fromISO), lte(calendarOccurrences.date, toISO)));
  return rows.filter((r) => r.status !== 'completado' && r.status !== 'cancelado').map((r) => ({ title: r.title, date: r.date }));
}

function addDaysISO(iso: string, days: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function endOfMonthISO(iso: string): string {
  const [y, m] = iso.split('-').map(Number);
  const d = new Date(Date.UTC(y, m, 0)); // día 0 del mes siguiente = último día del mes actual
  return d.toISOString().slice(0, 10);
}
