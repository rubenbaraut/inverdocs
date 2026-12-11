import { describe, expect, it } from 'vitest';
import { generateTotpSecret, generateTotpCode, verifyTotpCode, totpAuthUrl } from './totp';

describe('TOTP', () => {
  it('verifies a code it just generated', async () => {
    const secret = generateTotpSecret();
    const code = await generateTotpCode(secret);
    expect(await verifyTotpCode(secret, code)).toBe(true);
  });

  it('rejects a code from a different secret', async () => {
    const secretA = generateTotpSecret();
    const secretB = generateTotpSecret();
    const codeA = await generateTotpCode(secretA);
    expect(await verifyTotpCode(secretB, codeA)).toBe(false);
  });

  it('rejects malformed input', async () => {
    const secret = generateTotpSecret();
    expect(await verifyTotpCode(secret, 'abcdef')).toBe(false);
    expect(await verifyTotpCode(secret, '123')).toBe(false);
  });

  it('tolerates the previous and next 30s window', async () => {
    const secret = generateTotpSecret();
    const now = 1_700_000_000_000;
    const code = await generateTotpCode(secret, now);
    expect(await verifyTotpCode(secret, code, now + 30_000)).toBe(true);
    expect(await verifyTotpCode(secret, code, now - 30_000)).toBe(true);
    expect(await verifyTotpCode(secret, code, now + 90_000)).toBe(false);
  });

  it('builds a valid otpauth:// URL', () => {
    const url = totpAuthUrl('ABCDEFGHIJKLMNOP', 'owner@example.com');
    expect(url.startsWith('otpauth://totp/')).toBe(true);
    expect(url).toContain('secret=ABCDEFGHIJKLMNOP');
  });
});
