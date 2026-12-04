export interface TurnstileVerifyOptions {
  secretKey: string;
  token: string;
  remoteIp?: string;
  expectedAction?: string;
  expectedHostname?: string;
}

export interface TurnstileVerifyResult {
  success: boolean;
  errorCodes?: string[];
}

/**
 * Verifica un token de Cloudflare Turnstile en el servidor. Comprueba además
 * `action` y `hostname` cuando se esperan valores concretos (TECHNICAL_SPEC.md:
 * "verificar Turnstile server-side token/action/hostname, fallar seguro").
 * Cualquier fallo de red o respuesta inesperada se trata como verificación
 * fallida (fail closed), nunca como éxito por defecto.
 */
export async function verifyTurnstileToken(opts: TurnstileVerifyOptions): Promise<TurnstileVerifyResult> {
  try {
    const body = new URLSearchParams();
    body.set('secret', opts.secretKey);
    body.set('response', opts.token);
    if (opts.remoteIp) body.set('remoteip', opts.remoteIp);

    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body,
    });
    if (!res.ok) {
      return { success: false, errorCodes: [`http_${res.status}`] };
    }
    const data = (await res.json()) as {
      success: boolean;
      'error-codes'?: string[];
      action?: string;
      hostname?: string;
    };
    if (!data.success) {
      return { success: false, errorCodes: data['error-codes'] };
    }
    if (opts.expectedAction && data.action !== opts.expectedAction) {
      return { success: false, errorCodes: ['action_mismatch'] };
    }
    if (opts.expectedHostname && data.hostname !== opts.expectedHostname) {
      return { success: false, errorCodes: ['hostname_mismatch'] };
    }
    return { success: true };
  } catch {
    return { success: false, errorCodes: ['network_error'] };
  }
}
