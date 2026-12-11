/**
 * Cifrado selectivo de campos sensibles (DECISIONES.md bloque 7: "cifrado
 * selectivo de campos sensibles con claves separadas"). Se usa para el
 * secreto TOTP en reposo: aunque alguien exfiltre la fila de D1, no puede
 * generar códigos válidos sin la clave, que vive solo como secreto de
 * Worker (`wrangler secret put MFA_ENCRYPTION_KEY`), nunca en la base de
 * datos ni en Git. AES-256-GCM con un IV aleatorio de 12 bytes por valor,
 * todo en Web Crypto (sin dependencias nuevas).
 */
export async function importFieldKey(base64Key: string): Promise<CryptoKey> {
  const raw = Uint8Array.from(atob(base64Key), (c) => c.charCodeAt(0));
  return crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']);
}

export async function encryptField(key: CryptoKey, plaintext: string): Promise<string> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(plaintext));
  const combined = new Uint8Array(iv.length + ciphertext.byteLength);
  combined.set(iv, 0);
  combined.set(new Uint8Array(ciphertext), iv.length);
  let binary = '';
  for (const b of combined) binary += String.fromCharCode(b);
  return btoa(binary);
}

export async function decryptField(key: CryptoKey, encoded: string): Promise<string> {
  const binary = atob(encoded);
  const combined = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) combined[i] = binary.charCodeAt(i);
  const iv = combined.slice(0, 12);
  const ciphertext = combined.slice(12);
  const plaintext = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ciphertext);
  return new TextDecoder().decode(plaintext);
}
