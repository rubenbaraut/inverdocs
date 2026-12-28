import { z } from 'zod';
import { LOCALES } from '@inverdocs/i18n';

const PASSWORD_MAX = 256;

/** Idioma elegido en el desplegable de usuario (ver users.locale). */
export const updateLocaleSchema = z.object({
  locale: z.enum(LOCALES),
});
export type UpdateLocaleInput = z.infer<typeof updateLocaleSchema>;

/** La contraseña se reconfirma antes de desactivar o borrar la cuenta (acción irreversible o casi): mismo criterio que deshabilitar MFA. */
export const deactivateAccountSchema = z.object({
  password: z.string().min(1).max(PASSWORD_MAX),
});
export type DeactivateAccountInput = z.infer<typeof deactivateAccountSchema>;

export const deleteAccountSchema = z.object({
  password: z.string().min(1).max(PASSWORD_MAX),
});
export type DeleteAccountInput = z.infer<typeof deleteAccountSchema>;
