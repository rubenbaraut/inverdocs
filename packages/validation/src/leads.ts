import { z } from 'zod';
import { LOCALES } from '@inverdocs/i18n';

// Límites de cuerpo (TECHNICAL_SPEC.md): email 254, nombre/empresa 150, texto 1000.
const EMAIL_MAX = 254;
const SHORT_TEXT_MAX = 150;

export const SECTOR_IDS = ['realEstate', 'mortgage', 'property', 'accounting', 'landlord'] as const;
export const PLAN_IDS = ['starter', 'professional', 'business'] as const;
export const MONTHLY_CASES = ['1-10', '11-30', '31-100', '>100'] as const;
export const CURRENT_WORKFLOWS = ['whatsapp', 'email', 'cloud', 'crm', 'mixed', 'other'] as const;

/**
 * Normalización de email: solo recorte de espacios y minúsculas. No se
 * eliminan alias (+tag) ni puntos de Gmail — TECHNICAL_SPEC.md pide
 * "normalización documentada sin eliminar alias arbitrariamente".
 */
export function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

export const createLeadSchema = z.object({
  email: z
    .string()
    .trim()
    .min(3)
    .max(EMAIL_MAX)
    .email()
    .transform(normalizeEmail),
  sector: z.enum(SECTOR_IDS),
  locale: z.enum(LOCALES),
  interestedPlan: z.enum(PLAN_IDS).optional(),
  privacyAccepted: z.literal(true),
  turnstileToken: z.string().min(1).max(4000),
  attribution: z
    .object({
      utmSource: z.string().trim().max(SHORT_TEXT_MAX).optional(),
      utmMedium: z.string().trim().max(SHORT_TEXT_MAX).optional(),
      utmCampaign: z.string().trim().max(SHORT_TEXT_MAX).optional(),
      utmContent: z.string().trim().max(SHORT_TEXT_MAX).optional(),
      utmTerm: z.string().trim().max(SHORT_TEXT_MAX).optional(),
      landing: z.string().trim().max(1000).optional(),
      gclid: z.string().trim().max(SHORT_TEXT_MAX).optional(),
    })
    .partial()
    .optional(),
});

export type CreateLeadInput = z.infer<typeof createLeadSchema>;

export const updateLeadProfileSchema = z.object({
  name: z.string().trim().max(SHORT_TEXT_MAX).optional(),
  company: z.string().trim().max(SHORT_TEXT_MAX).optional(),
  monthlyCases: z.enum(MONTHLY_CASES).optional(),
  currentWorkflow: z.enum(CURRENT_WORKFLOWS).optional(),
  companySize: z.string().trim().max(SHORT_TEXT_MAX).optional(),
  willingToPay: z.boolean().optional(),
  interviewInterest: z.boolean().optional(),
});

export type UpdateLeadProfileInput = z.infer<typeof updateLeadProfileSchema>;

export const verifyEmailSchema = z.object({
  token: z.string().trim().min(10).max(512),
});

export const resendVerificationSchema = z.object({
  email: z.string().trim().min(3).max(EMAIL_MAX).email().transform(normalizeEmail),
});
