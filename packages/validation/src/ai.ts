import { z } from 'zod';

export const confirmExtractionSchema = z.object({
  fields: z.object({
    type: z.enum(['income', 'expense', 'contribution', 'withdrawal']),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Fecha inválida (se espera YYYY-MM-DD)'),
    amountCents: z.number().int().min(1).max(1_000_000_000_00),
    category: z.string().trim().max(100).optional(),
    note: z.string().trim().max(500).optional(),
  }),
});
export type ConfirmExtractionInput = z.infer<typeof confirmExtractionSchema>;

export const assistantMessageSchema = z.object({
  message: z.string().trim().min(1).max(1000),
});
export type AssistantMessageInput = z.infer<typeof assistantMessageSchema>;
