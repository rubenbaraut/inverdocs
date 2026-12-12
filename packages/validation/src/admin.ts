import { z } from 'zod';

/** Administración del módulo de IA (DECISIONES.md bloque 7: "consumo IA/R2, feature flags..."): solo el propietario ve/cambia esto, nunca un usuario normal. */
export const updateAiSettingsSchema = z
  .object({
    enabled: z.boolean().optional(),
    extractionEnabled: z.boolean().optional(),
    assistantEnabled: z.boolean().optional(),
    monthlyBudgetCents: z.number().int().min(0).max(1_000_000_00).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, { message: 'nada que actualizar' });
export type UpdateAiSettingsInput = z.infer<typeof updateAiSettingsSchema>;
