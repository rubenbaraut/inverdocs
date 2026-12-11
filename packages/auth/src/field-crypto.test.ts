import { describe, expect, it } from 'vitest';
import { importFieldKey, encryptField, decryptField } from './field-crypto';

function randomBase64Key(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary);
}

describe('field-level encryption', () => {
  it('round-trips a value', async () => {
    const key = await importFieldKey(randomBase64Key());
    const encrypted = await encryptField(key, 'JBSWY3DPEHPK3PXP');
    expect(encrypted).not.toContain('JBSWY3DPEHPK3PXP');
    expect(await decryptField(key, encrypted)).toBe('JBSWY3DPEHPK3PXP');
  });

  it('fails to decrypt with the wrong key', async () => {
    const key1 = await importFieldKey(randomBase64Key());
    const key2 = await importFieldKey(randomBase64Key());
    const encrypted = await encryptField(key1, 'secret-value');
    await expect(decryptField(key2, encrypted)).rejects.toThrow();
  });
});
