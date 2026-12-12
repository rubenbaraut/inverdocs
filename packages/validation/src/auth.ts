import { z } from 'zod';
import { LOCALES } from '@inverdocs/i18n';
import { normalizeEmail } from './leads';

const EMAIL_MAX = 254;
// NIST 800-63B: límite de longitud máxima generoso, sin reglas de
// composición forzada (mayúsculas/símbolos). Mínimo 10 caracteres en vez
// del habitual 8, dado que el patrimonio personal del usuario es el dato
// que protege.
const PASSWORD_MIN = 10;
const PASSWORD_MAX = 256;

export const registerSchema = z.object({
  email: z.string().trim().min(3).max(EMAIL_MAX).email().transform(normalizeEmail),
  password: z.string().min(PASSWORD_MIN).max(PASSWORD_MAX),
  locale: z.enum(LOCALES),
  turnstileToken: z.string().min(1).max(4000),
  // Fase 8 (colaboradores): código de atribución opcional de un enlace de captación. Nunca obligatorio.
  referralCode: z.string().trim().min(1).max(100).optional(),
});
export type RegisterInput = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: z.string().trim().min(3).max(EMAIL_MAX).email().transform(normalizeEmail),
  password: z.string().min(1).max(PASSWORD_MAX),
  mfaCode: z.string().trim().max(10).optional(),
});
export type LoginInput = z.infer<typeof loginSchema>;

export const forgotPasswordSchema = z.object({
  email: z.string().trim().min(3).max(EMAIL_MAX).email().transform(normalizeEmail),
  locale: z.enum(LOCALES),
});
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z.object({
  token: z.string().trim().min(10).max(512),
  password: z.string().min(PASSWORD_MIN).max(PASSWORD_MAX),
});
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;

export const verifyUserEmailSchema = z.object({
  token: z.string().trim().min(10).max(512),
});
export type VerifyUserEmailInput = z.infer<typeof verifyUserEmailSchema>;

export const resendUserVerificationSchema = z.object({
  email: z.string().trim().min(3).max(EMAIL_MAX).email().transform(normalizeEmail),
  locale: z.enum(LOCALES),
});
export type ResendUserVerificationInput = z.infer<typeof resendUserVerificationSchema>;

export const mfaVerifySchema = z.object({
  code: z
    .string()
    .trim()
    .regex(/^\d{6}$/),
});
export type MfaVerifyInput = z.infer<typeof mfaVerifySchema>;

export const mfaEnableSchema = z.object({
  secret: z.string().trim().min(16).max(64),
  code: z
    .string()
    .trim()
    .regex(/^\d{6}$/),
});
export type MfaEnableInput = z.infer<typeof mfaEnableSchema>;

export const mfaDisableSchema = z.object({
  password: z.string().min(1).max(PASSWORD_MAX),
});
export type MfaDisableInput = z.infer<typeof mfaDisableSchema>;
