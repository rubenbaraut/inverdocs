/// <reference types="astro/client" />

declare namespace Cloudflare {
  interface Env {
    DB: D1Database;
    /** Dominio de equipo de Zero Trust, p.ej. "rubenbaraut.cloudflareaccess.com". Pendiente de configurar (Fase 6). */
    ACCESS_TEAM_DOMAIN?: string;
    /** AUD tag de la aplicación Access para admin.inverdocs.com. Pendiente de configurar (Fase 6). */
    ACCESS_AUDIENCE?: string;
  }
}

declare namespace App {
  interface Locals {
    identity: { email: string };
  }
}
