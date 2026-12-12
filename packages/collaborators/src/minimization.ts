/**
 * Campos que un usuario puede elegir compartir con un colaborador al pedir
 * ayuda (DECISIONES.md: "selección explícita de datos concretos"). No hay
 * una opción de "compartir todo": cada solicitud enumera uno o más de estos
 * campos, nunca un volcado completo del activo/pasivo.
 */
export const ALLOWED_SHARE_FIELDS = ['name', 'type', 'valueCents', 'ownershipPermille', 'notes', 'category'] as const;
export type AllowedShareField = (typeof ALLOWED_SHARE_FIELDS)[number];

export function isMinimizedSelection(fields: readonly string[]): fields is AllowedShareField[] {
  if (fields.length === 0) return false;
  const unique = new Set(fields);
  if (unique.size !== fields.length) return false;
  return fields.every((f) => (ALLOWED_SHARE_FIELDS as readonly string[]).includes(f));
}
