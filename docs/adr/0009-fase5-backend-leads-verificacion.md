# ADR 0009 — Fase 5: backend de leads y verificación de email

## Estado

Aceptado.

## Contexto

El propietario pidió avanzar la Fase 5 (`IMPLEMENTATION_PLAN.md`), confirmando que el envío de email se hará con Resend, pero que la verificación del dominio en Resend la hará él mismo más adelante (anotado como pendiente en `docs/known-issues.md`). Hasta ahora el formulario de "Accés anticipat" (Fase 4) era un prototipo puramente visual: no guardaba ni enviaba nada real.

## Decisiones

### Arquitectura

- `output: 'static'` → `output: 'server'` en `astro.config.mjs`. Las páginas de marketing existentes se fijan explícitamente con `export const prerender = true` para que sigan siendo estáticas (mismo rendimiento/SEO de antes); solo los nuevos endpoints de API y la página de verificación de email son dinámicos.
- Nuevos paquetes: `@inverdocs/database` (esquema Drizzle + D1), `@inverdocs/validation` (Zod), `@inverdocs/email` (abstracción `EmailProvider`), `@inverdocs/security` (Turnstile, límite de tasa, tokens opacos). Cada uno con lógica real detrás — no se crean paquetes vacíos.
- Acceso a bindings de Cloudflare vía `import { env } from "cloudflare:workers"` (no `Astro.locals.runtime.env`, eliminado en Astro v6+ según el propio mensaje de error de `@astrojs/cloudflare@14.4.10` instalado — comprobado en código fuente real, no asumido).

### Alcance de datos (D1)

Solo se crean las tablas con lógica real ya construida: `leads`, `lead_attributions`, `verification_tokens`, `email_deliveries`, `rate_limit_events`. El resto de tablas que `TECHNICAL_SPEC.md` prevé (`consent_records`, `lead_events`, `admin_audit`, `privacy_requests`, `campaign_costs`) se añadirán cuando existan el panel de administración (Fase 6) y el consentimiento (Fase 7) — no de antemano.

`lead_attributions` solo captura el "first touch" en el momento de alta; no hay todavía un mecanismo de "last touch" entre visitas (necesitaría una cookie/sesión de atribución que no existe aún) — simplificación consciente, documentada en `docs/known-issues.md`.

### Verificación de email

Un solo token por lead (tabla `verification_tokens`, columna `purpose` para reutilización futura), combinando confirmación y continuación en un único enlace (`TECHNICAL_SPEC.md` permite combinarlas). Se descarta un segundo "token de perfil" devuelto en la respuesta de `POST /api/v1/leads`, porque el formulario actual no tiene un segundo paso (campos de perfil) — construirlo ahora sería infraestructura sin UI, contra "no introducir complejidad por anticipación". Cuando el formulario crezca a un segundo paso, se añadirá el endpoint de actualización con su propio token opaco de alcance limitado al lead, tal como pide `TECHNICAL_SPEC.md`.

`POST /api/v1/leads` responde siempre `{ ok: true }` ante alta nueva o duplicado (respuesta genérica, no revela si el email ya existía). `POST /api/v1/verify/resend` responde siempre `{ ok: true }` exista o no el email, esté o no verificado — mismo principio.

### Turnstile y límite de tasa

- Verificación server-side con `fail closed`: sin `TURNSTILE_SECRET_KEY` configurado, el endpoint rechaza con 503 en vez de aceptar por defecto.
- En desarrollo se usan las claves de prueba "siempre aprueba" que Cloudflare publica oficialmente (confirmadas leyendo `developers.cloudflare.com/turnstile/troubleshooting/testing/` en esta sesión, no de memoria, por una discrepancia inicial en el número de ceros del secreto de prueba).
- Límite de tasa (5/min/IP en alta, 3/h/email en reenvío) implementado con una tabla D1 simple, sin purga activa todavía — pendiente para el cron de retención de la Fase 7 (anotado en `docs/known-issues.md`).

### Email

- `EmailProvider` con dos implementaciones: `MockEmailProvider` (por defecto siempre, registra sin PII ni tokens en logs) y `ResendEmailProvider` (llama directamente a la API HTTP de Resend, sin el SDK `resend` como dependencia — evita una dependencia no estrictamente necesaria). Solo se activa `resend` con `EMAIL_PROVIDER=resend` **y** `RESEND_API_KEY` presentes a la vez, para que nunca se intente enviar desde un dominio sin verificar en producción por accidente.
- Plantilla de verificación en HTML/texto simple, no con React Email (`TECHNICAL_SPEC.md` lo proponía): simplificación consciente para esta primera pasada, sin impacto funcional. Revisar si se añaden plantillas visuales más elaboradas más adelante.
- La ruta de la página de verificación usa un segmento no localizado (`/{locale}/verify/{token}`) en vez de un slug traducido por idioma: es un enlace de un solo uso que solo se llega a través del propio correo, nunca navegado ni indexado (`noindex`), así que la paridad de slugs no aporta valor aquí — simplificación documentada, distinta del resto de rutas de contenido que sí están completamente localizadas.

### Corrección de una capa CSS preexistente

Al construir la página de verificación se descubrió que las clases compartidas (`.btn`, `.tag`, `.mock-window`, etc., añadidas en el rediseño de Fase 4) no estaban envueltas en `@layer components`, por lo que ganaban por orden de aparición sobre la utilidad `.hidden` de Tailwind cuando coincidían en el mismo elemento (misma especificidad, CSS definido después en el archivo). Se corrigió envolviendo ese bloque en `@layer components` en `global.css` — bug preexistente del rediseño visual, no introducido por esta tarea, pero que esta tarea expuso y corrigió.

## Verificación realizada

- Build real (`astro build` con `output: 'server'`): 112 páginas estáticas + endpoints dinámicos, sin errores.
- Typecheck real (`astro check`): 0 errores/avisos.
- Migraciones Drizzle generadas y aplicadas contra D1 local real (`wrangler d1 migrations apply --local`), consultadas con `wrangler d1 execute --local` para confirmar filas reales.
- Flujo funcional real contra el servidor de desarrollo (curl): alta de lead con Turnstile, respuesta genérica ante duplicado, límite de tasa (confirmado el corte exacto en la 4ª/5ª petición), verificación con token real (consumo e idempotencia en reintento), token inválido, reenvío genérico en los tres casos (verificado, no verificado, inexistente).
- Revisión visual real en Chrome: formulario de acceso anticipado con el widget real de Turnstile (confirmado "Success! For testing only", el aviso oficial de Cloudflare para claves de prueba), página de verificación en sus tres estados (inicial, éxito, error con reenvío).

## Pendiente (no bloqueante para seguir con Fase 5/6, bloqueante solo para producción real)

Ver `docs/known-issues.md`, sección Fase 5, para la lista completa: dominio de Resend sin verificar, secretos de producción sin crear (`TURNSTILE_SECRET_KEY`, `RESEND_API_KEY`), base D1 remota sin crear (requiere `wrangler d1 create`, operación remota que necesita autorización explícita), widget real de Turnstile sin crear (se usa la clave de pruebas de Cloudflare), segundo paso del formulario (perfil) sin construir, cabeceras de seguridad (CSP/HSTS/etc.) sin añadir todavía, suite de tests automatizados (Vitest/Playwright) sin construir — esta pasada se verificó funcionalmente con curl y Chrome real, no con tests automatizados en el repositorio.
