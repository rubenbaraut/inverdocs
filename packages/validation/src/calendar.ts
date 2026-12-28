import { z } from 'zod';
import { CALENDAR_CATEGORIES, CALENDAR_CASHFLOW_KINDS, CALENDAR_OCCURRENCE_STATUSES } from '@inverdocs/database';

const DATE = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Fecha inválida (se espera YYYY-MM-DD)');
const CENTS = z.number().int().min(0).max(1_000_000_000_00);

export const createCalendarSeriesSchema = z
  .object({
    title: z.string().trim().min(1).max(200),
    category: z.enum(CALENDAR_CATEGORIES),
    cashflowKind: z.enum(CALENDAR_CASHFLOW_KINDS).default('expense'),
    assetId: z.string().trim().min(1).max(100).optional(),
    liabilityId: z.string().trim().min(1).max(100).optional(),
    amountCents: CENTS.optional(),
    amountCertain: z.boolean().default(true),
    dateCertain: z.boolean().default(true),
    startDate: DATE,
    freq: z.enum(['none', 'daily', 'weekly', 'monthly', 'yearly']).default('none'),
    intervalCount: z.number().int().min(1).max(365).default(1),
    endMode: z.enum(['never', 'count', 'until']).default('never'),
    endCount: z.number().int().min(1).max(1000).optional(),
    endUntil: DATE.optional(),
    notes: z.string().trim().max(2000).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.endMode === 'count' && data.endCount == null) {
      ctx.addIssue({ code: 'custom', message: 'endMode "count" requiere endCount', path: ['endCount'] });
    }
    if (data.endMode === 'until' && data.endUntil == null) {
      ctx.addIssue({ code: 'custom', message: 'endMode "until" requiere endUntil', path: ['endUntil'] });
    }
    if (data.freq === 'none' && data.endMode !== 'never') {
      ctx.addIssue({ code: 'custom', message: 'un evento no recurrente (freq "none") no admite endMode distinto de "never"', path: ['endMode'] });
    }
  });
export type CreateCalendarSeriesInput = z.infer<typeof createCalendarSeriesSchema>;

export const updateCalendarSeriesSchema = z
  .object({
    title: z.string().trim().min(1).max(200).optional(),
    amountCents: CENTS.nullable().optional(),
    amountCertain: z.boolean().optional(),
    dateCertain: z.boolean().optional(),
    startDate: DATE.optional(),
    freq: z.enum(['none', 'daily', 'weekly', 'monthly', 'yearly']).optional(),
    intervalCount: z.number().int().min(1).max(365).optional(),
    endMode: z.enum(['never', 'count', 'until']).optional(),
    endCount: z.number().int().min(1).max(1000).nullable().optional(),
    endUntil: DATE.nullable().optional(),
    notes: z.string().trim().max(2000).nullable().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, { message: 'nada que actualizar' });
export type UpdateCalendarSeriesInput = z.infer<typeof updateCalendarSeriesSchema>;

export const updateCalendarOccurrenceSchema = z
  .object({
    date: DATE.optional(),
    amountCents: CENTS.nullable().optional(),
    status: z.enum(CALENDAR_OCCURRENCE_STATUSES).optional(),
    note: z.string().trim().max(1000).nullable().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, { message: 'nada que actualizar' });
export type UpdateCalendarOccurrenceInput = z.infer<typeof updateCalendarOccurrenceSchema>;

/** Convertir una ocurrencia en movimiento real (confirmación explícita, fases/04-calendario.md). */
export const confirmCalendarOccurrenceSchema = z
  .object({
    // Conciliar con un movimiento YA existente en vez de crear uno nuevo (evita duplicarlo).
    reconcileMovementId: z.string().trim().min(1).max(100).optional(),
    // Si no se concilia, estos datos crean el movimiento nuevo (por defecto se usan los de la ocurrencia).
    amountCents: CENTS.optional(),
    date: DATE.optional(),
    principalCents: CENTS.optional(),
    interestCents: CENTS.optional(),
  })
  .superRefine((data, ctx) => {
    if (data.reconcileMovementId && (data.amountCents != null || data.date != null)) {
      ctx.addIssue({ code: 'custom', message: 'al conciliar con un movimiento existente no se admiten amountCents/date', path: ['reconcileMovementId'] });
    }
  });
export type ConfirmCalendarOccurrenceInput = z.infer<typeof confirmCalendarOccurrenceSchema>;

/**
 * Aceptar una sugerencia automática editable (alquiler, renovación de
 * contrato, prima/vencimiento de seguro...): el usuario siempre confirma o
 * descarta explícitamente, nunca se crea solo. `templateKey` identifica la
 * sugerencia concreta para que no pueda duplicarse tras aceptarla una vez.
 */
export const acceptCalendarSuggestionSchema = z.object({
  templateKey: z.string().trim().min(1).max(200),
  title: z.string().trim().min(1).max(200),
  category: z.enum(CALENDAR_CATEGORIES),
  cashflowKind: z.enum(CALENDAR_CASHFLOW_KINDS).default('expense'),
  assetId: z.string().trim().min(1).max(100).optional(),
  liabilityId: z.string().trim().min(1).max(100).optional(),
  amountCents: CENTS.optional(),
  amountCertain: z.boolean().default(true),
  dateCertain: z.boolean().default(true),
  startDate: DATE,
  freq: z.enum(['none', 'daily', 'weekly', 'monthly', 'yearly']).default('none'),
  intervalCount: z.number().int().min(1).max(365).default(1),
  endMode: z.enum(['never', 'count', 'until']).default('never'),
});
export type AcceptCalendarSuggestionInput = z.infer<typeof acceptCalendarSuggestionSchema>;

/** Ajuste del usuario a una plantilla de aviso (ver reminderTemplates): solo days/active, el resto es fijo por evento. */
export const updateReminderTemplateSchema = z
  .object({
    leadDays: z.number().int().min(0).max(365).optional(),
    active: z.boolean().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, { message: 'nada que actualizar' });
export type UpdateReminderTemplateInput = z.infer<typeof updateReminderTemplateSchema>;

export const calendarPreferencesSchema = z.object({
  timezone: z.string().trim().min(1).max(100).optional(),
  reminderDaysBefore: z.number().int().min(0).max(60).optional(),
  emailRemindersEnabled: z.boolean().optional(),
  weeklySummaryEnabled: z.boolean().optional(),
  monthlySummaryEnabled: z.boolean().optional(),
});
export type CalendarPreferencesInput = z.infer<typeof calendarPreferencesSchema>;
