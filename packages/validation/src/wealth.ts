import { z } from 'zod';
import { ASSET_TYPES, LIABILITY_TYPES, MOVEMENT_TYPES } from '@inverdocs/database';

const DATE = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Fecha inválida (se espera YYYY-MM-DD)');
const OWNERSHIP_PERMILLE = z.number().int().min(0).max(1000);
const CENTS = z.number().int().min(0).max(1_000_000_000_00); // tope defensivo: 1.000M€

export const createAssetSchema = z.object({
  name: z.string().trim().min(1).max(200),
  type: z.enum(ASSET_TYPES),
  ownershipPermille: OWNERSHIP_PERMILLE.default(1000),
  notes: z.string().trim().max(2000).optional(),
  initialValueCents: CENTS,
  asOfDate: DATE,
});
export type CreateAssetInput = z.infer<typeof createAssetSchema>;

export const updateAssetSchema = z.object({
  name: z.string().trim().min(1).max(200).optional(),
  ownershipPermille: OWNERSHIP_PERMILLE.optional(),
  notes: z.string().trim().max(2000).optional(),
});
export type UpdateAssetInput = z.infer<typeof updateAssetSchema>;

export const createAssetValuationSchema = z.object({
  valueCents: CENTS,
  asOfDate: DATE,
  note: z.string().trim().max(500).optional(),
});
export type CreateAssetValuationInput = z.infer<typeof createAssetValuationSchema>;

export const createLiabilitySchema = z.object({
  name: z.string().trim().min(1).max(200),
  type: z.enum(LIABILITY_TYPES),
  ownershipPermille: OWNERSHIP_PERMILLE.default(1000),
  linkedAssetId: z.string().trim().min(1).max(100).optional(),
  notes: z.string().trim().max(2000).optional(),
  initialValueCents: CENTS,
  asOfDate: DATE,
});
export type CreateLiabilityInput = z.infer<typeof createLiabilitySchema>;

export const updateLiabilitySchema = z.object({
  name: z.string().trim().min(1).max(200).optional(),
  ownershipPermille: OWNERSHIP_PERMILLE.optional(),
  notes: z.string().trim().max(2000).optional(),
});
export type UpdateLiabilityInput = z.infer<typeof updateLiabilitySchema>;

export const createLiabilityValuationSchema = z.object({
  valueCents: CENTS,
  asOfDate: DATE,
  note: z.string().trim().max(500).optional(),
});
export type CreateLiabilityValuationInput = z.infer<typeof createLiabilityValuationSchema>;

export const createMovementSchema = z
  .object({
    type: z.enum(MOVEMENT_TYPES),
    date: DATE,
    amountCents: CENTS,
    assetId: z.string().trim().min(1).max(100).optional(),
    liabilityId: z.string().trim().min(1).max(100).optional(),
    transferToAssetId: z.string().trim().min(1).max(100).optional(),
    principalCents: CENTS.optional(),
    interestCents: CENTS.optional(),
    category: z.string().trim().max(100).optional(),
    note: z.string().trim().max(500).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.type === 'transfer' && (!data.assetId || !data.transferToAssetId)) {
      ctx.addIssue({ code: 'custom', message: 'transfer requiere assetId (origen) y transferToAssetId (destino)', path: ['transferToAssetId'] });
    }
    if (data.type === 'mortgage_payment') {
      if (data.principalCents == null || data.interestCents == null) {
        ctx.addIssue({ code: 'custom', message: 'mortgage_payment requiere principalCents e interestCents', path: ['principalCents'] });
      } else if (data.principalCents + data.interestCents !== data.amountCents) {
        ctx.addIssue({ code: 'custom', message: 'principalCents + interestCents debe igualar amountCents', path: ['amountCents'] });
      }
    }
  });
export type CreateMovementInput = z.infer<typeof createMovementSchema>;

export const dashboardPreferencesSchema = z.object({
  privacyMode: z.boolean(),
});
export type DashboardPreferencesInput = z.infer<typeof dashboardPreferencesSchema>;
