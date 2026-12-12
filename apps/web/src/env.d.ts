/// <reference types="astro/client" />

// Astro v6+/@astrojs/cloudflare: el acceso a bindings ya no es
// `Astro.locals.runtime.env`, sino `import { env } from "cloudflare:workers"`.
// Se tipa aumentando `Cloudflare.Env` (declaration merging, mismo patrón que
// genera `wrangler types`).
declare namespace Cloudflare {
  interface Env {
    DB: D1Database;
    DOCUMENTS: R2Bucket;
    SESSION: KVNamespace;
    TURNSTILE_SECRET_KEY?: string;
    EMAIL_PROVIDER?: string;
    RESEND_API_KEY?: string;
    RESEND_FROM?: string;
    SITE_URL?: string;
    /** Email del propietario al que avisar de cada lead nuevo (Fase 7). Si no está, simplemente no se envía ningún aviso. */
    ADMIN_NOTIFY_EMAIL?: string;
    /**
     * Fase 2 (auth). Clave AES-256-GCM en base64 (32 bytes) para cifrar el
     * secreto TOTP en reposo — `wrangler secret put MFA_ENCRYPTION_KEY`,
     * nunca en wrangler.jsonc ni en Git. Sin ella, MFA no se puede activar
     * (fail closed) — ver docs/known-issues.md.
     */
    MFA_ENCRYPTION_KEY?: string;
    /** Credenciales OAuth de Google (pendientes del propietario, ver docs/known-issues.md). Sin ellas, el botón "Continuar con Google" se oculta. */
    GOOGLE_CLIENT_ID?: string;
    GOOGLE_CLIENT_SECRET?: string;
    /**
     * Flag temporal de registro público (DECISIONES.md bloque 1: "primera
     * versión privada con allowlist... cierre efectivo del registro
     * público"). Mecanismo mínimo mientras no existe el sistema genérico
     * de feature flags de la Fase 6 (admin) — no crear esa tabla por
     * anticipación. "true" para abrir el registro a cualquier email.
     */
    REGISTRATION_OPEN?: string;
  }
}
