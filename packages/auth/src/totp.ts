/**
 * TOTP (RFC 6238) sobre HMAC-SHA1 de 6 dígitos / 30s, el estándar que
 * aceptan todas las apps de autenticación (Google/Microsoft Authenticator,
 * 1Password, etc.). HMAC-SHA1 es obligatorio aquí porque es el único que
 * esas apps interoperan de forma universal — no es una elección de
 * seguridad débil para el resto del sistema, solo para este estándar
 * concreto.
 */
const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

export function generateTotpSecret(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(20)); // 160 bits, el tamaño recomendado por RFC 6238
  return base32Encode(bytes);
}

function base32Encode(bytes: Uint8Array): string {
  let bits = 0;
  let value = 0;
  let output = '';
  for (const byte of bytes) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      output += BASE32_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) {
    output += BASE32_ALPHABET[(value << (5 - bits)) & 31];
  }
  return output;
}

function base32Decode(secret: string): Uint8Array {
  const clean = secret.toUpperCase().replace(/[^A-Z2-7]/g, '');
  let bits = 0;
  let value = 0;
  const bytes: number[] = [];
  for (const char of clean) {
    const idx = BASE32_ALPHABET.indexOf(char);
    if (idx === -1) continue;
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      bytes.push((value >>> (bits - 8)) & 0xff);
      bits -= 8;
    }
  }
  return new Uint8Array(bytes);
}

async function hmacSha1(key: Uint8Array, message: Uint8Array): Promise<Uint8Array> {
  const cryptoKey = await crypto.subtle.importKey('raw', key, { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']);
  const signature = await crypto.subtle.sign('HMAC', cryptoKey, message);
  return new Uint8Array(signature);
}

async function totpAt(secret: string, counter: number): Promise<string> {
  const key = base32Decode(secret);
  const buffer = new ArrayBuffer(8);
  new DataView(buffer).setBigUint64(0, BigInt(counter), false);
  const hmac = await hmacSha1(key, new Uint8Array(buffer));
  const offset = hmac[hmac.length - 1] & 0x0f;
  const code =
    ((hmac[offset] & 0x7f) << 24) | ((hmac[offset + 1] & 0xff) << 16) | ((hmac[offset + 2] & 0xff) << 8) | (hmac[offset + 3] & 0xff);
  return String(code % 1_000_000).padStart(6, '0');
}

export async function generateTotpCode(secret: string, timestampMs = Date.now()): Promise<string> {
  return totpAt(secret, Math.floor(timestampMs / 30_000));
}

/** Acepta el paso actual y los dos adyacentes (±30s) para tolerar desfase de reloj del cliente. */
export async function verifyTotpCode(secret: string, code: string, timestampMs = Date.now()): Promise<boolean> {
  const cleanCode = code.replace(/\s/g, '');
  if (!/^\d{6}$/.test(cleanCode)) return false;
  const counter = Math.floor(timestampMs / 30_000);
  for (const delta of [0, -1, 1]) {
    if ((await totpAt(secret, counter + delta)) === cleanCode) return true;
  }
  return false;
}

export function totpAuthUrl(secret: string, email: string, issuer = 'InverDocs'): string {
  const label = encodeURIComponent(`${issuer}:${email}`);
  const params = new URLSearchParams({ secret, issuer, algorithm: 'SHA1', digits: '6', period: '30' });
  return `otpauth://totp/${label}?${params.toString()}`;
}
