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
  'video/mp4',
  'video/quicktime',
  'video/webm',
] as const;
export const VIDEO_MIME_TYPES = ['video/mp4', 'video/quicktime', 'video/webm'] as const;
export const MAX_DOCUMENT_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB
// Un vídeo (p.ej. un recorrido del inmueble) pesa mucho más que un documento
// o una foto; límite más generoso, dentro de lo que Cloudflare Workers
// soporta de cuerpo de petición. Si falla en producción por un límite de
// plataforma más bajo del esperado, hay que ajustarlo aquí.
export const MAX_VIDEO_SIZE_BYTES = 100 * 1024 * 1024; // 100 MB

export const documentUploadMetaSchema = z.object({
  filename: z.string().trim().min(1).max(200),
  category: z.enum(DOCUMENT_CATEGORIES).default('otro'),
  folder: z.string().trim().max(200).optional(),
  assetId: z.string().trim().min(1).max(100).optional(),
  liabilityId: z.string().trim().min(1).max(100).optional(),
});
export type DocumentUploadMetaInput = z.infer<typeof documentUploadMetaSchema>;
