import type { AllowedShareField } from '@inverdocs/collaborators';

type ShareableRow = { name: string; type?: string; category?: string | null; valueCents?: number; ownershipPermille?: number; notes?: string | null };

/**
 * Copia minimizada de los campos elegidos, nunca el activo/pasivo entero
 * (ver schema: `collaboratorRequests.sharedFieldsJson` es una foto fija, no
 * un enlace vivo). Un campo pedido que la fila no tiene queda fuera, no se
 * inventa.
 */
export function buildSharedFieldsSnapshot(row: ShareableRow, fields: readonly AllowedShareField[]): Record<string, string | number | null> {
  const snapshot: Record<string, string | number | null> = {};
  for (const field of fields) {
    const value = row[field as keyof ShareableRow];
    if (value !== undefined) snapshot[field] = value ?? null;
  }
  return snapshot;
}
