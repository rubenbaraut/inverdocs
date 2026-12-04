/**
 * Tokens opacos: 256 bits CSPRNG, codificados en base64url. Solo se
 * almacena el hash (SHA-256) en D1 — el valor en claro únicamente existe en
 * el enlace que recibe el usuario (TECHNICAL_SPEC.md: "Tokens 256 bits
 * CSPRNG, hash almacenado... Evitar tokens en logs").
 */
export function generateOpaqueToken(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export async function hashToken(token: string): Promise<string> {
  const data = new TextEncoder().encode(token);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
