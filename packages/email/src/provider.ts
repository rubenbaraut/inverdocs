export interface SendEmailInput {
  to: string;
  subject: string;
  html: string;
  text: string;
}

export type SendEmailResult = { ok: true; providerMessageId?: string } | { ok: false; error: string };

export interface EmailProvider {
  readonly name: 'mock' | 'resend';
  send(input: SendEmailInput): Promise<SendEmailResult>;
}

/** Oculta la parte local del email en logs: `a***@dominio.com`. Nunca se registra el cuerpo ni ningún token. */
function maskEmail(email: string): string {
  const [local, domain] = email.split('@');
  if (!domain) return '***';
  return `${local.slice(0, 1)}***@${domain}`;
}

/**
 * Proveedor por defecto. No contacta ningún servicio externo: solo registra,
 * sin PII ni tokens, que un email "se habría enviado". Se usa en local/dev y
 * como fallback seguro en cualquier entorno mientras Resend no esté
 * configurado (ver docs/known-issues.md — dominio pendiente de verificar).
 */
export class MockEmailProvider implements EmailProvider {
  readonly name = 'mock' as const;

  async send(input: SendEmailInput): Promise<SendEmailResult> {
    console.info('[email:mock] se habría enviado', {
      to: maskEmail(input.to),
      subject: input.subject,
    });
    return { ok: true };
  }
}

export interface ResendEmailProviderConfig {
  apiKey: string;
  from: string;
}

export class ResendEmailProvider implements EmailProvider {
  readonly name = 'resend' as const;
  constructor(private readonly config: ResendEmailProviderConfig) {}

  async send(input: SendEmailInput): Promise<SendEmailResult> {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.config.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: this.config.from,
          to: [input.to],
          subject: input.subject,
          html: input.html,
          text: input.text,
        }),
      });
      if (!res.ok) {
        return { ok: false, error: `resend_http_${res.status}` };
      }
      const data = (await res.json()) as { id?: string };
      return { ok: true, providerMessageId: data.id };
    } catch {
      return { ok: false, error: 'resend_network_error' };
    }
  }
}

export interface EmailEnv {
  EMAIL_PROVIDER?: string;
  RESEND_API_KEY?: string;
  RESEND_FROM?: string;
}

/**
 * Por defecto siempre "mock", incluso en producción, hasta que se active
 * explícitamente EMAIL_PROVIDER=resend y exista RESEND_API_KEY — así no se
 * intenta enviar nunca desde un dominio sin verificar en Resend (pendiente,
 * ver docs/known-issues.md).
 */
export function createEmailProvider(env: EmailEnv): EmailProvider {
  if (env.EMAIL_PROVIDER === 'resend' && env.RESEND_API_KEY) {
    return new ResendEmailProvider({
      apiKey: env.RESEND_API_KEY,
      from: env.RESEND_FROM ?? 'InverDocs <no-reply@inverdocs.com>',
    });
  }
  return new MockEmailProvider();
}
