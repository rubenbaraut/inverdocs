import { ALLOWED_DOCUMENT_MIME_TYPES, VIDEO_MIME_TYPES, MAX_DOCUMENT_SIZE_BYTES, MAX_VIDEO_SIZE_BYTES } from '@inverdocs/validation';

export function isAllowedDocumentMimeType(mimeType: string): mimeType is (typeof ALLOWED_DOCUMENT_MIME_TYPES)[number] {
  return (ALLOWED_DOCUMENT_MIME_TYPES as readonly string[]).includes(mimeType);
}

export function isVideoMimeType(mimeType: string): boolean {
  return (VIDEO_MIME_TYPES as readonly string[]).includes(mimeType);
}

export function isAllowedDocumentSize(sizeBytes: number, mimeType: string): boolean {
  const limit = isVideoMimeType(mimeType) ? MAX_VIDEO_SIZE_BYTES : MAX_DOCUMENT_SIZE_BYTES;
  return sizeBytes > 0 && sizeBytes <= limit;
}

/** Clave R2 con prefijo por usuario: ningún documento de un usuario puede colisionar con el de otro ni listarse por error. */
export function documentR2Key(userId: string, documentId: string): string {
  return `users/${userId}/documents/${documentId}`;
}

const TEXT_READABLE_MIME_TYPES = new Set(['text/csv', 'application/json']);

/**
 * Texto a pasar al proveedor de IA para extracción. Sin pipeline de OCR
 * real (ver docs/known-issues.md): para PDF/imagen solo se dispone del
 * nombre de archivo, lo que da una extracción de baja confianza a
 * propósito, en vez de inventar contenido que no se ha leído de verdad.
 */
export async function readDocumentTextForExtraction(object: R2ObjectBody, filename: string, mimeType: string): Promise<string> {
  if (TEXT_READABLE_MIME_TYPES.has(mimeType)) {
    return await object.text();
  }
  return filename;
}
