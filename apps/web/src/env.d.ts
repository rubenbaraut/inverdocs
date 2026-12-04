/// <reference types="astro/client" />

// Astro v6+/@astrojs/cloudflare: el acceso a bindings ya no es
// `Astro.locals.runtime.env`, sino `import { env } from "cloudflare:workers"`.
// Se tipa aumentando `Cloudflare.Env` (declaration merging, mismo patrón que
// genera `wrangler types`).
declare namespace Cloudflare {
  interface Env {
    DB: D1Database;
    TURNSTILE_SECRET_KEY?: string;
    EMAIL_PROVIDER?: string;
    RESEND_API_KEY?: string;
    RESEND_FROM?: string;
    SITE_URL?: string;
    /** Email del propietario al que avisar de cada lead nuevo (Fase 7). Si no está, simplemente no se envía ningún aviso. */
    ADMIN_NOTIFY_EMAIL?: string;
  }
}
