import { z } from 'zod';
import { FEATURE_FLAG_SCOPES } from '@inverdocs/database';

export const setFeatureFlagSchema = z
  .object({
    key: z.string().trim().min(1).max(100),
    scope: z.enum(FEATURE_FLAG_SCOPES),
    scopeId: z.string().trim().min(1).max(100).optional(),
    enabled: z.boolean(),
  })
  .refine((data) => (data.scope === 'user' ? Boolean(data.scopeId) : !data.scopeId), {
    message: "scopeId es obligatorio para scope 'user' y no debe darse para 'global'",
    path: ['scopeId'],
  });
export type SetFeatureFlagInput = z.infer<typeof setFeatureFlagSchema>;
