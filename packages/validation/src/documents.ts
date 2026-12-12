import { z } from 'zod';
import { DOCUMENT_CATEGORIES } from '@inverdocs/database';

// Tipos permitidos y tamaño máximo: única defensa real contra archivos
// maliciosos en esta fase (no hay motor antivirus) — ver docs/known-issues.md.
// Se valida tanto la extensión declarada como el `Content-Type` real del
// cuerpo recibido (apps/web/src/lib/documents.ts), nunca solo el nombre.
export const ALLOWED_DOCUMENT_MIME_TYPES = [
  'application/pdf',
  'image/png',
  'image/jpeg',
  'image/webp',
  'text/csv',
  'application/json',
] as const;
export const MAX_DOCUMENT_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB

export const documentUploadMetaSchema = z.object({
  filename: z.string().trim().min(1).max(200),
  category: z.enum(DOCUMENT_CATEGORIES).default('otro'),
  folder: z.string().trim().max(200).optional(),
  assetId: z.string().trim().min(1).max(100).optional(),
  liabilityId: z.string().trim().min(1).max(100).optional(),
});
export type DocumentUploadMetaInput = z.infer<typeof documentUploadMetaSchema>;
