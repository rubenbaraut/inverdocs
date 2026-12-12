import { ALLOWED_DOCUMENT_MIME_TYPES, MAX_DOCUMENT_SIZE_BYTES } from '@inverdocs/validation';

export function isAllowedDocumentMimeType(mimeType: string): mimeType is (typeof ALLOWED_DOCUMENT_MIME_TYPES)[number] {
  return (ALLOWED_DOCUMENT_MIME_TYPES as readonly string[]).includes(mimeType);
}

export function isAllowedDocumentSize(sizeBytes: number): boolean {
  return sizeBytes > 0 && sizeBytes <= MAX_DOCUMENT_SIZE_BYTES;
}

/** Clave R2 con prefijo por usuario: ningún documento de un usuario puede colisionar con el de otro ni listarse por error. */
export function documentR2Key(userId: string, documentId: string): string {
  return `users/${userId}/documents/${documentId}`;
}
