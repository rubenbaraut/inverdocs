import { z } from 'zod';
import { GOAL_TYPES, GOAL_METRICS, GOAL_DIRECTIONS } from '@inverdocs/database';

const DATE = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Fecha inválida (se espera YYYY-MM-DD)');
const CENTS = z.number().int().min(0).max(1_000_000_000_00);

export const createGoalSchema = z.object({
  title: z.string().trim().min(1).max(200),
  type: z.enum(GOAL_TYPES),
  metric: z.enum(GOAL_METRICS),
  direction: z.enum(GOAL_DIRECTIONS),
  targetCents: CENTS,
  targetDate: DATE.optional(),
  // Requerido únicamente cuando metric = 'manual' (validado en el endpoint,
  // que es quien conoce el valor real de partida para net_worth/total_debt).
  manualCurrentCents: CENTS.optional(),
  monthlyContributionCents: CENTS.optional(),
  monthlyGrowthPermille: z.number().int().min(-500).max(500).optional(),
  notes: z.string().trim().max(2000).optional(),
});
export type CreateGoalInput = z.infer<typeof createGoalSchema>;

export const updateGoalSchema = z
  .object({
    title: z.string().trim().min(1).max(200).optional(),
    targetCents: CENTS.optional(),
    targetDate: DATE.nullable().optional(),
    manualCurrentCents: CENTS.optional(),
    monthlyContributionCents: CENTS.nullable().optional(),
    monthlyGrowthPermille: z.number().int().min(-500).max(500).nullable().optional(),
    notes: z.string().trim().max(2000).nullable().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, { message: 'nada que actualizar' });
export type UpdateGoalInput = z.infer<typeof updateGoalSchema>;
