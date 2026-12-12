import { z } from 'zod';

const PASSWORD_MAX = 256;

/** La contraseña se reconfirma antes de desactivar o borrar la cuenta (acción irreversible o casi): mismo criterio que deshabilitar MFA. */
export const deactivateAccountSchema = z.object({
  password: z.string().min(1).max(PASSWORD_MAX),
});
export type DeactivateAccountInput = z.infer<typeof deactivateAccountSchema>;

export const deleteAccountSchema = z.object({
  password: z.string().min(1).max(PASSWORD_MAX),
});
export type DeleteAccountInput = z.infer<typeof deleteAccountSchema>;
