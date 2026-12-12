/**
 * Identifica "este documento, con este proveedor" para detectar que ya se
 * extrajo antes y no duplicar (DECISIONES.md: "no enviar información
 * innecesaria"... y evitar duplicados en general, mismo criterio que
 * `apps/web/src/lib/import-export.ts` para la importación CSV).
 */
export async function extractionContentHash(documentId: string, providerId: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${documentId}|${providerId}`));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
