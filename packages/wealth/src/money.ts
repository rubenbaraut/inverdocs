// Aritmética monetaria en céntimos (entero), EUR únicamente (DECISIONES.md
// bloque 2: "sin motor multidivisa"). Nunca usar `number` en euros con
// decimales: todo importe que entra o sale de este paquete es un entero de
// céntimos.

/**
 * Aplica un porcentaje de titularidad en milésimas (0-1000 = 0.0%-100.0%) a
 * un importe en céntimos, redondeando al céntimo más cercano con "half up"
 * (0.5 céntimos siempre redondea hacia arriba) para que el resultado sea
 * determinista y documentado, en vez de depender del redondeo flotante por
 * defecto.
 */
export function applyOwnership(valueCents: number, ownershipPermille: number): number {
  if (!Number.isInteger(valueCents)) {
    throw new Error('valueCents debe ser un entero de céntimos');
  }
  if (ownershipPermille < 0 || ownershipPermille > 1000) {
    throw new Error('ownershipPermille debe estar entre 0 y 1000');
  }
  const scaled = valueCents * ownershipPermille;
  return scaled >= 0 ? Math.floor(scaled / 1000 + 0.5) : -Math.floor(-scaled / 1000 + 0.5);
}

export function sumCents(values: readonly number[]): number {
  return values.reduce((acc, v) => acc + v, 0);
}
