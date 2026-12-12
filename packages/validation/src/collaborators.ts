import { z } from 'zod';
import { COLLABORATOR_CATEGORIES, COLLABORATOR_AGREEMENT_TYPES, ASSET_TYPES, LIABILITY_TYPES } from '@inverdocs/database';
import { ALLOWED_SHARE_FIELDS } from '@inverdocs/collaborators';

const CENTS = z.number().int().min(0).max(1_000_000_000_00);
const DATE = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Fecha inválida (se espera YYYY-MM-DD)');

export const createCollaboratorSchema = z.object({
  name: z.string().trim().min(1).max(200),
  category: z.enum(COLLABORATOR_CATEGORIES),
  countryCoverage: z.array(z.string().trim().length(2)).min(1).default(['ES']),
  regionCoverage: z.array(z.string().trim().min(1).max(100)).optional(),
  notes: z.string().trim().max(2000).optional(),
});
export type CreateCollaboratorInput = z.infer<typeof createCollaboratorSchema>;

export const updateCollaboratorSchema = z
  .object({
    name: z.string().trim().min(1).max(200).optional(),
    active: z.boolean().optional(),
    notes: z.string().trim().max(2000).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, { message: 'nada que actualizar' });
export type UpdateCollaboratorInput = z.infer<typeof updateCollaboratorSchema>;

export const createCollaboratorAgreementSchema = z
  .object({
    type: z.enum(COLLABORATOR_AGREEMENT_TYPES),
    amountCents: CENTS.optional(),
    percentagePermille: z.number().int().min(0).max(1000).optional(),
    validFrom: DATE,
    validUntil: DATE.optional(),
    conditions: z.string().trim().max(2000).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.type === 'percentage' && data.percentagePermille == null) {
      ctx.addIssue({ code: 'custom', message: 'percentage requiere percentagePermille', path: ['percentagePermille'] });
    }
    if (['fixed', 'per_lead', 'per_contract'].includes(data.type) && data.amountCents == null) {
      ctx.addIssue({ code: 'custom', message: `${data.type} requiere amountCents`, path: ['amountCents'] });
    }
  });
export type CreateCollaboratorAgreementInput = z.infer<typeof createCollaboratorAgreementSchema>;

export const createCollaboratorRuleSchema = z.object({
  assetType: z.enum(ASSET_TYPES).optional(),
  liabilityType: z.enum(LIABILITY_TYPES).optional(),
  hidden: z.boolean().default(false),
  displayOrder: z.number().int().min(0).max(10_000).default(0),
});
export type CreateCollaboratorRuleInput = z.infer<typeof createCollaboratorRuleSchema>;

export const createCollaboratorRequestSchema = z
  .object({
    collaboratorId: z.string().trim().min(1).max(100),
    assetId: z.string().trim().min(1).max(100).optional(),
    liabilityId: z.string().trim().min(1).max(100).optional(),
    sharedFields: z.array(z.enum(ALLOWED_SHARE_FIELDS)).min(1).max(ALLOWED_SHARE_FIELDS.length),
    purpose: z.string().trim().min(1).max(500),
  })
  // "selección explícita de datos concretos" (DECISIONES.md): sin un activo/pasivo no hay nada concreto que compartir.
  .refine((data) => Boolean(data.assetId || data.liabilityId), { message: 'se requiere assetId o liabilityId', path: ['assetId'] });
export type CreateCollaboratorRequestInput = z.infer<typeof createCollaboratorRequestSchema>;

export const updateCollaboratorRequestStatusSchema = z.object({
  status: z.enum(['contactado', 'oferta', 'contratado', 'rechazado']),
  commissionCents: CENTS.optional(),
});
export type UpdateCollaboratorRequestStatusInput = z.infer<typeof updateCollaboratorRequestStatusSchema>;
